import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function ShowMyProducts() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const token = localStorage.getItem("accessToken");

    const fetchProducts = async () => {
        try {
            const res = await api.get('/user/listProductsOwned', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(res.data.products_owned);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch your products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div>
            <h2>My Products</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <ul>
                {products.map((product) => (
                    <li
                        key={product.productId}
                        onClick={() => navigate(`/product/${product.productId}`)}
                        style={{ cursor: "pointer", marginBottom: "8px" }}
                    >
                        <strong>{product.productSymbol}</strong> — {product.productName} (owned: {product.amountOwned})
                    </li>
                ))}
            </ul>
        </div>
    );
}
