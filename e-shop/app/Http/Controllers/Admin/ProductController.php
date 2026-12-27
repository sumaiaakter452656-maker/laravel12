<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
class ProductController extends Controller
{
public function index()
{
return view('admin.products.index', [
'products' => Product::with('category')->latest('id')->paginate(10),



]);
}
public function create()
{
return view('admin.products.form', [
'product' => new Product,
'categories' => Category::orderBy('name')->get(),
]);
}
public function store(Request $request)
{
Product::create($this->validated($request));
return redirect()->route('admin.products.index')->with('success', 'Product added.');
}
public function edit(Product $product)
{
return view('admin.products.form', [
'product' => $product,
'categories' => Category::orderBy('name')->get(),
]);
}
public function update(Request $request, Product $product)
{
$data = $this->validated($request);
if (isset($data['image']) && $product->image) {
Storage::disk('public')->delete($product->image);
}
$product->update($data);
return redirect()->route('admin.products.index')->with('success', 'Product updated.');
}
public function destroy(Product $product)
{
if ($product->image) {
Storage::disk('public')->delete($product->image);
}
$product->delete();
return back()->with('success', 'Product deleted.');
}
private function validated(Request $request): array
{
$data = $request->validate([
'category_id' => 'required|exists:categories,id',
'name' => 'required|string|max:255',
'description' => 'nullable|string',
'price' => 'required|numeric|min:0|max:99999999',
'stock' => 'required|integer|min:0',
'image' => 'nullable|image|max:2048',
]);
unset($data['image']);



if ($request->hasFile('image')) {
$data['image'] = $request->file('image')->store('products', 'public');
}
return $data;
}
}