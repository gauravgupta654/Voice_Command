import { createContext, useContext, useReducer, useCallback } from 'react';

const FilterContext = createContext();

const initialState = {
    search: '',
    category: '',
    priceRange: [0, 50000],
    minRating: 0,
    brands: [],
    inStockOnly: false,
    sortBy: 'featured',
};

const filterReducer = (state, action) => {
    switch (action.type) {
        case 'SET_SEARCH':
            return { ...state, search: action.payload };
        case 'SET_CATEGORY':
            return { ...state, category: action.payload };
        case 'SET_PRICE_RANGE':
            return { ...state, priceRange: action.payload };
        case 'SET_MIN_RATING':
            return { ...state, minRating: action.payload };
        case 'TOGGLE_BRAND': {
            const brands = state.brands.includes(action.payload)
                ? state.brands.filter(b => b !== action.payload)
                : [...state.brands, action.payload];
            return { ...state, brands };
        }
        case 'SET_IN_STOCK_ONLY':
            return { ...state, inStockOnly: action.payload };
        case 'SET_SORT_BY':
            return { ...state, sortBy: action.payload };
        case 'CLEAR_FILTERS':
            return { ...initialState };
        default:
            return state;
    }
};

export function FilterProvider({ children }) {
    const [filters, dispatch] = useReducer(filterReducer, initialState);

    const setSearch = useCallback((val) => dispatch({ type: 'SET_SEARCH', payload: val }), []);
    const setCategory = useCallback((val) => dispatch({ type: 'SET_CATEGORY', payload: val }), []);
    const setPriceRange = useCallback((val) => dispatch({ type: 'SET_PRICE_RANGE', payload: val }), []);
    const setMinRating = useCallback((val) => dispatch({ type: 'SET_MIN_RATING', payload: val }), []);
    const toggleBrand = useCallback((val) => dispatch({ type: 'TOGGLE_BRAND', payload: val }), []);
    const setInStockOnly = useCallback((val) => dispatch({ type: 'SET_IN_STOCK_ONLY', payload: val }), []);
    const setSortBy = useCallback((val) => dispatch({ type: 'SET_SORT_BY', payload: val }), []);
    const clearFilters = useCallback(() => dispatch({ type: 'CLEAR_FILTERS' }), []);

    return (
        <FilterContext.Provider value={{
            filters,
            setSearch,
            setCategory,
            setPriceRange,
            setMinRating,
            toggleBrand,
            setInStockOnly,
            setSortBy,
            clearFilters,
        }}>
            {children}
        </FilterContext.Provider>
    );
}

export function useFilters() {
    const context = useContext(FilterContext);
    if (!context) throw new Error('useFilters must be used within FilterProvider');
    return context;
}
