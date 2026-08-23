import { Link } from 'react-router-dom';
import { FiArrowRight, FiZap } from 'react-icons/fi';
import './HeroBanner.css';

export default function HeroBanner() {
    return (
        <section className="hero">


            <div className="hero__content container">
                <div className="hero__text">
                    <div className="hero__badge">
                        <FiZap /> New Season Collection 2026
                    </div>
                    <h1 className="hero__title">
                        Discover Your
                        <span className="hero__title-accent"> Perfect Style</span>
                    </h1>
                    <p className="hero__subtitle">
                        Explore 1000+ premium products across 8 categories with exclusive deals up to 50% off.
                        Free shipping on orders over $50.
                    </p>
                    <div className="hero__cta">
                        <Link to="/shop" className="btn btn-primary hero__btn">
                            Shop Now <FiArrowRight />
                        </Link>
                        <Link to="/shop" className="btn btn-secondary hero__btn">
                            View Deals
                        </Link>
                    </div>
                    <div className="hero__stats">
                        <div className="hero__stat">
                            <span className="hero__stat-value">40+</span>
                            <span className="hero__stat-label">Products</span>
                        </div>
                        <div className="hero__stat-divider"></div>
                        <div className="hero__stat">
                            <span className="hero__stat-value">8</span>
                            <span className="hero__stat-label">Categories</span>
                        </div>
                        <div className="hero__stat-divider"></div>
                        <div className="hero__stat">
                            <span className="hero__stat-value">50%</span>
                            <span className="hero__stat-label">Max Discount</span>
                        </div>
                    </div>
                </div>

                <div className="hero__visual">
                    <div className="hero__card hero__card--1">
                        <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop" alt="Featured product" />
                    </div>
                    <div className="hero__card hero__card--2">
                        <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop" alt="Featured product" />
                    </div>
                    <div className="hero__card hero__card--3">
                        <img src="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300&h=300&fit=crop" alt="Featured product" />
                    </div>
                </div>
            </div>
        </section>
    );
}
