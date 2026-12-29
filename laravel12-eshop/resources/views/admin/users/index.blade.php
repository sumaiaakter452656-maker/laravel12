@extends('layouts.admin')

@section('title', 'Users')

@section('content')
    @php
        // When a form fails validation, Laravel comes back to this page with the
        // errors and the old input. The hidden "form" field says which modal it was.
        $failed = $errors->any() && in_array(old('form'), ['create', 'edit'])
            ? old('form') : null;
        // The role chosen in the Add modal: the old one after an error, or else customer
        $createRole = $failed === 'create' ? old('role') : 'customer';
        // The Edit form's address after an error. Otherwise the script sets it.
        $editUrl = $failed === 'edit' ? route('admin.users.update', old('user_id')) : '';
    @endphp

    <div class="d-flex justify-content-end mb-3">
        <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#createUser">
            <i class="bi bi-person-plus"></i> Add user
        </button>
    </div>

    {{-- READ: the list of users --}}
    <table class="table table-striped align-middle">
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            @foreach ($users as $user)
                <tr>
                    <td>{{ $user->name }}</td>
                    <td>{{ $user->email }}</td>
                    <td class="text-capitalize">{{ $user->roles->first()?->name }}</td>
                    <td class="text-end text-nowrap">
                        {{-- The data-* attributes carry this user's details to the modal --}}
                        <button class="btn btn-sm btn-outline-primary"
                            data-bs-toggle="modal" data-bs-target="#editUser"
                            data-url="{{ route('admin.users.update', $user) }}"
                            data-id="{{ $user->id }}" data-name="{{ $user->name }}"
                            data-email="{{ $user->email }}"
                            data-role="{{ $user->roles->first()?->name }}">
                            Edit
                        </button>
                        @unless ($user->is(auth()->user()))
                            <button class="btn btn-sm btn-outline-danger"
                                data-bs-toggle="modal" data-bs-target="#deleteUser"
                                data-url="{{ route('admin.users.destroy', $user) }}"
                                data-name="{{ $user->name }}">
                                Delete
                            </button>
                        @endunless
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>
    {{ $users->links() }}

    {{-- CREATE: the "Add user" modal --}}
    <div class="modal fade" id="createUser" tabindex="-1" aria-labelledby="createUserTitle"
        aria-hidden="true">
        <div class="modal-dialog">
            <form class="modal-content" method="POST" action="{{ route('admin.users.store') }}">
                @csrf
                <input type="hidden" name="form" value="create">
                <div class="modal-header">
                    <h5 class="modal-title" id="createUserTitle">Add user</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    @if ($failed === 'create')
                        <div class="alert alert-danger">{{ $errors->first() }}</div>
                    @endif
                    <label class="form-label w-100">Name
                        <input class="form-control" name="name" required
                            value="{{ $failed === 'create' ? old('name') : '' }}">
                    </label>
                    <label class="form-label w-100">Email
                        <input class="form-control" type="email" name="email" required
                            value="{{ $failed === 'create' ? old('email') : '' }}">
                    </label>
                    <label class="form-label w-100">Role
                        <select class="form-select" name="role">
                            @foreach ($roles as $role)
                                <option value="{{ $role }}" @selected($role === $createRole)>
                                    {{ $role }}
                                </option>
                            @endforeach
                        </select>
                    </label>
                    <label class="form-label w-100">Password
                        <input class="form-control" type="password" name="password" required>
                    </label>
                    <label class="form-label w-100">Confirm password
                        <input class="form-control" type="password" name="password_confirmation"
                            required>
                    </label>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                        Cancel
                    </button>
                    <button class="btn btn-primary">Add user</button>
                </div>
            </form>
        </div>
    </div>

    {{-- UPDATE: the "Edit user" modal. The script below fills it in. --}}
    <div class="modal fade" id="editUser" tabindex="-1" aria-labelledby="editUserTitle"
        aria-hidden="true">
        <div class="modal-dialog">
            <form class="modal-content" method="POST" action="{{ $editUrl }}">
                @csrf
                @method('PUT')
                <input type="hidden" name="form" value="edit">
                <input type="hidden" name="user_id" value="{{ old('user_id') }}">
                <div class="modal-header">
                    <h5 class="modal-title" id="editUserTitle">Edit user</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    @if ($failed === 'edit')
                        <div class="alert alert-danger">{{ $errors->first() }}</div>
                    @endif
                    <label class="form-label w-100">Name
                        <input class="form-control" name="name" required
                            value="{{ $failed === 'edit' ? old('name') : '' }}">
                    </label>
                    <label class="form-label w-100">Email
                        <input class="form-control" type="email" name="email" required
                            value="{{ $failed === 'edit' ? old('email') : '' }}">
                    </label>
                    <label class="form-label w-100">Role
                        <select class="form-select" name="role">
                            @foreach ($roles as $role)
                                <option value="{{ $role }}"
                                    @selected($failed === 'edit' && old('role') === $role)>
                                    {{ $role }}
                                </option>
                            @endforeach
                        </select>
                    </label>
                    <label class="form-label w-100">New password
                        <input class="form-control" type="password" name="password"
                            placeholder="Leave empty to keep the current password">
                    </label>
                    <label class="form-label w-100">Confirm new password
                        <input class="form-control" type="password" name="password_confirmation">
                    </label>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                        Cancel
                    </button>
                    <button class="btn btn-primary">Save changes</button>
                </div>
            </form>
        </div>
    </div>

    {{-- DELETE: the "Delete user" modal asks before deleting --}}
    <div class="modal fade" id="deleteUser" tabindex="-1" aria-labelledby="deleteUserTitle"
        aria-hidden="true">
        <div class="modal-dialog">
            <form class="modal-content" method="POST">
                @csrf
                @method('DELETE')
                <div class="modal-header">
                    <h5 class="modal-title" id="deleteUserTitle">Delete user</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    Delete <strong data-field="name"></strong>? This cannot be undone.
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                        Cancel
                    </button>
                    <button class="btn btn-danger">Delete</button>
                </div>
            </form>
        </div>
    </div>

    <script>
        // Runs after the page and Bootstrap have loaded
        document.addEventListener('DOMContentLoaded', () => {
            const editModal = document.getElementById('editUser');
            const deleteModal = document.getElementById('deleteUser');

            // Bootstrap fires "show.bs.modal" just before a modal opens.
            // event.relatedTarget is the button that was clicked.
            editModal.addEventListener('show.bs.modal', (event) => {
                const button = event.relatedTarget;
                if (!button) return; // opened by the code at the bottom, after an error
                const form = editModal.querySelector('form');
                const field = (name) => form.querySelector(`[name="${name}"]`);

                form.action = button.dataset.url;
                field('user_id').value = button.dataset.id;
                field('name').value = button.dataset.name;
                field('email').value = button.dataset.email;
                field('role').value = button.dataset.role;
                field('password').value = '';
                field('password_confirmation').value = '';
                editModal.querySelector('.alert')?.remove();
            });

            deleteModal.addEventListener('show.bs.modal', (event) => {
                const button = event.relatedTarget;
                deleteModal.querySelector('form').action = button.dataset.url;
                deleteModal.querySelector('[data-field="name"]').textContent =
                    button.dataset.name;
            });

            // A form failed validation: open its modal again, with the error in it
            @if ($failed)
                const failedModal = document.getElementById(@json($failed . 'User'));
                bootstrap.Modal.getOrCreateInstance(failedModal).show();
            @endif
        });
    </script>
@endsection
