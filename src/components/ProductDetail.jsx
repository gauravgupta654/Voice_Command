import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiStar, FiArrowLeft, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../hooks/useProducts';
import ProductCard from './ProductCard';
import './ProductDetail.css';

export default function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { toggleLike, likes } = useAuth();
    const [quantity, setQuantity] = useState(1);

    const { product, loading } = useProducts({ id: Number(id) });
    const { products: relatedProducts } = useProducts({ limit: 4 }); // In real app, query by category instead of random

    const liked = likes?.some(p => p.id === Number(id));

    useEffect(() => {
        const handleVoice = (e) => {
            if (!product) return;
            const action = e.detail;
            if (action === 'add_to_cart') {
                for (let i = 0; i < quantity; i++) addToCart(product);
            } else if (action === 'like') {
                toggleLike(product);
            } else if (action === 'increase') {
                setQuantity(q => q + 1);
            } else if (action === 'decrease') {
                setQuantity(q => Math.max(1, q - 1));
            }
        };
        window.addEventListener('voicectrl:product', handleVoice);
        return () => window.removeEventListener('voicectrl:product', handleVoice);
    }, [product, quantity, addToCart, toggleLike]);

    if (loading) {
        return (
            <div className="product-detail__not-found container">
                <h2>Loading product...</h2>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="product-detail__not-found container">
                <h2>Product not found</h2>
                <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
            </div>
        );
    }

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <FiStar
                    key={i}
                    className={`pd-star ${i <= Math.round(rating) ? 'pd-star--filled' : ''}`}
                />
            );
        }
        return stars;
    };

    return (
        <div className="product-detail container">
            <Link to="/shop" className="product-detail__back">
                <FiArrowLeft /> Back to Shop
            </Link>

            <div className="product-detail__main">
                {/* Image */}
                <div className="product-detail__image-section">
                    <div className="product-detail__image-wrap">
                        <img src={product.image} alt={product.name} />
                        {discount > 0 && (
                            <span className="badge badge-discount product-detail__badge">-{discount}%</span>
                        )}
                    </div>
                </div>

                {/* Info */}
                <div className="product-detail__info">
                    <span className="product-detail__category">{product.category}</span>
                    <h1 className="product-detail__name">{product.name}</h1>
                    <span className="product-detail__brand">by {product.brand}</span>

                    <div className="product-detail__rating">
                        <div className="product-detail__stars">{renderStars(product.rating)}</div>
                        <span>{product.rating} ({product.reviews} reviews)</span>
                    </div>

                    <div className="product-detail__prices">
                        <span className="product-detail__price">₹{product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                            <span className="product-detail__original">₹{product.originalPrice.toFixed(2)}</span>
                        )}
                        {discount > 0 && (
                            <span className="product-detail__save">Save ₹{(product.originalPrice - product.price).toFixed(2)}</span>
                        )}
                    </div>

                    <div className="product-detail__tags">
                        {product.tags.map(tag => (
                            <span key={tag} className="product-detail__tag">#{tag}</span>
                        ))}
                    </div>

                    <p className="product-detail__desc">
                        Premium quality {product.name.toLowerCase()} from {product.brand}.
                        This product comes with our satisfaction guarantee and free returns within 30 days.
                        Perfect for those who appreciate quality and style.
                    </p>

                    {/* Quantity + Add to cart */}
                    <div className="product-detail__actions">
                        <div className="product-detail__qty">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)}>+</button>
                        </div>
                        <button
                            className="btn btn-primary product-detail__add"
                            onClick={() => {
                                for (let i = 0; i < quantity; i++) addToCart(product);
                            }}
                            disabled={!product.inStock}
                        >
                            <FiShoppingCart />
                            {product.inStock ? `Add to Cart — ₹${(product.price * quantity).toFixed(2)}` : 'Out of Stock'}
                        </button>
                        <button
                            className={`product-detail__wishlist ${liked ? 'product-detail__wishlist--liked' : ''}`}
                            onClick={() => toggleLike(product)}
                        >
                            <FiHeart />
                        </button>
                    </div>

                    {/* Features */}
                    <div className="product-detail__features">
                        <div className="product-detail__feature">
                            <FiTruck /> <span>Free shipping over $50</span>
                        </div>
                        <div className="product-detail__feature">
                            <FiShield /> <span>2-year warranty</span>
                        </div>
                        <div className="product-detail__feature">
                            <FiRefreshCw /> <span>30-day free returns</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related */}
            {relatedProducts.length > 0 && (
                <section className="product-detail__related">
                    <div className="section-heading">
                        <h2>Related Products</h2>
                        <p>You might also like these</p>
                    </div>
                    <div className="product-detail__related-grid">
                        {relatedProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
