import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function ShowProducts() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const token = localStorage.getItem("accessToken");

    const fetchProducts = async () => {
        try {
            const res = await api.get("/user/products", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(res.data.products);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            <h2>All Products</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <ul>
                {products.map((product) => (
                    <li
                        key={product._id}
                        onClick={() => navigate(`/product/${product._id}`)}
                        style={{ cursor: "pointer", marginBottom: "8px" }}
                    >
                        <strong>{product.symbol}</strong> — {product.name} (total: {product.total_quantity})
                    </li>
                ))}
            </ul>
        </div>
    );
}
