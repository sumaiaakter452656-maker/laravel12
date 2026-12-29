<?php $__env->startSection('title', 'Orders'); ?>
<?php $__env->startSection('content'); ?>
<table class="table table-striped align-middle">
    <thead>
        <tr>
            <th>No.</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Delivery</th>
            <th></th>
        </tr>
    </thead>
    <tbody>
        <?php $__empty_1 = true; $__currentLoopData = $orders; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $order): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
        <tr>
            <td>#<?php echo e($order->id); ?></td>
            <td><?php echo e($order->name); ?></td>
            <td><?php echo e($order->created_at->format('d M Y')); ?></td>
            <td>৳<?php echo e($order->total); ?></td>
            <td><?php echo e(strtoupper($order->payment_method)); ?>: <?php echo e($order->payment_status); ?></td>
            <td><?php echo e(ucfirst($order->status)); ?></td>
            <td class="small">
                <?php echo e($order->deliverySlot?->label ?? '-'); ?><br>
                <?php echo e($order->deliveryUser?->name ?? 'Not given to anyone'); ?>

            </td>
            <td class="text-end"><a class="btn btn-sm btn-outline-primary" href="<?php echo e(route('admin.orders.show', $order)); ?>">View</a></td>
        </tr>
        <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
        <tr>
            <td colspan="8">No orders yet.</td>
        </tr>
        <?php endif; ?>
    </tbody>
</table>
<?php echo e($orders->links()); ?>

<?php $__env->stopSection(); ?>
<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH D:\laragon\www\laravel12-eshop\resources\views/admin/orders/index.blade.php ENDPATH**/ ?>