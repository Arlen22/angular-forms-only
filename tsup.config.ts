import { defineConfig } from 'tsup';
export default defineConfig([{
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  outDir: "dist/dev",
  tsconfig: "tsconfig.json",
  dts: false,          // Generate type declaration files
  sourcemap: true,     // Generate source maps for debugging
  clean: true,         // Clean the output directory before each build
  minify: false,       // Set to true if you want minification
  splitting: true,    // Enable or disable code splitting
  // treeshake: true,
  define: {
    "ngDevMode": "true",
  }
}, {
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  outDir: "dist/prod",
  tsconfig: "tsconfig.json",
  dts: false,          // Generate type declaration files
  sourcemap: true,     // Generate source maps for debugging
  clean: true,         // Clean the output directory before each build
  minify: false,       // Set to true if you want minification
  splitting: true,    // Enable or disable code splitting
  define: {
    "ngDevMode": "false",
  }
}]);
