import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFilters } from '../context/FilterContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';

export function useVoiceCommand() {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [feedback, setFeedback] = useState('');
    const [recognition, setRecognition] = useState(null);

    const { addToCart, setCartOpen, items, updateQuantity, removeFromCart, clearCart } = useCart();
    const { setCategory } = useFilters();
    const { logout } = useAuth();
    const navigate = useNavigate();

    const [allProducts, setAllProducts] = useState([]);

    // Preload all products for instant voice matching
    useEffect(() => {
        const fetchAll = async () => {
            const { data } = await supabase.from('products').select('*');
            if (data) setAllProducts(data);
        };
        fetchAll();
    }, []);

    // Initialize speech recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const rec = new SpeechRecognition();
            rec.continuous = true;
            rec.interimResults = false;
            rec.lang = 'en-US';

            rec.onstart = () => setIsListening(true);
            rec.onend = () => setIsListening(false);
            rec.onerror = (event) => {
                console.error('Speech recognition error', event.error);
                setIsListening(false);
                setFeedback(`Error: ${event.error}`);
                setTimeout(() => setFeedback(''), 3000);
            };

            rec.onresult = (event) => {
                const current = event.resultIndex;
                const text = event.results[current][0].transcript;
                setTranscript(text);
                processCommand(text);
            };

            setRecognition(rec);
        } else {
            console.warn('Speech recognition not supported in this browser.');
        }
    }, [addToCart, navigate, setCartOpen]);

    const startListening = () => {
        if (recognition) {
            try {
                recognition.start();
            } catch (err) {
                console.error(err);
            }
        } else {
            setFeedback('Voice not supported');
            setTimeout(() => setFeedback(''), 3000);
        }
    };

    const stopListening = () => {
        if (recognition) recognition.stop();
    };

    const processCommand = async (text) => {
        const lower = text.toLowerCase();

        // Command: Navigation
        if (lower.includes('go to shop') || lower.includes('open shop')) {
            navigate('/shop');
            showFeedback('Navigating to shop...');
            return;
        }

        // Command: Categories
        const setNavCategory = (catName, feedbackMsg) => {
            setCategory(catName);
            navigate('/shop');
            showFeedback(feedbackMsg);
        };

        if (lower.includes('show all') || lower.includes('clear filter') || lower.includes('reset category')) {
            return setNavCategory('All', 'Showing all products...');
        }
        if (lower.includes('groceries')) {
            return setNavCategory('Groceries', 'Showing groceries...');
        }
        if (lower.includes('electronics')) {
            return setNavCategory('Electronics', 'Showing electronics...');
        }
        if (lower.includes('fashion') || lower.includes('clothing')) {
            return setNavCategory('Fashion', 'Showing fashion products...');
        }
        if (lower.includes('home') || lower.includes('kitchen')) {
            return setNavCategory('Home & Kitchen', 'Showing home & kitchen items...');
        }
        if (lower.includes('beauty') || lower.includes('cosmetics')) {
            return setNavCategory('Beauty', 'Showing beauty products...');
        }
        if (lower.includes('sports') || lower.includes('fitness')) {
            return setNavCategory('Sports', 'Showing sports gear...');
        }
        if (lower.includes('books') || lower.includes('library')) {
            return setNavCategory('Books', 'Showing books...');
        }
        if (lower.includes('toys') || lower.includes('kids')) {
            return setNavCategory('Toys', 'Showing toys...');
        }
        if (lower.includes('go home') || lower.includes('go to home')) {
            navigate('/');
            showFeedback('Navigating home...');
            return;
        }
        // Command: Modal Control
        if (lower.includes('profile') || lower.includes('show my account') || lower.includes('open account') || lower.includes('my account')) {
            window.dispatchEvent(new CustomEvent('voicectrl:profile', { detail: 'open' }));
            showFeedback('Opening profile...');
            return;
        }
        if (lower.includes('close modal') || lower.includes('close profile') || lower.includes('close popup')) {
            window.dispatchEvent(new CustomEvent('voicectrl:profile', { detail: 'close' }));
            showFeedback('Closing profile...');
            return;
        }

        // Command: Profile Tab Navigation
        if (lower.includes('show orders') || lower.includes('open orders') || lower.includes('my orders') || lower.includes('track order')) {
            window.dispatchEvent(new CustomEvent('voicectrl:profile', { detail: 'orders' }));
            showFeedback('Opening your orders...');
            return;
        }
        if (lower.includes('show likes') || lower.includes('open wishlist') || lower.includes('my favorites') || lower.includes('go to likes')) {
            window.dispatchEvent(new CustomEvent('voicectrl:profile', { detail: 'likes' }));
            showFeedback('Opening your wishlist...');
            return;
        }
        if (lower.includes('show address') || lower.includes('saved addresses') || lower.includes('open address')) {
            window.dispatchEvent(new CustomEvent('voicectrl:profile', { detail: 'address' }));
            showFeedback('Opening your address book...');
            return;
        }

        // Command: Logout
        if (lower.includes('log out') || lower.includes('sign out') || lower.includes('logout account')) {
            logout();
            window.dispatchEvent(new CustomEvent('voicectrl:profile', { detail: 'close' }));
            showFeedback('Logging you out...');
            return;
        }
        if (lower.includes('go back')) {
            navigate(-1);
            showFeedback('Going back...');
            return;
        }
        if (lower.includes('scroll down')) {
            window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
            showFeedback('Scrolling down...');
            return;
        }
        if (lower.includes('scroll up')) {
            window.scrollBy({ top: -window.innerHeight * 0.8, behavior: 'smooth' });
            showFeedback('Scrolling up...');
            return;
        }
        if (lower.includes('close cart') || lower.includes('hide cart')) {
            setCartOpen(false);
            showFeedback('Closing cart...');
            return;
        }

        // Command: Empty Cart actions
        if (lower.includes('browse products') || lower.includes('start shopping')) {
            setCartOpen(false);
            navigate('/shop');
            showFeedback('Taking you to shop...');
            return;
        }

        // Command: Cart Drawer Control
        if (lower.includes('clear cart') || lower.includes('empty cart')) {
            clearCart();
            showFeedback('Cart cleared!');
            return;
        }
        if (lower.includes('increase item') || lower.includes('add one more')) {
            if (items.length > 0) {
                const target = items[0];
                updateQuantity(target.id, target.quantity + 1);
                showFeedback('Increased quantity!');
            } else {
                window.dispatchEvent(new CustomEvent('voicectrl:product', { detail: 'increase' }));
                showFeedback('Increasing quantity...');
            }
            return;
        }
        if (lower.includes('decrease item') || lower.includes('reduce one') || lower.includes('reduce')) {
            if (items.length > 0) {
                const target = items[0];
                updateQuantity(target.id, target.quantity - 1);
                showFeedback('Decreased quantity!');
            } else {
                window.dispatchEvent(new CustomEvent('voicectrl:product', { detail: 'decrease' }));
                showFeedback('Decreasing quantity...');
            }
            return;
        }
        if (lower.includes('remove item') || lower.includes('delete item')) {
            if (items.length > 0) {
                removeFromCart(items[0].id);
                showFeedback('Removed item from cart.');
            }
            return;
        }
        if (lower.includes('checkout') || lower.includes('proceed to pay') || lower.includes('buy now')) {
            if (items.length > 0) {
                setCartOpen(true);
                window.dispatchEvent(new CustomEvent('voicectrl:cart_checkout'));
                showFeedback('Proceeding to checkout...');
            } else {
                showFeedback('Your cart is empty!');
            }
            return;
        }
        if (lower.includes('open cart') || lower.includes('show cart') || lower.includes('go to cart')) {
            setCartOpen(true);
            showFeedback('Opening cart...');
            return;
        }

        // Command: Product Details Page
        if (lower.includes('add to cart') || lower.includes('add this item')) {
            window.dispatchEvent(new CustomEvent('voicectrl:product', { detail: 'add_to_cart' }));
            showFeedback('Adding to cart...');
            return;
        }
        if (lower.includes('add to wishlist') || lower.includes('like this item') || lower.includes('favorite')) {
            window.dispatchEvent(new CustomEvent('voicectrl:product', { detail: 'like' }));
            showFeedback('Added to wishlist!');
            return;
        }

        // Command: Add specific Product to Cart (Intelligent Fuzzy Match)
        // Clean punctuation from speech
        const cleanText = text.toLowerCase().replace(/[.,?!]/g, '');

        // Check if the user mentioned ANY product by its core name (e.g. "Toor Dal")
        const matchedProduct = allProducts.find(p => {
            // "Toor Dal - 1kg" -> "toor dal"
            let coreName = p.name.toLowerCase().split(' -')[0].trim();
            // Optional: remove grams/kg if present without dash
            coreName = coreName.replace(/\d+(kg|g|l|ml)$/i, '').trim();
            return cleanText.includes(coreName);
        });

        if (matchedProduct) {
            showFeedback(`Found it! Adding ${matchedProduct.name}...`);
            addToCart(matchedProduct);
            setCartOpen(true);
            showFeedback(`Added ${matchedProduct.name} to cart!`);
            return;
        }

        // Fallback for strict add command if local cache didn't catch it
        if (lower.includes('add ') || lower.includes('buy ')) {
            let query = '';
            let match = cleanText.match(/add\s+(.*?)(?:\s+to cart|\s+in cart|$)/i);
            if (match && match[1]) query = match[1].trim();

            if (!query) {
                match = cleanText.match(/buy\s+(.*?)$/i);
                if (match && match[1]) query = match[1].trim();
            }

            if (query) {
                showFeedback(`Looking for ${query}...`);
                const { data } = await supabase
                    .from('products')
                    .select('*')
                    .ilike('name', `%${query}%`)
                    .limit(1)
                    .maybeSingle();

                if (data) {
                    addToCart(data);
                    setCartOpen(true);
                    showFeedback(`Added ${data.name} to cart!`);
                } else {
                    showFeedback(`Could not find "${query}"`);
                }
                return;
            }
        }

        // Command: Checkout
        if (lower.includes('checkout') || lower.includes('view cart')) {
            setCartOpen(true);
            showFeedback('Opening cart...');
            return;
        }

        showFeedback(`Didn't catch that intent. You said: ${text}`);
    };

    const showFeedback = (msg) => {
        setFeedback(msg);
        setTimeout(() => setFeedback(''), 4000);
    };

    return {
        isListening,
        transcript,
        feedback,
        startListening,
        stopListening
    };
}
