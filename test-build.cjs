const esbuild = require('esbuild');
esbuild.build({
    entryPoints: ['src/main.jsx'],
    bundle: true,
    outfile: 'out.js',
    loader: { '.jsx': 'jsx', '.js': 'jsx', '.css': 'css' }
}).catch((e) => {
    console.error("ESBUILD ERRORS: ");
    e.errors.forEach(err => console.error(err.text, err.location));
    process.exit(1);
});
