import { useState, useEffect } from 'react';
import { FiX, FiMapPin, FiBox, FiHeart, FiEdit2, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import ProductCard from './ProductCard';
import './UserProfileModal.css';

export default function UserProfileModal({ isOpen, onClose }) {
    const { user, logout, updateAddress, likes } = useAuth();
    const [activeTab, setActiveTab] = useState('orders');
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ street: '', city: '', zip: '' });

    useEffect(() => {
        if (user?.address) {
            setFormData(user.address);
        }
    }, [user]);

    // Handle voice commands for profile tabs and closing
    useEffect(() => {
        const handleVoice = (e) => {
            const action = e.detail;
            if (action === 'orders') setActiveTab('orders');
            if (action === 'likes') setActiveTab('likes');
            if (action === 'address') setActiveTab('address');
            if (action === 'close' && typeof onClose === 'function') onClose();
        };
        window.addEventListener('voicectrl:profile', handleVoice);
        return () => window.removeEventListener('voicectrl:profile', handleVoice);
    }, [onClose]);

    if (!isOpen || !user) return null;

    const handleSaveAddress = (e) => {
        e.preventDefault();
        updateAddress(formData);
        setIsEditing(false);
    };

    const handleLogout = () => {
        logout();
        onClose();
    };

    return (
        <>
            <div className="profile-backdrop" onClick={onClose} />
            <div className="profile-modal">
                <div className="profile-modal__header">
                    <div className="profile-modal__user">
                        <img src={user.avatar} alt={user.name} />
                        <div>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                        </div>
                    </div>
                    <button className="profile-modal__close" onClick={onClose}><FiX /></button>
                </div>

                <div className="profile-modal__tabs">
                    <button className={`profile-tab ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                        <FiBox /> Orders
                    </button>
                    <button className={`profile-tab ${activeTab === 'likes' ? 'active' : ''}`} onClick={() => setActiveTab('likes')}>
                        <FiHeart /> Likes
                    </button>
                    <button className={`profile-tab ${activeTab === 'address' ? 'active' : ''}`} onClick={() => setActiveTab('address')}>
                        <FiMapPin /> Address
                    </button>
                </div>

                <div className="profile-modal__content">
                    {activeTab === 'orders' && (
                        <div className="profile-section animate-fadeIn">
                            <h4>Recent Orders</h4>
                            {user.orders?.length > 0 ? (
                                <div className="profile-orders">
                                    {user.orders.map(order => (
                                        <div key={order.id} className="profile-order-card">
                                            <div className="order-header">
                                                <span className="order-id">{order.id}</span>
                                                <span className={`order-status status-${order.status.toLowerCase()}`}>{order.status}</span>
                                            </div>
                                            <div className="order-details">
                                                <span>Date: {order.date}</span>
                                                <span className="order-total">Total: ₹{order.total.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="no-data">No orders found.</p>
                            )}
                        </div>
                    )}

                    {activeTab === 'likes' && (
                        <div className="profile-section animate-fadeIn">
                            <h4>Liked Items</h4>
                            {likes?.length > 0 ? (
                                <div className="profile-likes-grid">
                                    {likes.map(product => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <p className="no-data">No liked items yet. Start browsing and click the heart icon on products you love!</p>
                            )}
                        </div>
                    )}

                    {activeTab === 'address' && (
                        <div className="profile-section animate-fadeIn">
                            <div className="section-header-row">
                                <h4>Shipping Address</h4>
                                {!isEditing && (
                                    <button onClick={() => setIsEditing(true)} className="btn-edit-address"><FiEdit2 /> Edit</button>
                                )}
                            </div>

                            {isEditing ? (
                                <form onSubmit={handleSaveAddress} className="address-form animate-fadeIn">
                                    <div className="form-group">
                                        <label>Street Address</label>
                                        <input
                                            type="text"
                                            value={formData.street}
                                            onChange={e => setFormData({ ...formData, street: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>City</label>
                                            <input
                                                type="text"
                                                value={formData.city}
                                                onChange={e => setFormData({ ...formData, city: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>ZIP Code</label>
                                            <input
                                                type="text"
                                                value={formData.zip}
                                                onChange={e => setFormData({ ...formData, zip: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="form-actions">
                                        <button type="button" className="btn btn-ghost" onClick={() => {
                                            setFormData(user.address || { street: '', city: '', zip: '' });
                                            setIsEditing(false);
                                        }}>Cancel</button>
                                        <button type="submit" className="btn btn-primary">Save Address</button>
                                    </div>
                                </form>
                            ) : (
                                <div className="address-display animate-fadeIn">
                                    <p><strong>Street:</strong> {user.address?.street || 'Not provided'}</p>
                                    <p><strong>City:</strong> {user.address?.city || 'Not provided'}</p>
                                    <p><strong>ZIP:</strong> {user.address?.zip || 'Not provided'}</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="profile-modal__footer">
                    <button className="btn btn-secondary btn-logout" onClick={handleLogout}>
                        <FiLogOut /> Logout
                    </button>
                </div>
            </div>
        </>
    );
}
