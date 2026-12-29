@extends('layouts.admin')

@section('title', 'Delivery times')

@section('content')
    <form class="card card-body mb-4" method="POST"
        action="{{ route('admin.delivery-slots.store') }}">
        @csrf
        <div class="row g-2 align-items-end">
            <label class="col-md-3 form-label mb-0">Date
                <input class="form-control" type="date" name="date" required
                    value="{{ old('date', today()->addDay()->toDateString()) }}">
            </label>
            <label class="col-md-2 form-label mb-0">From
                <input class="form-control" type="time" name="start_time" required
                    value="{{ old('start_time', '10:00') }}">
            </label>
            <label class="col-md-2 form-label mb-0">To
                <input class="form-control" type="time" name="end_time" required
                    value="{{ old('end_time', '13:00') }}">
            </label>
            <label class="col-md-2 form-label mb-0">Orders it takes
                <input class="form-control" type="number" name="capacity" min="1" required
                    value="{{ old('capacity', 5) }}">
            </label>
            <label class="col-md-2 form-label mb-0">For how many days
                <input class="form-control" type="number" name="days" min="1" max="14" required
                    value="{{ old('days', 1) }}">
            </label>
            <div class="col-md-1">
                <button class="btn btn-primary w-100">Add</button>
            </div>
        </div>
    </form>

    <table class="table align-middle">
        <thead>
            <tr>
                <th>Day</th>
                <th>Time</th>
                <th style="width: 40%">Orders</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            @forelse ($slots as $slot)
                @php
                    // How full the slot is, as a percentage for the bar
                    $percent = min(100, $slot->active_orders_count / $slot->capacity * 100);
                @endphp
                <tr>
                    <td>{{ $slot->date->format('D j M Y') }}</td>
                    <td>{{ $slot->time }}</td>
                    <td>
                        <div class="progress" role="progressbar"
                            aria-label="{{ $slot->active_orders_count }} of {{ $slot->capacity }}">
                            <div @class(['progress-bar', 'bg-danger' => $percent >= 100])
                                style="width: {{ $percent }}%"></div>
                        </div>
                        <small>{{ $slot->active_orders_count }} of {{ $slot->capacity }}</small>
                    </td>
                    <td class="text-end">
                        <form method="POST"
                            action="{{ route('admin.delivery-slots.destroy', $slot) }}"
                            onsubmit="return confirm('Delete this delivery time?')">
                            @csrf
                            @method('DELETE')
                            <button class="btn btn-sm btn-outline-danger">Delete</button>
                        </form>
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="4">
                        No delivery times yet. Customers cannot check out without one.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>
    {{ $slots->links() }}
@endsection
