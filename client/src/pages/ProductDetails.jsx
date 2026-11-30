import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/Axios';
import { AuthContext } from '../context/AuthContext';
import {
  FaShoppingBag,
  FaTag,
  FaExternalLinkAlt,
  FaArrowLeft,
  FaCheckCircle,
  FaExclamationCircle,
} from 'react-icons/fa';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load product details.'
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleAction = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setBookingLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const response = await api.post('/bookings', {
        productId: product?._id || id,
      });

      setSuccessMsg(
        response.data?.message || 'Order / request placed successfully!'
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Request failed. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F172A] text-slate-200 flex items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-slate-400">
            Loading product details...
          </p>
        </div>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="min-h-screen bg-[#0F172A] text-slate-200 flex flex-col items-center justify-center px-4 text-center">
        <div className="bg-[#1E293B]/80 backdrop-blur-md border border-slate-700/70 rounded-2xl p-8 max-w-md w-full shadow-xl">
          <FaExclamationCircle className="text-rose-400 text-4xl mx-auto mb-3" />
          <p className="text-lg font-semibold text-rose-300 mb-5">{error}</p>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
          >
            <FaArrowLeft className="text-sm" />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const displayPrice =
    typeof product.price === 'number' ? product.price : Number(product.price || 0);

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Navigation */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition mb-6 cursor-pointer"
        >
          <FaArrowLeft className="text-xs" />
          Back to Products
        </button>

        {/* Main Card */}
        <div className="bg-[#1E293B]/75 backdrop-blur-xl border border-slate-700/60 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          {/* Product Image / Fallback */}
          <div className="bg-slate-900/70 flex items-center justify-center p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-700/60">
            {product.image ? (
              <img
                src={product.image}
                alt={product.title || 'Product'}
                className="w-full h-72 sm:h-96 object-cover rounded-2xl shadow-lg"
              />
            ) : (
              <div className="w-full h-72 sm:h-96 rounded-2xl bg-slate-800/90 border border-slate-700 flex flex-col items-center justify-center text-slate-400 px-4 text-center">
                <FaShoppingBag className="text-5xl mb-3 text-indigo-400/80" />
                <span className="text-lg font-bold uppercase tracking-widest">
                  {product.category || 'Product'}
                </span>
              </div>
            )}
          </div>

          {/* Product Info & Action Panel */}
          <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              {product.category && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 mb-4">
                  <FaTag className="text-[11px]" />
                  {product.category}
                </span>
              )}

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
                {product.title}
              </h1>

              <div className="text-3xl font-bold text-emerald-400 mb-6">
                {displayPrice === 0 ? 'Free' : `₹${displayPrice.toLocaleString('en-IN')}`}
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {product.description || 'No description available for this item.'}
              </p>

              {product.url && (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 underline underline-offset-4 mb-6"
                >
                  <span>Visit Product Link</span>
                  <FaExternalLinkAlt className="text-xs" />
                </a>
              )}
            </div>

            {/* Action Box */}
            <div className="pt-6 border-t border-slate-700/60">
              <button
                type="button"
                onClick={handleAction}
                disabled={bookingLoading || Boolean(successMsg)}
                className={`w-full py-3.5 px-6 rounded-xl font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2 ${
                  Boolean(successMsg)
                    ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                    : bookingLoading
                      ? 'bg-indigo-600/60 text-white/80 cursor-wait'
                      : 'bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white shadow-lg shadow-indigo-600/25 cursor-pointer'
                }`}
              >
                {bookingLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : successMsg ? (
                  <>
                    <FaCheckCircle />
                    Request Confirmed
                  </>
                ) : (
                  <>
                    <FaShoppingBag />
                    Proceed / Order Now
                  </>
                )}
              </button>

              {error && (
                <div className="mt-4 flex items-center gap-2.5 text-sm text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-4 py-3">
                  <FaExclamationCircle className="shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              {successMsg && (
                <div className="mt-4 flex items-center gap-2.5 text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3">
                  <FaCheckCircle className="shrink-0 text-emerald-400" />
                  <span>{successMsg}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;