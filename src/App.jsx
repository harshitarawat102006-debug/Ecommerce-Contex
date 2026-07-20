import { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { ProductsProvider, useProducts } from './context/ProductsContext';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';

function ShopPage() {
  const [cartOpen, setCartOpen] = useState(false);
  const { theme } = useTheme();
  const { products, loading, error } = useProducts();
  const dark = theme === 'dark';

  return (
    <div className={`min-h-screen transition-colors ${dark ? 'bg-zinc-950' : 'bg-stone-50'}`}>
      <Navbar onCartClick={() => setCartOpen(true)} />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <h1 className={`text-2xl font-semibold mb-1 ${dark ? 'text-zinc-100' : 'text-zinc-900'}`}>Shop</h1>
        <p className={`mb-6 text-sm ${dark ? 'text-zinc-500' : 'text-stone-500'}`}>
          Products live API se aa rahe hain. Theme + cart Context se globally shared, localStorage mein persist bhi.
        </p>

        {loading && <p className={dark ? 'text-zinc-400' : 'text-stone-500'}>Loading products...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </main>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ProductsProvider>
        <CartProvider>
          <ShopPage />
        </CartProvider>
      </ProductsProvider>
    </ThemeProvider>
  );
}
