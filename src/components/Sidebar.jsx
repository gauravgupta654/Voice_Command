import { useState } from 'react';
import { FiChevronDown, FiX, FiStar } from 'react-icons/fi';
import { useFilters } from '../context/FilterContext';
import { useProducts } from '../hooks/useProducts';
import categories from '../data/categories';
import './Sidebar.css';

function AccordionSection({ title, defaultOpen = true, children }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="sidebar__section">
            <button className="sidebar__section-header" onClick={() => setOpen(!open)}>
                <span>{title}</span>
                <FiChevronDown className={`sidebar__chevron ${open ? 'sidebar__chevron--open' : ''}`} />
            </button>
            <div className={`sidebar__section-body ${open ? 'sidebar__section-body--open' : ''}`}>
                <div className="sidebar__section-content">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default function Sidebar() {
    const {
        filters, setCategory, setPriceRange, setMinRating,
        toggleBrand, setInStockOnly, clearFilters
    } = useFilters();
    const { brands } = useProducts();

    const activeFilterCount = [
        filters.category,
        filters.minRating > 0,
        filters.brands.length > 0,
        filters.inStockOnly,
        filters.priceRange[0] > 0 || filters.priceRange[1] < 50000,
    ].filter(Boolean).length;

    return (
        <aside className="sidebar">
            <div className="sidebar__header">
                <h3 className="sidebar__title">Filters</h3>
                {activeFilterCount > 0 && (
                    <button className="sidebar__clear" onClick={clearFilters}>
                        <FiX /> Clear All ({activeFilterCount})
                    </button>
                )}
            </div>

            {/* Categories */}
            <AccordionSection title="Category">
                <div className="sidebar__options">
                    {categories.map(cat => (
                        <label key={cat.id} className="sidebar__checkbox">
                            <input
                                type="radio"
                                name="category"
                                checked={filters.category === cat.name}
                                onChange={() => setCategory(filters.category === cat.name ? '' : cat.name)}
                            />
                            <span className="sidebar__check-custom"></span>
                            <cat.icon style={{ color: cat.color, fontSize: '0.85rem' }} />
                            <span>{cat.name}</span>
                            <span className="sidebar__count">{cat.productCount}</span>
                        </label>
                    ))}
                </div>
            </AccordionSection>

            {/* Price Range */}
            <AccordionSection title="Price Range">
                <div className="sidebar__price">
                    <div className="sidebar__price-labels">
                        <span>₹{filters.priceRange[0]}</span>
                        <span>₹{filters.priceRange[1]}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="50000"
                        value={filters.priceRange[1]}
                        onChange={(e) => setPriceRange([filters.priceRange[0], Number(e.target.value)])}
                        className="sidebar__range"
                    />
                    <div className="sidebar__price-presets">
                        {[500, 1000, 5000, 10000].map(val => (
                            <button key={val} className="sidebar__price-preset" onClick={() => setPriceRange([0, val])}>
                                Under ₹{val}
                            </button>
                        ))}
                    </div>
                </div>
            </AccordionSection>

            {/* Rating */}
            <AccordionSection title="Rating">
                <div className="sidebar__options">
                    {[4, 3, 2, 1].map(r => (
                        <label key={r} className="sidebar__checkbox">
                            <input
                                type="radio"
                                name="rating"
                                checked={filters.minRating === r}
                                onChange={() => setMinRating(filters.minRating === r ? 0 : r)}
                            />
                            <span className="sidebar__check-custom"></span>
                            <div className="sidebar__rating-stars">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <FiStar key={i} className={i <= r ? 'star-filled' : 'star-empty'} />
                                ))}
                            </div>
                            <span>& Up</span>
                        </label>
                    ))}
                </div>
            </AccordionSection>

            {/* Brands */}
            <AccordionSection title="Brands" defaultOpen={false}>
                <div className="sidebar__options sidebar__options--scrollable">
                    {brands.map(brand => (
                        <label key={brand} className="sidebar__checkbox">
                            <input
                                type="checkbox"
                                checked={filters.brands.includes(brand)}
                                onChange={() => toggleBrand(brand)}
                            />
                            <span className="sidebar__check-custom sidebar__check-custom--box"></span>
                            <span>{brand}</span>
                        </label>
                    ))}
                </div>
            </AccordionSection>

            {/* In Stock */}
            <div className="sidebar__section">
                <label className="sidebar__toggle">
                    <span>In Stock Only</span>
                    <div className={`sidebar__switch ${filters.inStockOnly ? 'sidebar__switch--on' : ''}`}
                        onClick={() => setInStockOnly(!filters.inStockOnly)}>
                        <div className="sidebar__switch-knob"></div>
                    </div>
                </label>
            </div>
        </aside>
    );
}
