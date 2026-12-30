import { useForm } from "@inertiajs/react";
import ShopLayout from "../layouts/ShopLayout";
export default function ProductShow({ product }) {
    const { data, setData, post, processing, errors } = useForm({
        quantity: 1,
    });
    const submit = (e) => {
        e.preventDefault();
        post(`/cart/${product.id}`);
    };
    return (
        <ShopLayout title={product.name}>
            <div className="row g-4">
                <div className="col-md-5">
                    {product.image_url ? (
                        <img
                            className="img-fluid rounded"
                            src={product.image_url}
                            alt={product.name}
                        />
                    ) : (
                        <div className="bg-light rounded p-5 text-center">
                            <i className="bi bi-image display-1 text-secondary"></i>
                        </div>
                    )}
                </div>
                <div className="col-md-7">
                    <small className="text-secondary">
                        {product.category.name}
                    </small>
                    <h1 className="h3">{product.name}</h1>
                    <p className="fs-4 fw-bold">৳{product.price}</p>
                    <p>{product.description}</p>
                    <p className="text-secondary">{product.stock} in stock</p>
                    {product.stock > 0 && (
                        <form className="d-flex gap-2" onSubmit={submit}>
                            <input
                                className="form-control w-auto"
                                type="number"
                                min="1"
                                max={product.stock}
                                aria-label="Quantity"
                                value={data.quantity}
                                onChange={(e) =>
                                    setData("quantity", e.target.value)
                                }
                            />
                            <button
                                className="btn btn-primary"
                                disabled={processing}
                            >
                                Add to cart
                            </button>
                        </form>
                    )}
                    {errors.quantity && (
                        <div className="text-danger mt-2">
                            {errors.quantity}
                        </div>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
}
