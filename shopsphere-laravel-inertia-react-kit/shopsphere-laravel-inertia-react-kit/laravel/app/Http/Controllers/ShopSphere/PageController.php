<?php

namespace App\Http\Controllers\ShopSphere;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Renders the ShopSphere React pages.
 *
 * Every page works with no props (demo data from resources/js/ShopSphere/data).
 * To go live, replace the `props()` stubs with real queries. The prop names each
 * page accepts are documented at the top of its .jsx file and in README.md.
 */
class PageController extends Controller
{
    public function store(Request $request, string $page): Response
    {
        return $this->render("Store/{$page}", $request);
    }

    public function auth(Request $request, string $page): Response
    {
        return $this->render("Auth/{$page}", $request, ['status' => session('status')]);
    }

    public function account(Request $request, string $page): Response
    {
        return $this->render("Account/{$page}", $request);
    }

    public function vendor(Request $request, string $page): Response
    {
        return $this->render("Vendor/{$page}", $request);
    }

    public function admin(Request $request, string $page): Response
    {
        return $this->render("Admin/{$page}", $request);
    }

    private function render(string $component, Request $request, array $extra = []): Response
    {
        // Route parameters (slug, category, number, id) are passed straight through as props.
        $params = $request->route()->parameters();
        unset($params['page']);

        return Inertia::render('ShopSphere/' . $component, array_merge($params, $this->props($component, $request), $extra));
    }

    /**
     * Hook for real data. Examples:
     *   'Store/Home'    => ['featured' => ProductResource::collection(Product::featured()->take(10)->get())],
     *   'Store/Product' => ['product' => new ProductResource(Product::whereSlug($request->route('slug'))->firstOrFail())],
     *   'Store/Shop'    => ['products' => Product::filter($request->all())->paginate(12)->withQueryString()],
     */
    protected function props(string $component, Request $request): array
    {
        return [];
    }
}
