<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        return view('admin.categories.index', [
            'categories' => Category::withCount('products')->orderBy('name')->get(),
        ]);
    }
    public function store(Request $request)
    {
        Category::create($request->validate([
            'name' => 'required|string|max:255|unique:categories',
        ]));
        return back()->with('success', 'Category added.');
    }
    public function destroy(Category $category)
    {
        if ($category->products()->exists()) {
            return back()->with('error', 'Move or delete its products first.');
        }
        $category->delete();
        return back()->with('success', 'Category deleted.');
    }
}
