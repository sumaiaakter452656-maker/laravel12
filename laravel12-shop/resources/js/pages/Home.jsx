import { Link, router } from "@inertiajs/react";
import { useState } from "react";
import ShopLayout from "../layouts/ShopLayout";

export default function Home({ products, categories, filters }) {
    const [form, setForm] = useState({
        search: filters.search ?? "",
        category: filters.category ?? "",
        min: filters.min ?? "",
        max: filters.max ?? "",
        sort: filters.sort ?? "newest",
    });
    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const submit = (e) => {
        e.preventDefault();
        // Send only the filters that are filled in, to keep the URL short
        const filled = Object.fromEntries(
            Object.entries(form).filter(([, value]) => value !== ""),
        );
        router.get("/", filled, { preserveState: true });
    };
    return (
        <ShopLayout title="Products">
            <form className="row g-2 mb-4" onSubmit={submit}>
                <div className="col-md-3">
                    <input
                        className="form-control"
                        name="search"
                        placeholder="Search products"
                        aria-label="Search products"
                        value={form.search}
                        onChange={change}
                    />
                </div>
                <div className="col-md-2">
                    <select
                        className="form-select"
                        name="category"
                        aria-label="Category"
                        value={form.category}
                        onChange={change}
                    >
                        <option value="">All categories</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="col-6 col-md-1">
                    <input
                        className="form-control"
                        type="number"
                        min="0"
                        name="min"
                        placeholder="Min ৳"
                        aria-label="Minimum price"
                        value={form.min}
                        onChange={change}
                    />
                </div>
                <div className="col-6 col-md-1">
                    <input
                        className="form-control"
                        type="number"
                        min="0"
                        name="max"
                        placeholder="Max ৳"
                        aria-label="Maximum price"
                        value={form.max}
                        onChange={change}
                    />
                </div>
                <div className="col-md-2">
                    <select
                        className="form-select"
                        name="sort"
                        aria-label="Sort by"
                        value={form.sort}
                        onChange={change}
                    >
                        <option value="newest">Newest</option>
                        <option value="price_low">Price: low to high</option>
                        <option value="price_high">Price: high to low</option>
                    </select>
                </div>
                <div className="col-md-3 d-flex gap-2">
                    <button className="btn btn-primary flex-grow-1">
                        Filter
                    </button>
                    <a className="btn btn-outline-secondary" href="/">
                        Clear
                    </a>
                </div>
            </form>
            {products.data.length === 0 && (
                <p>No products found. Try fewer filters.</p>
            )}
            <div className="row g-4">
                {products.data.map((product) => (
                    <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                        <div className="card h-100">
                            {product.image_url ? (
                                <img
                                    className="card-img-top product-img"
                                    src={product.image_url}
                                    alt={product.name}
                                />
                            ) : (
                                <div
                                    className="product-img bg-light d-flex align-items-center justify-content-center"
                                >
                                    <i className="bi bi-image fs-1 text-secondary"></i>
                                </div>
                            )}
                            <div className="card-body d-flex flex-column">
                                <small className="text-secondary">
                                    {product.category.name}
                                </small>
                                <Link
                                    className="fw-semibold"
                                    href={`/products/${product.id}`}
                                >
                                    {product.name}
                                </Link>

                                <div className="mb-3">৳{product.price}</div>
                                <button
                                    className="btn btn-primary mt-auto"
                                    disabled={product.stock === 0}
                                    onClick={() =>
                                        router.post(
                                            `/cart/${product.id}`,
                                            { quantity: 1 },
                                            {
                                                preserveScroll: true,
                                            },
                                        )
                                    }
                                >
                                    {product.stock === 0
                                        ? "Out of stock"
                                        : "Add to cart"}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="d-flex justify-content-between mt-4">
                {products.prev_page_url ? (
                    <Link href={products.prev_page_url}>Previous</Link>
                ) : (
                    <span />
                )}
                {products.next_page_url && (
                    <Link href={products.next_page_url}>Next</Link>
                )}
            </div>
        </ShopLayout>
    );
}
