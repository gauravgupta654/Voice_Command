const fs = require('fs');

const FILE_PATH = 'src/data/products.js';
let content = fs.readFileSync(FILE_PATH, 'utf-8');

// Extract array, eval it
const startIndex = content.indexOf('[');
const endIndex = content.lastIndexOf('];') + 1;
const arrayString = content.substring(startIndex, endIndex);
const products = eval(arrayString);

// Build keyword mappings from product name → search terms
function getKeywords(product) {
    const name = product.name
        .replace(/ - (Premium|Essential|Deluxe|Classic|Ultra|Original|Signature|Pro|Everyday)/gi, '')
        .trim();

    // Category-specific keyword maps for common products
    const keywordMap = {
        // Groceries
        'Dark Chocolate': 'chocolate,candy',
        'Toaster Oven': 'toaster,oven',
        'Coffee Beans': 'coffee,beans',
        'Chicken Breast': 'chicken,meat',
        'Mixed Nuts': 'nuts,almonds',
        'Blueberries': 'blueberry,fruit',
        'Avocados': 'avocado,fruit',
        'Sea Salt': 'salt,seasoning',
        'Green Tea': 'green-tea,tea',
        'Quinoa': 'quinoa,grain',
        'Maple Syrup': 'maple-syrup,pancake',
        'Whole Wheat Cereal': 'cereal,breakfast',
        'Honey': 'honey,jar',
        'Granola': 'granola,cereal',
        'Protein Bar': 'protein-bar,snack',
        'Cold Pressed Orange Juice': 'orange-juice,juice',
        'Olive Oil': 'olive-oil,cooking',
        'Peanut Butter': 'peanut-butter,spread',
        'Almond Milk': 'almond-milk,dairy',
        'Greek Yogurt': 'yogurt,dairy',
        'Pasta': 'pasta,spaghetti',
        'Rice': 'rice,grain',
        'Oatmeal': 'oatmeal,breakfast',
        // Fashion
        'Polo Shirt': 'polo-shirt,fashion',
        'Trench Coat': 'trench-coat,fashion',
        'Running Sneakers': 'sneakers,shoes',
        'Canvas Shoes': 'canvas-shoes,footwear',
        'Formal Suit': 'suit,formal',
        'Cargo Pants': 'cargo-pants,trousers',
        'Winter Beanie': 'beanie,winter-hat',
        'Leather Belt': 'leather-belt,accessory',
        'Ankle Socks': 'socks,fashion',
        'Tracksuit': 'tracksuit,sportswear',
        'Backpack': 'backpack,bag',
        'Knit Sweater': 'sweater,knitwear',
        'Pleated Skirt': 'skirt,fashion',
        'Denim Jacket': 'denim-jacket,fashion',
        'Sunglasses': 'sunglasses,eyewear',
        'Silk Scarf': 'silk-scarf,accessory',
        'Hoodie': 'hoodie,sweatshirt',
        'Leather Jacket': 'leather-jacket,fashion',
        // Electronics
        'Wireless Earbuds': 'earbuds,headphones',
        'Smart Watch': 'smartwatch,wearable',
        'Bluetooth Speaker': 'bluetooth-speaker,audio',
        'Laptop Stand': 'laptop-stand,desk',
        'Mechanical Keyboard': 'mechanical-keyboard,typing',
        'USB Hub': 'usb-hub,tech',
        'Webcam': 'webcam,camera',
        'Power Bank': 'power-bank,charger',
        'Tablet': 'tablet,ipad',
        'Monitor': 'monitor,screen',
        // Beauty
        'Hydrating Face Wash': 'face-wash,skincare',
        'Face Mask': 'face-mask,beauty',
        'Vitamin C Serum': 'serum,skincare',
        'Exfoliating Scrub': 'scrub,skincare',
        'Lipstick': 'lipstick,makeup',
        'Moisturizer': 'moisturizer,cream',
        'Perfume': 'perfume,fragrance',
        'Hair Oil': 'hair-oil,haircare',
        'Nail Polish': 'nail-polish,beauty',
        'Eye Cream': 'eye-cream,skincare',
        // Sports
        'Yoga Mat': 'yoga-mat,fitness',
        'Insulated Water Bottle': 'water-bottle,sports',
        'Cycling Gloves': 'cycling-gloves,sports',
        'Resistance Bands': 'resistance-band,exercise',
        'Dumbbells': 'dumbbell,gym',
        'Jump Rope': 'jump-rope,fitness',
        'Tennis Racket': 'tennis-racket,sports',
        'Running Shorts': 'running-shorts,sportswear',
        'Gym Bag': 'gym-bag,sports',
        'Foam Roller': 'foam-roller,fitness',
        // Home & Kitchen
        'Chef Knife Set': 'knife-set,kitchen',
        'Scented Candle': 'scented-candle,home',
        'Throw Pillow': 'throw-pillow,decor',
        'Air Purifier': 'air-purifier,home',
        'Blender': 'blender,kitchen',
        'Coffee Maker': 'coffee-maker,kitchen',
        'Cutting Board': 'cutting-board,kitchen',
        'Cast Iron Skillet': 'cast-iron,pan',
        // Books
        'Harry Potter': 'harry-potter,book',
        'Sapiens': 'book,reading',
        'The Great Gatsby': 'book,classic',
        'Atomic Habits': 'book,self-help',
        '1984': 'book,novel',
        // Toys
        'Lego Star Wars': 'lego,starwars',
        'RC Car': 'rc-car,toy',
        'Board Game': 'board-game,toy',
        'Puzzle': 'puzzle,jigsaw',
        'Action Figure': 'action-figure,toy',
        'Teddy Bear': 'teddy-bear,plush',
    };

    // Try to match product name against keyword map
    for (const [key, value] of Object.entries(keywordMap)) {
        if (name.toLowerCase().includes(key.toLowerCase())) {
            return value;
        }
    }

    // Fallback: use the category as keyword
    const categoryMap = {
        'Groceries': 'grocery,food',
        'Fashion': 'fashion,clothing',
        'Electronics': 'electronics,gadget',
        'Beauty': 'beauty,skincare',
        'Sports': 'sports,fitness',
        'Home & Kitchen': 'kitchen,home',
        'Books': 'book,reading',
        'Toys': 'toy,play',
    };
    return categoryMap[product.category] || 'product,item';
}

// Update each product image
const newProducts = products.map(p => {
    const keywords = getKeywords(p);
    // Use lock=<id> to get consistent images per product
    p.image = `https://loremflickr.com/400/400/${keywords}?lock=${p.id}`;
    return p;
});

const newArrayString = JSON.stringify(newProducts, null, 2);
const newContent = content.substring(0, startIndex) + newArrayString + content.substring(endIndex);

fs.writeFileSync(FILE_PATH, newContent, 'utf-8');
console.log('Successfully updated all product images with category-specific keywords!');

// Print a few examples
newProducts.slice(0, 5).forEach(p => {
    console.log(`  ${p.name} → ${p.image}`);
});
