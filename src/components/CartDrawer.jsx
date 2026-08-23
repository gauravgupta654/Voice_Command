import { useCallback, useEffect } from 'react';
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './CartDrawer.css';

export default function CartDrawer() {
    const { items, isOpen, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart, setCartOpen } = useCart();
    const { user, createOrder } = useAuth();

    const handleCheckout = useCallback(async () => {
        if (!user) {
            setTimeout(() => alert('Please login to checkout!'), 100);
            return;
        }
        const order = await createOrder(items, totalPrice);
        if (order) {
            clearCart();
            setCartOpen(false);
            setTimeout(() => alert(`Order placed successfully! Order ID: ORD-${order.id}`), 100);
        }
    }, [user, items, totalPrice, createOrder, clearCart, setCartOpen]);

    useEffect(() => {
        window.addEventListener('voicectrl:cart_checkout', handleCheckout);
        return () => window.removeEventListener('voicectrl:cart_checkout', handleCheckout);
    }, [handleCheckout]);

    return (
        <>
            {/* Backdrop */}
            <div
                className={`cart-backdrop ${isOpen ? 'cart-backdrop--visible' : ''}`}
                onClick={() => setCartOpen(false)}
            />

            {/* Drawer */}
            <div className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`}>
                {/* Header */}
                <div className="cart-drawer__header">
                    <h3>
                        <FiShoppingBag /> Cart
                        {totalItems > 0 && <span className="cart-drawer__badge">{totalItems}</span>}
                    </h3>
                    <button className="cart-drawer__close" onClick={() => setCartOpen(false)}>
                        <FiX />
                    </button>
                </div>

                {/* Items */}
                {items.length === 0 ? (
                    <div className="cart-drawer__empty">
                        <span className="cart-drawer__empty-icon">🛒</span>
                        <h4>Your cart is empty</h4>
                        <p>Add some products to get started!</p>
                        <Link to="/shop" className="btn btn-primary" onClick={() => setCartOpen(false)}>
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="cart-drawer__items">
                            {items.map(item => (
                                <div key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.name} className="cart-item__image" />
                                    <div className="cart-item__info">
                                        <h4 className="cart-item__name">{item.name}</h4>
                                        <span className="cart-item__price">₹{item.price.toFixed(2)}</span>
                                        <div className="cart-item__controls">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                                <FiMinus />
                                            </button>
                                            <span className="cart-item__qty">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                <FiPlus />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="cart-item__right">
                                        <span className="cart-item__subtotal">
                                            ₹{(item.price * item.quantity).toFixed(2)}
                                        </span>
                                        <button className="cart-item__remove" onClick={() => removeFromCart(item.id)}>
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="cart-drawer__footer">
                            <button className="cart-drawer__clear" onClick={clearCart}>
                                Clear All
                            </button>
                            <div className="cart-drawer__total">
                                <span>Total</span>
                                <span className="cart-drawer__total-value">₹{totalPrice.toFixed(2)}</span>
                            </div>
                            <button className="btn btn-primary cart-drawer__checkout" onClick={handleCheckout}>
                                Checkout — ₹{totalPrice.toFixed(2)}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
