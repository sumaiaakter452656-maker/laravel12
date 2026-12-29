<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Support\SslCommerz;
use Illuminate\Http\Request;
// SSLCommerz calls these two routes, so there is no login and no CSRF token.
// Never trust what is posted here: confirm() checks it with SSLCommerz.
class PaymentController extends Controller
{
    // The customer's browser comes back here after success, failure or cancel.
    public function return(Request $request)
    {
        $payment = Payment::where('tran_id', $request->input('tran_id'))->firstOrFail();
        SslCommerz::confirm($payment, $request->input('val_id'));
        return redirect()->route('orders.show', $payment->order_id, 303);
    }
    // SSLCommerz's server calls this, even if the customer closed the browser.
    public function ipn(Request $request)
    {
        $payment = Payment::where('tran_id', $request->input('tran_id'))->firstOrFail();
        SslCommerz::confirm($payment, $request->input('val_id'));
        return response('OK');
    }
}
