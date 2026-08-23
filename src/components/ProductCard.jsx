import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiStar, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { likes = [], toggleLike } = useAuth() || {};
    const [imageLoaded, setImageLoaded] = useState(false);

    const isLiked = likes.some(p => p.id === product.id);

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <FiStar
                    key={i}
                    className={`product-card__star ${i <= Math.round(rating) ? 'product-card__star--filled' : ''}`}
                />
            );
        }
        return stars;
    };

    const handleLikeClick = (e) => {
        e.preventDefault();
        if (toggleLike) toggleLike(product);
    };

    return (
        <div className="product-card glass-card">
            {/* Image */}
            <div className="product-card__image-wrap">
                <Link to={`/product/${product.id}`} style={{ display: 'block', height: '100%' }}>
                    {!imageLoaded && <div className="product-card__skeleton"></div>}
                    <img
                        src={product.image}
                        alt={product.name}
                        className={`product-card__image ${imageLoaded ? 'loaded' : ''}`}
                        onLoad={() => setImageLoaded(true)}
                        loading="lazy"
                    />
                </Link>

                {/* Overlay actions */}
                <div className="product-card__overlay">
                    <Link to={`/product/${product.id}`} className="product-card__action" title="Quick view">
                        <FiEye />
                    </Link>
                    <button
                        className={`product-card__action ${isLiked ? 'product-card__action--liked' : ''}`}
                        onClick={handleLikeClick}
                        title="Add to wishlist"
                    >
                        <FiHeart />
                    </button>
                </div>

                {/* Badges */}
                <div className="product-card__badges">
                    {discount > 0 && (
                        <span className="badge badge-discount">-{discount}%</span>
                    )}
                    {!product.inStock && (
                        <span className="badge" style={{ background: 'var(--text-muted)', color: '#fff' }}>Sold Out</span>
                    )}
                </div>
            </div>

            {/* Info */}
            <div className="product-card__info">
                <span className="product-card__category">{product.category}</span>
                <Link to={`/product/${product.id}`}>
                    <h3 className="product-card__name">{product.name}</h3>
                </Link>
                <div className="product-card__brand">{product.brand}</div>

                {/* Rating */}
                <div className="product-card__rating">
                    <div className="product-card__stars">
                        {renderStars(product.rating)}
                    </div>
                    <span className="product-card__rating-text">
                        {product.rating} ({product.reviews})
                    </span>
                </div>

                {/* Price */}
                <div className="product-card__price-row">
                    <div className="product-card__prices">
                        <span className="product-card__price">₹{product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                            <span className="product-card__original-price">₹{product.originalPrice.toFixed(2)}</span>
                        )}
                    </div>
                    <button
                        className="product-card__cart-btn"
                        onClick={(e) => { e.preventDefault(); addToCart(product); }}
                        disabled={!product.inStock}
                        title={product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    >
                        <FiShoppingCart />
                    </button>
                </div>
            </div>
        </div>
    );
}
