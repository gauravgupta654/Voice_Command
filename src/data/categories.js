import { FaCarrot, FaLaptop, FaTshirt, FaHome, FaSprayCan, FaFootballBall, FaBook, FaPuzzlePiece } from 'react-icons/fa';

const categories = [
    {
        id: 'groceries',
        name: 'Groceries',
        icon: FaCarrot,
        color: '#10b981',
        gradient: 'linear-gradient(135deg, #10b981, #059669)',
        description: 'Fresh organic produce & pantry essentials',
        productCount: 45,
    },
    {
        id: 'electronics',
        name: 'Electronics',
        icon: FaLaptop,
        color: '#6366f1',
        gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)',
        description: 'Premium gadgets & tech accessories',
        productCount: 5,
    },
    {
        id: 'fashion',
        name: 'Fashion',
        icon: FaTshirt,
        color: '#ec4899',
        gradient: 'linear-gradient(135deg, #ec4899, #db2777)',
        description: 'Trendy apparel & style essentials',
        productCount: 5,
    },
    {
        id: 'beauty',
        name: 'Beauty',
        icon: FaSprayCan,
        color: '#f472b6',
        gradient: 'linear-gradient(135deg, #f472b6, #ec4899)',
        description: 'Skincare, haircare & beauty tools',
        productCount: 5,
    },
    {
        id: 'sports',
        name: 'Sports',
        icon: FaFootballBall,
        color: '#14b8a6',
        gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)',
        description: 'Fitness gear & outdoor equipment',
        productCount: 5,
    },
    {
        id: 'books',
        name: 'Books',
        icon: FaBook,
        color: '#8b5cf6',
        gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
        description: 'Bestsellers across every genre',
        productCount: 5,
    },
    {
        id: 'toys',
        name: 'Toys',
        icon: FaPuzzlePiece,
        color: '#f97316',
        gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
        description: 'Fun & educational toys for all ages',
        productCount: 5,
    },
];

export default categories;
