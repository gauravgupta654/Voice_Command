const fs = require('fs');

const FILE_PATH = 'src/data/products.js';
let content = fs.readFileSync(FILE_PATH, 'utf-8');

const startIndex = content.indexOf('[');
const endIndex = content.lastIndexOf('];') + 1;
const arrayString = content.substring(startIndex, endIndex);
const products = eval(arrayString);

const lastId = Math.max(...products.map(p => p.id));

const newGroceries = [
    { name: "Toor Dal", brand: "Tata Sampann", price: 169, originalPrice: 199, tags: ["essential", "bestseller"], image: "toor-dal,lentils" },
    { name: "Basmati Rice - 5kg", brand: "India Gate", price: 449, originalPrice: 549, tags: ["essential", "bestseller"], image: "basmati-rice,rice" },
    { name: "Whole Wheat Atta - 10kg", brand: "Aashirvaad", price: 399, originalPrice: 459, tags: ["essential", "top-rated"], image: "wheat-flour,atta" },
    { name: "Mustard Oil - 1L", brand: "Fortune", price: 189, originalPrice: null, tags: ["essential"], image: "mustard-oil,cooking-oil" },
    { name: "Refined Sunflower Oil - 5L", brand: "Fortune", price: 699, originalPrice: 799, tags: ["essential", "bestseller"], image: "sunflower-oil,cooking-oil" },
    { name: "Sugar - 5kg", brand: "Uttam", price: 249, originalPrice: null, tags: ["essential"], image: "sugar,white-sugar" },
    { name: "Salt - Iodized - 1kg", brand: "Tata", price: 28, originalPrice: null, tags: ["essential"], image: "salt,table-salt" },
    { name: "Full Cream Milk - 1L", brand: "Amul", price: 68, originalPrice: null, tags: ["essential", "organic"], image: "milk,dairy" },
    { name: "Paneer - Fresh 200g", brand: "Amul", price: 99, originalPrice: 120, tags: ["essential", "trending"], image: "paneer,cottage-cheese" },
    { name: "Curd - 400g", brand: "Mother Dairy", price: 45, originalPrice: null, tags: ["essential"], image: "curd,yogurt" },
    { name: "Butter - 500g", brand: "Amul", price: 275, originalPrice: 299, tags: ["bestseller", "essential"], image: "butter,dairy" },
    { name: "Ghee - Pure Desi 1L", brand: "Patanjali", price: 599, originalPrice: 699, tags: ["premium", "organic"], image: "ghee,clarified-butter" },
    { name: "Tea - CTC Premium 500g", brand: "Tata Gold", price: 299, originalPrice: 350, tags: ["bestseller", "essential"], image: "tea,chai" },
    { name: "Turmeric Powder - 200g", brand: "MDH", price: 79, originalPrice: null, tags: ["essential", "organic"], image: "turmeric,spice" },
    { name: "Red Chilli Powder - 200g", brand: "MDH", price: 89, originalPrice: null, tags: ["essential"], image: "red-chilli,spice" },
    { name: "Cumin Seeds - 100g", brand: "Everest", price: 99, originalPrice: null, tags: ["essential"], image: "cumin,spice" },
    { name: "Garam Masala - 100g", brand: "Everest", price: 85, originalPrice: null, tags: ["essential", "trending"], image: "garam-masala,spice" },
    { name: "Coriander Powder - 200g", brand: "MDH", price: 65, originalPrice: null, tags: ["essential"], image: "coriander,spice" },
    { name: "Maggi Noodles - Pack of 12", brand: "Nestle", price: 168, originalPrice: 192, tags: ["bestseller", "trending"], image: "maggi,instant-noodles" },
    { name: "Biscuits - Parle-G 800g", brand: "Parle", price: 95, originalPrice: null, tags: ["bestseller", "essential"], image: "biscuit,parle-g" },
    { name: "Tomato Ketchup - 1kg", brand: "Kissan", price: 189, originalPrice: 215, tags: ["bestseller"], image: "tomato-ketchup,sauce" },
    { name: "Poha - Flattened Rice 500g", brand: "24 Mantra", price: 59, originalPrice: null, tags: ["essential", "organic"], image: "poha,flattened-rice" },
    { name: "Moong Dal - 1kg", brand: "Tata Sampann", price: 179, originalPrice: 210, tags: ["essential"], image: "moong-dal,lentils" },
    { name: "Chana Dal - 1kg", brand: "Tata Sampann", price: 149, originalPrice: null, tags: ["essential"], image: "chana-dal,lentils" },
    { name: "Besan - Gram Flour 1kg", brand: "Rajdhani", price: 119, originalPrice: null, tags: ["essential"], image: "besan,gram-flour" },
    { name: "Coconut Oil - 1L", brand: "Parachute", price: 249, originalPrice: 279, tags: ["essential", "organic"], image: "coconut-oil,oil" },
    { name: "Soya Sauce - 200ml", brand: "Ching's", price: 55, originalPrice: null, tags: ["trending"], image: "soya-sauce,condiment" },
    { name: "Pickle - Mango 500g", brand: "Mother's Recipe", price: 135, originalPrice: null, tags: ["trending", "bestseller"], image: "mango-pickle,achaar" },
    { name: "Detergent Powder - 4kg", brand: "Surf Excel", price: 499, originalPrice: 599, tags: ["essential", "bestseller"], image: "detergent,washing-powder" },
    { name: "Dish Wash Gel - 750ml", brand: "Vim", price: 129, originalPrice: 149, tags: ["essential"], image: "dishwash,cleaning" },
    { name: "Onions - 2kg", brand: "FreshKart", price: 60, originalPrice: null, tags: ["essential", "organic"], image: "onion,vegetable" },
    { name: "Potatoes - 2kg", brand: "FreshKart", price: 50, originalPrice: null, tags: ["essential", "organic"], image: "potato,vegetable" },
    { name: "Tomatoes - 1kg", brand: "FreshKart", price: 40, originalPrice: null, tags: ["essential", "organic"], image: "tomato,vegetable" },
    { name: "Bananas - 1 Dozen", brand: "FreshKart", price: 55, originalPrice: null, tags: ["essential", "organic"], image: "banana,fruit" },
    { name: "Apples - 1kg", brand: "Shimla Fresh", price: 199, originalPrice: 249, tags: ["premium", "organic"], image: "apple,fruit" },
    { name: "Eggs - Pack of 12", brand: "FreshKart", price: 85, originalPrice: null, tags: ["essential"], image: "eggs,poultry" },
    { name: "Bread - Whole Wheat 400g", brand: "Britannia", price: 45, originalPrice: null, tags: ["essential"], image: "bread,wheat-bread" },
    { name: "Maida - Refined Flour 1kg", brand: "Pillsbury", price: 55, originalPrice: null, tags: ["essential"], image: "maida,flour" },
    { name: "Sooji - Semolina 500g", brand: "24 Mantra", price: 49, originalPrice: null, tags: ["essential"], image: "semolina,sooji" },
    { name: "Jaggery - Gur 1kg", brand: "Organic India", price: 129, originalPrice: 159, tags: ["organic", "essential"], image: "jaggery,gur" },
];

const fullProducts = newGroceries.map((g, i) => ({
    id: lastId + i + 1,
    name: g.name,
    category: "Groceries",
    price: g.price,
    originalPrice: g.originalPrice,
    image: `https://loremflickr.com/400/400/${g.image}?lock=${lastId + i + 1}`,
    rating: +(3.5 + Math.random() * 1.5).toFixed(1),
    reviews: Math.floor(100 + Math.random() * 1400),
    brand: g.brand,
    inStock: Math.random() > 0.1, // 90% in stock
    tags: g.tags,
}));

const allProducts = [...products, ...fullProducts];
const newArrayString = JSON.stringify(allProducts, null, 2);
const newContent = content.substring(0, startIndex) + newArrayString + content.substring(endIndex);
fs.writeFileSync(FILE_PATH, newContent, 'utf-8');

console.log(`Added ${fullProducts.length} new Indian grocery products! Total products: ${allProducts.length}`);
fullProducts.forEach(p => {
    console.log(`  #${p.id} ${p.name} - ₹${p.price} (${p.brand})`);
});
