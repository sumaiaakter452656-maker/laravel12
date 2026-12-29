<?php $__env->startSection('title', 'Login'); ?>
<?php $__env->startSection('content'); ?>
<form method="POST" action="/login">
    <?php echo csrf_field(); ?>
    <div class="mb-3">
        <label class="form-label" for="email">Email</label>
        <input class="form-control" id="email" type="email" name="email" value="<?php echo e(old('email')); ?>" required>
    </div>
    <div class="mb-3">
        <label class="form-label" for="password">Password</label>
        <input class="form-control" id="password" type="password" name="password" required>
    </div>
    <button class="btn btn-primary w-100">Login</button>
</form>
<p class="text-center mt-3 mb-0">New here? <a href="/register">Create an account</a></p>
<?php $__env->stopSection(); ?>
<?php echo $__env->make('layouts.auth', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH D:\laragon\www\laravel12-eshop\resources\views/auth/login.blade.php ENDPATH**/ ?>