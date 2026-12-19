<?php

// Shared with the frontend as window.ShopSphereConfig (see integration-snippets/app.blade.head.txt).
return [
    'appName' => env('APP_NAME', 'ShopSphere'),
    'mode' => env('SHOPSPHERE_MODE', 'demo'), // 'demo' | 'server'
    'currency' => [
        'code' => env('SHOPSPHERE_CURRENCY', 'USD'),
        'symbol' => env('SHOPSPHERE_CURRENCY_SYMBOL', '$'),
        'locale' => env('SHOPSPHERE_LOCALE', 'en-US'),
    ],
    'freeShippingThreshold' => (float) env('SHOPSPHERE_FREE_SHIPPING', 75),
    'taxRate' => (float) env('SHOPSPHERE_TAX_RATE', 0.05),
    'commissionRate' => (float) env('SHOPSPHERE_COMMISSION', 0.10),
    'supportEmail' => env('SHOPSPHERE_SUPPORT_EMAIL', 'support@example.com'),
    'supportPhone' => env('SHOPSPHERE_SUPPORT_PHONE', ''),
];
