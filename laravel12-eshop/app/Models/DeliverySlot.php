<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class DeliverySlot extends Model
{
    protected $fillable = ['date', 'start_time', 'end_time', 'capacity'];

    protected function casts(): array
    {
        return ['date' => 'date'];
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    // The orders that still need this slot. A cancelled order frees its place.
    public function activeOrders()
    {
        return $this->orders()->where('status', '!=', 'cancelled');
    }

    // Slots a customer may choose: from tomorrow, for 7 days, with the number of orders in each
    public function scopeUpcoming(Builder $query): void
    {
        $query->whereDate('date', '>', today())
            ->whereDate('date', '<=', today()->addDays(7))
            ->withCount('activeOrders')
            ->orderBy('date')->orderBy('start_time');
    }

    public function isFull(): bool
    {
        return $this->activeOrders()->count() >= $this->capacity;
    }

    // For example "10:00 to 13:00"
    public function getTimeAttribute(): string
    {
        return substr($this->start_time, 0, 5).' to '.substr($this->end_time, 0, 5);
    }

    // For example "Tue 5 Jan, 10:00 to 13:00"
    public function getLabelAttribute(): string
    {
        return $this->date->format('D j M').', '.$this->time;
    }
}
