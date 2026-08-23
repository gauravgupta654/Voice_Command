import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiSearch, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { FaGoogle } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useFilters } from '../context/FilterContext';
import { useAuth } from '../context/AuthContext';
import categories from '../data/categories';
import UserProfileModal from './UserProfileModal';
import VoiceAssistant from './VoiceAssistant';
import './Navbar.css';

export default function Navbar() {
    const { totalItems, toggleCart } = useCart();
    const { setSearch, setCategory, filters } = useFilters();
    const { user, loginWithGoogle } = useAuth();

    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);
    const [categoryDropdown, setCategoryDropdown] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();
    const searchRef = useRef(null);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const onClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setCategoryDropdown(false);
            }
        };
        document.addEventListener('mousedown', onClick);
        return () => document.removeEventListener('mousedown', onClick);
    }, []);

    // Listen to voice commands to open the profile modal
    useEffect(() => {
        const handleVoice = (e) => {
            const action = e.detail;
            if (['open', 'orders', 'likes', 'address'].includes(action)) {
                setProfileOpen(true);
            }
        };
        window.addEventListener('voicectrl:profile', handleVoice);
        return () => window.removeEventListener('voicectrl:profile', handleVoice);
    }, []);

    const handleSearch = (e) => {
        setSearch(e.target.value);
        if (location.pathname !== '/shop') navigate('/shop');
    };

    const handleCategorySelect = (cat) => {
        setCategory(cat);
        setCategoryDropdown(false);
        navigate('/shop');
    };

    return (
        <>
            <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
                <div className="navbar__inner container">

                    {/* User Auth: Positioned Top Left */}
                    <div className="navbar__auth-left">
                        {user ? (
                            <button onClick={() => setProfileOpen(true)} className="navbar__avatar-btn" title="View Profile">
                                <img src={user.avatar} alt={user.name} />
                            </button>
                        ) : (
                            <button onClick={loginWithGoogle} className="btn btn-primary navbar__login-btn" title="Login with Google">
                                <FaGoogle /> <span className="navbar__login-text">Login</span>
                            </button>
                        )}
                    </div>

                    {/* Logo */}
                    <Link to="/" className="navbar__logo">
                        <span className="navbar__logo-icon">🛍️</span>
                        <span className="navbar__logo-text">
                            Shop<span className="navbar__logo-accent">Vibe</span>
                        </span>
                    </Link>

                    {/* Search Bar */}
                    <div className={`navbar__search ${searchFocused ? 'navbar__search--focused' : ''}`}>
                        <FiSearch className="navbar__search-icon" />
                        <input
                            ref={searchRef}
                            type="text"
                            placeholder="Search products..."
                            value={filters.search}
                            onChange={handleSearch}
                            onFocus={() => setSearchFocused(true)}
                            onBlur={() => setSearchFocused(false)}
                        />
                    </div>

                    {/* Nav Links */}
                    <div className={`navbar__links ${mobileMenuOpen ? 'navbar__links--open' : ''}`}>
                        <Link to="/" className={`navbar__link ${location.pathname === '/' ? 'navbar__link--active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Home</Link>
                        <Link to="/shop" className={`navbar__link ${location.pathname === '/shop' ? 'navbar__link--active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Shop</Link>
                        <div className="navbar__dropdown" ref={dropdownRef}>
                            <button className="navbar__link navbar__dropdown-trigger" onClick={() => setCategoryDropdown(!categoryDropdown)}>
                                Categories <FiChevronDown className={categoryDropdown ? 'rotated' : ''} />
                            </button>
                            {categoryDropdown && (
                                <div className="navbar__dropdown-menu animate-fadeIn">
                                    {categories.map(cat => (
                                        <button key={cat.id} className="navbar__dropdown-item" onClick={() => handleCategorySelect(cat.name)}>
                                            <cat.icon style={{ color: cat.color }} />
                                            <span>{cat.name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right actions */}
                    <div className="navbar__actions">
                        <VoiceAssistant />
                        <button className="navbar__cart-btn" onClick={toggleCart} aria-label="Open cart">
                            <FiShoppingCart />
                            {totalItems > 0 && <span className="navbar__cart-badge">{totalItems}</span>}
                        </button>
                        <button className="navbar__mobile-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
                            {mobileMenuOpen ? <FiX /> : <FiMenu />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* User Profile Modal */}
            <UserProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
        </>
    );
}
