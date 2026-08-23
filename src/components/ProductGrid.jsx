import { useFilters } from '../context/FilterContext';
import { useProducts } from '../hooks/useProducts';
import ProductCard from './ProductCard';
import './ProductGrid.css';

export default function ProductGrid() {
    const { filters, setSortBy } = useFilters();
    const { products: filteredProducts, loading } = useProducts();

    return (
        <div className="product-grid-wrapper">
            {/* Header */}
            <div className="product-grid__header">
                <span className="product-grid__count">
                    <strong>{filteredProducts.length}</strong> products found
                </span>
                <select
                    className="product-grid__sort"
                    value={filters.sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low → High</option>
                    <option value="price-high">Price: High → Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="newest">Newest</option>
                    <option value="discount">Best Deals</option>
                </select>
            </div>

            {/* Grid */}
            {
                loading ? (
                    <div className="product-grid__loading">
                        <h3>Loading products...</h3>
                    </div>
                ) : filteredProducts.length > 0 ? (
                    <div className="product-grid">
                        {filteredProducts.map((product, i) => (
                            <div key={product.id} className="product-grid__item" style={{ animationDelay: `${i * 0.05}s` }}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="product-grid__empty">
                        <span className="product-grid__empty-icon">🔍</span>
                        <h3>No products found</h3>
                        <p>Try adjusting your filters or search query</p>
                    </div>
                )
            }
        </div >
    );
}
