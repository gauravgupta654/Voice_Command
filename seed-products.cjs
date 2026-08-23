const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// --- Config ---
const SUPABASE_URL = 'https://zcovirkagqgmyburlnpy.supabase.co';
// IMPORTANT: Use your SERVICE ROLE key here (NOT anon key) because we need admin write access.
// Find it at: Project Settings → API → service_role (secret)
const SUPABASE_SERVICE_KEY = process.argv[2];

if (!SUPABASE_SERVICE_KEY) {
    console.error('Usage: node seed-products.cjs <SERVICE_ROLE_KEY>');
    console.error('Get the key from: Supabase Dashboard → Project Settings → API → service_role (secret)');
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

// --- Read products ---
const content = fs.readFileSync('src/data/products.js', 'utf-8');
const startIdx = content.indexOf('[');
const endIdx = content.lastIndexOf('];') + 1;
const products = eval(content.substring(startIdx, endIdx));

async function seed() {
    console.log(`Seeding ${products.length} products to Supabase...`);

    // Transform keys from camelCase to snake_case
    const rows = products.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.price,
        original_price: p.originalPrice,
        image: p.image,
        rating: p.rating,
        reviews: p.reviews,
        brand: p.brand,
        in_stock: p.inStock,
        tags: p.tags || [],
    }));

    // Insert in batches of 50
    for (let i = 0; i < rows.length; i += 50) {
        const batch = rows.slice(i, i + 50);
        const { data, error } = await supabase
            .from('products')
            .upsert(batch, { onConflict: 'id' });

        if (error) {
            console.error(`Error inserting batch ${i / 50 + 1}:`, error.message);
            process.exit(1);
        }
        console.log(`  Inserted batch ${Math.floor(i / 50) + 1} (${batch.length} products)`);
    }

    console.log(`\nDone! ${rows.length} products seeded to Supabase.`);
}

seed();
