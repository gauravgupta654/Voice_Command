import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useFilters } from '../context/FilterContext';

export function useProducts({ limit, sort, id } = {}) {
    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState(null); // for single product fetch
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { filters } = useFilters();

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError(null);

        // Fetch single product
        if (id) {
            const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
            if (error) setError(error.message);
            else if (data) {
                // map snake_case back to camelCase for frontend
                setProduct({
                    ...data,
                    originalPrice: data.original_price,
                    inStock: data.in_stock,
                });
            }
            setLoading(false);
            return;
        }

        // Fetch all products with filters
        let query = supabase.from('products').select('*');
        let brandQuery = supabase.from('products').select('brand');

        if (filters) {
            if (filters.search) {
                query = query.ilike('name', `%${filters.search}%`);
            }
            if (filters.category) {
                query = query.eq('category', filters.category);
            }
            if (filters.priceRange) {
                query = query.gte('price', filters.priceRange[0]).lte('price', filters.priceRange[1]);
            }
            if (filters.minRating > 0) {
                query = query.gte('rating', filters.minRating);
            }
            if (filters.brands && filters.brands.length > 0) {
                query = query.in('brand', filters.brands);
            }
            if (filters.inStockOnly) {
                query = query.eq('in_stock', true);
            }

            // Sort
            if (filters.sort === 'price_asc') query = query.order('price', { ascending: true });
            else if (filters.sort === 'price_desc') query = query.order('price', { ascending: false });
            else if (filters.sort === 'rating_desc') query = query.order('rating', { ascending: false });
            else query = query.order('id', { ascending: true });
        } else if (sort === 'deals') {
            // custom sort for Home deals
            query = query.not('original_price', 'is', null).order('original_price', { ascending: false });
        } else if (sort === 'trending') {
            query = query.gte('rating', 4.5);
        }

        if (limit) query = query.limit(limit);

        const [productsRes, brandsRes] = await Promise.all([query, brandQuery]);

        if (productsRes.error) setError(productsRes.error.message);
        else {
            setProducts(productsRes.data.map(p => ({
                ...p,
                originalPrice: p.original_price,
                inStock: p.in_stock,
            })));
        }

        if (!brandsRes.error && brandsRes.data) {
            const uniqueBrands = [...new Set(brandsRes.data.map(b => b.brand).filter(Boolean))].sort();
            setBrands(uniqueBrands);
        }

        setLoading(false);
    }, [id, filters, limit, sort]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return { products, product, brands, loading, error, refetch: fetchProducts };
}
