@extends('layouts.admin')

@section('title', 'Posts')

@section('content')
    <button class="btn btn-primary mb-3" data-bs-toggle="modal" data-bs-target="#postModal">
        <i class="bi bi-plus-lg"></i> Add post
    </button>

    <table class="table table-striped align-middle">
        <thead>
            <tr>
                <th>Title</th>
                <th>Description</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            @forelse ($posts as $post)
                <tr>
                    <td>{{ $post->title }}</td>
                    <td>{{ $post->description }}</td>
                    <td class="text-end text-nowrap">
                        <button class="btn btn-sm btn-outline-primary"
                            data-bs-toggle="modal" data-bs-target="#postModal"
                            data-url="{{ route('admin.posts.update', $post) }}"
                            data-title="{{ $post->title }}"
                            data-description="{{ $post->description }}">
                            Edit
                        </button>
                        <button class="btn btn-sm btn-outline-danger"
                            data-bs-toggle="modal" data-bs-target="#deletePost"
                            data-url="{{ route('admin.posts.destroy', $post) }}"
                            data-title="{{ $post->title }}">
                            Delete
                        </button>
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="3">No posts yet.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
    {{ $posts->links() }}

    <div class="modal fade" id="postModal" tabindex="-1" aria-labelledby="postModalTitle"
        aria-hidden="true">
        <div class="modal-dialog">
            <form class="modal-content" method="POST" action="{{ route('admin.posts.store') }}">
                @csrf
                <input type="hidden" name="_method" value="POST">
                <div class="modal-header">
                    <h5 class="modal-title" id="postModalTitle">Add post</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    @if ($errors->any())
                        <div class="alert alert-danger">{{ $errors->first() }}</div>
                    @endif
                    <label class="form-label w-100">Title
                        <input class="form-control" name="title" required
                            value="{{ old('title') }}">
                    </label>
                    <label class="form-label w-100">Description
                        <textarea class="form-control" name="description"
                            rows="3">{{ old('description') }}</textarea>
                    </label>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button class="btn btn-primary">Save</button>
                </div>
            </form>
        </div>
    </div>

    <div class="modal fade" id="deletePost" tabindex="-1" aria-labelledby="deletePostTitle"
        aria-hidden="true">
        <div class="modal-dialog">
            <form class="modal-content" method="POST">
                @csrf
                @method('DELETE')
                <div class="modal-header">
                    <h5 class="modal-title" id="deletePostTitle">Delete post</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    Delete <strong data-field="title"></strong>?
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button class="btn btn-danger">Delete</button>
                </div>
            </form>
        </div>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const postModal = document.getElementById('postModal');
            const postForm = postModal.querySelector('form');
            postModal.addEventListener('show.bs.modal', (event) => {
                const button = event.relatedTarget;
                if (!button) return;
                const editing = button.dataset.url !== undefined;
                postModal.querySelector('.modal-title').textContent =
                    editing ? 'Edit post' : 'Add post';
                postForm.action = editing ? button.dataset.url : @json(route('admin.posts.store'));
                postForm.querySelector('[name="_method"]').value = editing ? 'PUT' : 'POST';
                postForm.querySelector('[name="title"]').value = button.dataset.title ?? '';
                postForm.querySelector('[name="description"]').value = button.dataset.description ?? '';
            });

            const deleteModal = document.getElementById('deletePost');
            deleteModal.addEventListener('show.bs.modal', (event) => {
                const button = event.relatedTarget;
                deleteModal.querySelector('form').action = button.dataset.url;
                deleteModal.querySelector('[data-field="title"]').textContent = button.dataset.title;
            });

            @if ($errors->any())
                bootstrap.Modal.getOrCreateInstance(postModal).show();
            @endif
        });
    </script>
@endsection
