
import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/Axios';
import { AuthContext } from '../context/AuthContext';
import {
    FaShoppingCart,
    FaArrowLeft,
    FaTag,
    FaBox,
    FaCheckCircle
} from 'react-icons/fa';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartLoading, setCartLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Failed to load product details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setCartLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            // Apne backend cart API ke according endpoint adjust karna
            await api.post('/cart/add', {
                productId: product._id,
                quantity
            });

            setSuccessMsg('Product added to cart successfully!');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to add product to cart.'
            );
        } finally {
            setCartLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-gray-200 border-t-black rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500 font-medium">
                        Loading product...
                    </p>
                </div>
            </div>
        );
    }

    if (error && !product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p className="text-red-500 text-lg font-semibold">
                    {error}
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="bg-black text-white px-6 py-3 rounded-xl"
                >
                    Go Home
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-6xl mx-auto">

                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-600 hover:text-black mb-8 font-semibold transition"
                >
                    <FaArrowLeft />
                    Back to Products
                </button>

                <div className="bg-white rounded-3xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

                    {/* Product Image */}

                    <div className="bg-gray-100 p-6 md:p-10 flex items-center justify-center min-h-[350px]">

                        <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-[350px] object-contain hover:scale-105 transition duration-500"
                        />

                    </div>

                    {/* Product Information */}

                    <div className="p-6 md:p-12 flex flex-col justify-center">

                        <span className="bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full w-fit mb-5">
                            <FaTag className="inline mr-2" />
                            {product.category}
                        </span>

                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
                            {product.title}
                        </h1>

                        <p className="text-gray-500 leading-relaxed text-base md:text-lg mb-8">
                            {product.description}
                        </p>

                        {/* Price */}

                        <div className="border-y border-gray-100 py-6 mb-6">

                            <p className="text-sm font-semibold text-gray-400 uppercase mb-2">
                                Product Price
                            </p>

                            <h2 className="text-4xl font-black text-gray-900">
                                ₹{Number(product.price).toLocaleString('en-IN')}
                            </h2>

                        </div>

                        {/* Quantity */}

                        <div className="mb-8">

                            <p className="text-sm font-bold text-gray-700 mb-3">
                                Quantity
                            </p>

                            <div className="flex items-center border border-gray-200 rounded-xl w-fit overflow-hidden">

                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className="px-5 py-3 hover:bg-gray-100 font-bold"
                                >
                                    -
                                </button>

                                <span className="px-5 font-bold">
                                    {quantity}
                                </span>

                                <button
                                    onClick={() => setQuantity(q => q + 1)}
                                    className="px-5 py-3 hover:bg-gray-100 font-bold"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        {/* Total */}

                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-500 font-medium">
                                Total Amount
                            </span>

                            <span className="text-xl font-extrabold text-gray-900">
                                ₹{(Number(product.price) * quantity).toLocaleString('en-IN')}
                            </span>
                        </div>

                        {/* Add to Cart */}

                        <button
                            onClick={handleAddToCart}
                            disabled={cartLoading}
                            className="w-full flex items-center justify-center gap-3 bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 hover:-translate-y-1 transition duration-300 shadow-lg disabled:opacity-50"
                        >
                            <FaShoppingCart />

                            {cartLoading
                                ? 'Adding...'
                                : 'Add to Cart'
                            }
                        </button>

                        {/* Messages */}

                        {error && (
                            <p className="mt-4 text-red-600 bg-red-50 p-3 rounded-xl text-center">
                                {error}
                            </p>
                        )}

                        {successMsg && (
                            <p className="mt-4 text-green-700 bg-green-50 p-3 rounded-xl text-center flex items-center justify-center gap-2">
                                <FaCheckCircle />
                                {successMsg}
                            </p>
                        )}

                        {/* Footer Info */}

                        <div className="flex items-center gap-3 text-gray-500 text-sm mt-6">
                            <FaBox />
                            <span>Quality product from our store</span>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
