@extends('layouts.admin')

@section('title', 'Roles and permissions')

@section('content')
    <p class="text-secondary">
        Tick the features each role may use. A user with any ticked feature can open the admin panel.
        The admin and customer roles are fixed.
    </p>

    <h3 class="h6">Add a role</h3>
    <form class="card card-body mb-4" method="POST" action="{{ route('admin.roles.store') }}">
        @csrf
        <div class="mb-3" style="max-width: 320px">
            <label class="form-label" for="name">Role name</label>
            <input class="form-control" id="name" name="name" value="{{ old('name') }}"
                placeholder="for example: order manager" required>
        </div>
        <div class="d-flex flex-wrap gap-3 mb-3">
            @foreach ($permissions as $permission => $label)
                <label class="form-check">
                    <input class="form-check-input" type="checkbox" name="permissions[]"
                        value="{{ $permission }}"
                        @checked(in_array($permission, old('permissions', [])))>
                    <span class="form-check-label">{{ $label }}</span>
                </label>
            @endforeach
        </div>
        <div><button class="btn btn-primary">Add role</button></div>
    </form>

    <table class="table align-middle">
        <thead>
            <tr>
                <th>Role</th>
                <th>Users</th>
                <th>Features</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            @foreach ($roles as $role)
                @php $isLocked = in_array($role->name, $locked, true); @endphp
                <tr>
                    <td class="text-capitalize fw-semibold">{{ $role->name }}</td>
                    <td>{{ $role->users_count }}</td>
                    <td>
                        <form id="role-{{ $role->id }}" method="POST"
                            action="{{ route('admin.roles.update', $role) }}">
                            @csrf
                            @method('PUT')
                            <div class="d-flex flex-wrap gap-3">
                                @foreach ($permissions as $permission => $label)
                                    <label class="form-check mb-0">
                                        <input class="form-check-input" type="checkbox"
                                            name="permissions[]" value="{{ $permission }}"
                                            @checked($role->permissions->contains('name', $permission))
                                            @disabled($isLocked)>
                                        <span class="form-check-label">{{ $label }}</span>
                                    </label>
                                @endforeach
                            </div>
                        </form>
                        @if ($role->name === 'customer')
                            <small class="text-secondary">Customers shop and check out. They never
                                get admin features.</small>
                        @endif
                    </td>
                    <td class="text-end text-nowrap">
                        @unless ($isLocked)
                            <button class="btn btn-sm btn-outline-primary" form="role-{{ $role->id }}">
                                Save
                            </button>
                            <form class="d-inline" method="POST"
                                action="{{ route('admin.roles.destroy', $role) }}"
                                onsubmit="return confirm('Delete the {{ $role->name }} role?')">
                                @csrf
                                @method('DELETE')
                                <button class="btn btn-sm btn-outline-danger">Delete</button>
                            </form>
                        @else
                            <span class="badge text-bg-secondary">Fixed</span>
                        @endunless
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>
@endsection
