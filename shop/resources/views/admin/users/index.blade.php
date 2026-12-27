@extends('layouts.admin')
@section('title', 'Users')
@section('content')
<table class="table table-striped align-middle">
<thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
<tbody>
@foreach ($users as $user)
<tr>
<td>{{ $user->name }}</td>
<td>{{ $user->email }}</td>
<td>
<form class="d-flex gap-2" method="POST" action="{{ route('admin.users.update',

$user) }}">

@csrf
@method('PUT')

<select class="form-select form-select-sm w-auto" name="role" aria-
label="Role">

@foreach ($roles as $role)
<option @selected($user->roles->contains('name', $role))>{{ $role }}

</option>

@endforeach
</select>
<button class="btn btn-sm btn-outline-primary">Save</button>
</form>
</td>
</tr>
@endforeach
</tbody>
</table>
{{ $users->links() }}
@endsection