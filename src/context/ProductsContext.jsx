import { createContext, useContext, useEffect, useState } from 'react';

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false; // race-condition guard

        async function fetchProducts() {
            try {
                setLoading(true);
                const res = await fetch('https://fakestoreapi.com/products');
                if (!res.ok) throw new Error(`API error: ${res.status}`);
                const data = await res.json();
                if (!ignore) setProducts(data);
            } catch (err) {
                if (!ignore) setError(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }

        fetchProducts();
        return () => { ignore = true; }; // cleanup agar component unmount ho jaye
    }, []);

    return (
        <ProductsContext.Provider value={{ products, loading, error }}>
            {children}
        </ProductsContext.Provider>
    );
}

export function useProducts() {
    const ctx = useContext(ProductsContext);
    if (!ctx) throw new Error('useProducts must be used inside <ProductsProvider>');
    return ctx;
}