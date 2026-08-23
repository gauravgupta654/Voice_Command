import { useNavigate } from 'react-router-dom';
import { useFilters } from '../context/FilterContext';
import categories from '../data/categories';
import './CategoryBar.css';

export default function CategoryBar() {
    const { filters, setCategory } = useFilters();
    const navigate = useNavigate();

    const handleClick = (catName) => {
        setCategory(filters.category === catName ? '' : catName);
        navigate('/shop');
    };

    return (
        <section className="category-bar">
            <div className="category-bar__inner container">
                <div className="category-bar__scroll">
                    <button
                        className={`category-pill ${filters.category === '' ? 'category-pill--active' : ''}`}
                        onClick={() => { setCategory(''); navigate('/shop'); }}
                    >
                        <span className="category-pill__icon">🔥</span>
                        <span>All</span>
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            className={`category-pill ${filters.category === cat.name ? 'category-pill--active' : ''}`}
                            onClick={() => handleClick(cat.name)}
                        >
                            <cat.icon className="category-pill__icon" style={{ color: cat.color }} />
                            <span>{cat.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
