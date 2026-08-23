const fs = require('fs');

const FILE_PATH = 'src/data/products.js';
let content = fs.readFileSync(FILE_PATH, 'utf-8');

const startIndex = content.indexOf('[');
const endIndex = content.lastIndexOf('];') + 1;
const arrayString = content.substring(startIndex, endIndex);
const products = eval(arrayString);

const USD_TO_INR = 85;

// Round to common Indian price points (ending in 9 or 99)
function toIndianPrice(usdPrice) {
    let inr = Math.round(usdPrice * USD_TO_INR);
    if (inr < 100) {
        // Round to nearest X9 (e.g. 49, 79, 99)
        return Math.round(inr / 10) * 10 - 1;
    } else if (inr < 1000) {
        // Round to nearest X99 (e.g. 299, 499, 999)
        return Math.round(inr / 100) * 100 - 1;
    } else if (inr < 10000) {
        // Round to nearest X,999 or X,499 (e.g. 1999, 2499, 4999)
        return Math.round(inr / 500) * 500 - 1;
    } else {
        // Round to nearest X,999 (e.g. 19999, 29999)
        return Math.round(inr / 1000) * 1000 - 1;
    }
}

const newProducts = products.map(p => {
    p.price = toIndianPrice(p.price);
    if (p.originalPrice) {
        p.originalPrice = toIndianPrice(p.originalPrice);
        // Ensure original is always more than current
        if (p.originalPrice <= p.price) {
            p.originalPrice = p.price + (p.price < 1000 ? 200 : 500);
        }
    }
    return p;
});

const newArrayString = JSON.stringify(newProducts, null, 2);
const newContent = content.substring(0, startIndex) + newArrayString + content.substring(endIndex);
fs.writeFileSync(FILE_PATH, newContent, 'utf-8');

console.log('Successfully converted all prices to INR!');
newProducts.slice(0, 8).forEach(p => {
    const orig = p.originalPrice ? ` (was ₹${p.originalPrice})` : '';
    console.log(`  ${p.name}: ₹${p.price}${orig}`);
});
