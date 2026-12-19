<?php

namespace App\Http\Controllers;

use App\Models\category;
use App\Models\Product;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Product::all();
        return view('backend.products.index', compact('products'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $cats = category::all();
        return view('backend.products.create', compact('cats'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request){
    //dd($request->featured_photo);
     
        $product = new Product();
        $validated = $request->validate([
            'name' => 'required|max:50|min:3',
            'description' => 'required|max:255|min:5',
            'price' => 'required|gt:0',
            'quantity' => 'required',
            'featured_photo' => 'image|mimes:jpeg,png,jpg|max:2048',
            'category' => 'required'
        ]);
        if ($request->file('featured_photo') == "") {
            $imageName = 'nophoto.jpg';
        }else{
            $imageName = 'PR'.time().'.'.$request->featured_photo->extension();
               // upload featured photo
        // $imageName = 'PR'.time().'.'.$request->featured_photo->extension();
        $request->file('featured_photo')->move(public_path('backend/product_featured_photo'), $imageName);        
        }
        //database insert
        $product->name = $request->name;
        $product->description = $request->description;
        $product->price = $request->price;
        $product->quantity = $request->quantity;
        $product->category_id = $request->category;
        $product->featured_photo = 'backend/product_featured_photo/'.$imageName;
           
           $product->save();
           return redirect('products')->with('success', 'New Product added successfully');
     }



    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return view('backend.products.show', compact('product'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        return view('backend.products.edit', compact('product'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'required|max:50|min:3',
            'description' => 'required|max:255|min:5',
            'price' => 'required|gt:0',
            'quantity' => 'required',
            'category' => 'required'
        ]);

        $product->update($validated);

        return redirect()->route('products.index')
            ->with('success', 'Product updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product )
    {
        //dd($product);
        $product->delete();
        return redirect('products')->with('success', 'Product deleted successfully');

    }
}
