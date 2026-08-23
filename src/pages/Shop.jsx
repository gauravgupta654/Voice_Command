import { useState } from 'react';
import { FiFilter, FiX } from 'react-icons/fi';
import { useFilters } from '../context/FilterContext';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import CategoryBar from '../components/CategoryBar';
import './Shop.css';

export default function Shop() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { filters, setSortBy } = useFilters();

    return (
        <div className="shop">
            <CategoryBar />

            <div className="shop__layout container">
                {/* Mobile filter toggle */}
                <button className="shop__filter-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
                    {sidebarOpen ? <FiX /> : <FiFilter />}
                    {sidebarOpen ? 'Close Filters' : 'Filters'}
                </button>

                {/* Sort dropdown (wired to context) */}
                <div className="shop__top-bar">
                    <div className="shop__search-info">
                        {filters.search && (
                            <span className="shop__search-term">
                                Results for "<strong>{filters.search}</strong>"
                            </span>
                        )}
                        {filters.category && (
                            <span className="shop__active-category">{filters.category}</span>
                        )}
                    </div>
                </div>

                <div className="shop__content">
                    <div className={`shop__sidebar ${sidebarOpen ? 'shop__sidebar--open' : ''}`}>
                        <Sidebar />
                    </div>
                    <ProductGrid />
                </div>
            </div>
        </div>
    );
}
