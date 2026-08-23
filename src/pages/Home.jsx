import { Link } from 'react-router-dom';
import { FiArrowRight, FiPercent, FiTrendingUp } from 'react-icons/fi';
import HeroBanner from '../components/HeroBanner';
import CategoryBar from '../components/CategoryBar';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import './Home.css';

export default function Home() {
    const { products: trending, loading: loadingTrending } = useProducts({ limit: 8, sort: 'trending' });
    const { products: deals, loading: loadingDeals } = useProducts({ limit: 4, sort: 'deals' });

    return (
        <div className="home">
            <HeroBanner />
            <CategoryBar />


            {/* Trending Products */}
            <section className="home__trending container">
                <div className="section-heading">
                    <h2><FiTrendingUp style={{ marginRight: '8px' }} /> Trending Now</h2>
                    <p>Top-rated products loved by our community</p>
                </div>
                <div className="home__product-grid">
                    {loadingTrending ? (
                        <p>Loading trending products...</p>
                    ) : (
                        trending.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))
                    )}
                </div>
                <div className="home__view-all">
                    <Link to="/shop" className="btn btn-secondary">
                        View All Products <FiArrowRight />
                    </Link>
                </div>
            </section>

            {/* Deals Banner */}
            <section className="home__deals-banner container">
                <div className="home__deals-content">
                    <div className="home__deals-text">
                        <span className="home__deals-badge">
                            <FiPercent /> Limited Time
                        </span>
                        <h2>Mega Deals Up to 50% Off</h2>
                        <p>Don't miss out on our biggest sale of the season. Premium products at unbeatable prices.</p>
                        <Link to="/shop" className="btn btn-primary">
                            Shop Deals <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Best Deals Products */}
            <section className="home__deals container">
                <div className="section-heading">
                    <h2>🔥 Best Deals</h2>
                    <p>Biggest savings on premium products</p>
                </div>
                <div className="home__product-grid home__product-grid--4">
                    {loadingDeals ? (
                        <p>Loading deals...</p>
                    ) : (
                        deals.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))
                    )}
                </div>
            </section>
        </div>
    );
}
