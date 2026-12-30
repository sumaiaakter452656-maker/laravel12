<?php

namespace Database\Seeders;

use App\Models\DeliverySlot;
use Illuminate\Database\Seeder;

// Two delivery times a day for the next 7 days. Safe to run again: it only adds missing slots.
// Run on an existing database with: php artisan db:seed --class=DeliverySlotSeeder
class DeliverySlotSeeder extends Seeder
{
    public function run(): void
    {
        foreach (range(1, 7) as $day) {
            foreach ([['10:00:00', '13:00:00'], ['15:00:00', '18:00:00']] as [$start, $end]) {
                DeliverySlot::firstOrCreate(
                    ['date' => today()->addDays($day), 'start_time' => $start],
                    ['end_time' => $end, 'capacity' => 5],
                );
            }
        }
    }
}
