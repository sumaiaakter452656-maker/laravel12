import { Head, Link, router, usePage } from "@inertiajs/react";
export default function ShopLayout({ title, children }) {
    const { auth, cartCount, message } = usePage().props;
    const role = auth.user?.role;
    return (
        <>
            <Head title={title} />
            <nav className="navbar navbar-expand bg-white border-bottom">
                <div className="container">
                    <Link className="navbar-brand fw-bold" href="/">
                        My Shop
                    </Link>
                    <div className="d-flex align-items-center gap-3">
                        <Link href="/cart">
                            <i className="bi bi-cart"></i> Cart ({cartCount})
                        </Link>
                        {role === "customer" && (
                            <Link href="/my-orders">My orders</Link>
                        )}
                        {/* Blade pages need a normal <a>, not <Link> */}
                        {auth.user?.canAdmin && (
                            <a href="/admin">Admin panel</a>
                        )}
                        {!auth.user && <a href="/login">Login</a>}
                        {auth.user && (
                            <button
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => router.post("/logout")}
                            >
                                Logout
                            </button>
                        )}
                    </div>
                </div>
            </nav>
            <main className="container py-4">
                {message.success && (
                    <div className="alert alert-success">{message.success}</div>
                )}
                {message.error && (
                    <div className="alert alert-danger">{message.error}</div>
                )}
                {children}
                {/* footer */}
            </main>
        </>
    );
}
