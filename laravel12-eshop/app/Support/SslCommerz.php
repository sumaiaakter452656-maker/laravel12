<?php

namespace App\Support;

use App\Models\Order;
use App\Models\Payment;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class SslCommerz
{
    // Starts a payment. Returns the gateway page URL, or null if it failed.
    public static function start(Order $order): ?string
    {
        // Every attempt gets its own transaction ID (30 characters at most).
        $payment = $order->payments()->create([
            'tran_id' => (string) Str::ulid(),
            'amount' => $order->total,
        ]);
        $response = rescue(fn() => Http::asForm()->timeout(30)
            ->post(config('services.sslcommerz.url') . '/gwprocess/v4/api.php', [
                'store_id' => config('services.sslcommerz.store_id'),
                'store_passwd' => config('services.sslcommerz.store_password'),
                'total_amount' => $payment->amount,
                'currency' => 'BDT',
                'tran_id' => $payment->tran_id,
                'success_url' => route('payment.return'),
                'fail_url' => route('payment.return'),
                'cancel_url' => route('payment.return'),
                'ipn_url' => route('payment.ipn'),
                'cus_name' => Str::substr($order->name, 0, 50),
                'cus_email' => $order->user->email,
                'cus_add1' => Str::substr($order->address, 0, 50),
                'cus_city' => $order->city,
                'cus_postcode' => $order->postcode,
                'cus_country' => 'Bangladesh',
                'cus_phone' => $order->phone,
                'shipping_method' => 'NO',
                'product_name' => "Order {$order->id}",
                'product_category' => 'General',
                'product_profile' => 'general',
            ])->json());
        return ($response['status'] ?? null) === 'SUCCESS'
            ? ($response['GatewayPageURL'] ?? null)
            : null;
    }
    // Asks SSLCommerz whether the payment is real, then marks the order.
    public static function confirm(Payment $payment, ?string $valId): void
    {
        if (! $valId || $payment->status !== 'started') {
            return;
        }
        $result = rescue(fn() => Http::timeout(30)
            ->get(config('services.sslcommerz.url') . '/validator/api/validationserverAPI.php', [
                'val_id' => $valId,
                'store_id' => config('services.sslcommerz.store_id'),
                'store_passwd' => config('services.sslcommerz.store_password'),
                'format' => 'json',
            ])->json());
        $isReal = in_array($result['status'] ?? null, ['VALID', 'VALIDATED'], true)
            && ($result['tran_id'] ?? null) === $payment->tran_id
            && ($result['currency_type'] ?? null) === 'BDT'
            && abs((float) ($result['currency_amount'] ?? 0) - (float) $payment->amount) < 0.01;
        if (! $isReal) {
            return;
        }
        // SSLCommerz marks a suspicious payment with risk_level 1: check it by hand.
        $status = (int) ($result['risk_level'] ?? 0) === 1 ? 'review' : 'paid';
        DB::transaction(function () use ($payment, $valId, $status) {
            $payment->update(['status' => $status, 'val_id' => $valId]);
            $payment->order->update(['payment_status' => $status]);
        });
    }
}
