import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

export default function ProductPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const token = localStorage.getItem("accessToken");

    const fetchProduct = async () => {
        try {
            // fetch all products and find the one matching the id
            const res = await api.get("/user/products", {
                headers: { Authorization: `Bearer ${token}` }
            });
            const found = res.data.products.find((p) => p._id === id);
            setProduct(found || null);
            if (!found) setError("Product not found");
        } catch (err) {
            setError("Failed to fetch product");
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const handleBuy = async () => {
        setMessage("");
        setError("");
        try {
            const res = await api.post(
                "/user/buyProduct",
                {
                    product_id: id,
                    quantity_buying: Number(quantity),
                    price: Number(price)
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage(res.data.message);
        } catch (err) {
            setError(err.response?.data?.message || "Buy failed");
        }
    };

    const handleSell = async () => {
        setMessage("");
        setError("");
        try {
            const res = await api.post(
                "/user/sellProduct",
                {
                    product_id: id,
                    quantity_selling: Number(quantity),
                    price: Number(price)
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage(res.data.message);
        } catch (err) {
            setError(err.response?.data?.message || "Sell failed");
        }
    };

    if (!product) return <p>{error || "Loading..."}</p>;

    return (
        <div>
            <h2>{product.symbol} — {product.name}</h2>
            <p>Total quantity: {product.total_quantity}</p>

            {message && <p style={{ color: "green" }}>{message}</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            <div>
                <input
                    type="number"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
            </div>
            <div>
                <button onClick={handleBuy}>BUY</button>
                <button onClick={handleSell}>SELL</button>
            </div>
        </div>
    );
}
