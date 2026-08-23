import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [likes, setLikes] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch user profile from Supabase
    const fetchProfile = async (userId) => {
        const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
        if (data) setProfile(data);
    };

    // Fetch user likes
    const fetchLikes = async (userId) => {
        const { data } = await supabase
            .from('likes')
            .select('product_id, products(*)')
            .eq('user_id', userId);
        if (data) {
            setLikes(data.map(l => ({
                id: l.products.id,
                name: l.products.name,
                price: l.products.price,
                image: l.products.image,
                brand: l.products.brand,
                category: l.products.category,
                rating: l.products.rating,
                reviews: l.products.reviews,
                originalPrice: l.products.original_price,
                inStock: l.products.in_stock,
                tags: l.products.tags,
            })));
        }
    };

    // Fetch user orders
    const fetchOrders = async (userId) => {
        const { data } = await supabase
            .from('orders')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });
        if (data) setOrders(data);
    };

    // Listen for auth state changes
    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                setUser(session.user);
                fetchProfile(session.user.id);
                fetchLikes(session.user.id);
                fetchOrders(session.user.id);
            }
            setLoading(false);
        });

        // Listen for changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                setUser(session.user);
                fetchProfile(session.user.id);
                fetchLikes(session.user.id);
                fetchOrders(session.user.id);
            } else {
                setUser(null);
                setProfile(null);
                setLikes([]);
                setOrders([]);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const loginWithGoogle = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin,
            }
        });
        if (error) console.error('Login error:', error.message);
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        setProfile(null);
        setLikes([]);
        setOrders([]);
    };

    const updateAddress = async (address) => {
        if (!user) return;
        const { error } = await supabase
            .from('profiles')
            .update({
                address_line: address.street,
                city: address.city,
                state: address.state || '',
                pincode: address.zip,
                updated_at: new Date().toISOString(),
            })
            .eq('id', user.id);
        if (!error) {
            setProfile(prev => ({ ...prev, ...address }));
        }
    };

    const toggleLike = async (product) => {
        if (!user) return;
        const exists = likes.find(p => p.id === product.id);
        if (exists) {
            await supabase.from('likes').delete().eq('user_id', user.id).eq('product_id', product.id);
            setLikes(prev => prev.filter(p => p.id !== product.id));
        } else {
            await supabase.from('likes').insert({ user_id: user.id, product_id: product.id });
            setLikes(prev => [...prev, product]);
        }
    };

    const createOrder = async (items, total) => {
        if (!user) return;
        const { data, error } = await supabase
            .from('orders')
            .insert({
                user_id: user.id,
                items: items,
                total: total,
                status: 'Processing',
            })
            .select()
            .single();
        if (!error && data) {
            setOrders(prev => [data, ...prev]);
            return data;
        }
        return null;
    };

    // Build a user-friendly object for components
    const displayUser = user ? {
        id: user.id,
        name: profile?.full_name || user.user_metadata?.full_name || 'User',
        email: user.email,
        avatar: profile?.avatar_url || user.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.email)}&background=00d4aa&color=fff`,
        address: profile ? {
            street: profile.address_line || '',
            city: profile.city || '',
            state: profile.state || '',
            zip: profile.pincode || '',
        } : null,
        orders: orders.map(o => ({
            id: `ORD-${o.id}`,
            date: new Date(o.created_at).toLocaleDateString('en-IN'),
            total: o.total,
            status: o.status,
        })),
    } : null;

    return (
        <AuthContext.Provider value={{
            user: displayUser,
            loading,
            loginWithGoogle,
            logout,
            updateAddress,
            likes,
            toggleLike,
            createOrder,
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
