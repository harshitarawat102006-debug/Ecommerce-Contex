import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { theme } = useTheme();
    const { addItem, items } = useCart();
    const dark = theme === 'dark';
    const inCart = items.find(i => i.id === product.id);

    return (
        <div className={`rounded-xl border p-5 flex flex-col gap-3 ${dark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-stone-200'}`}>
            <div className={`h-32 rounded-lg flex items-center justify-center p-2 ${dark ? 'bg-zinc-800' : 'bg-stone-100'}`}>
                <img src={product.image} alt={product.title} className="h-full object-contain" />
            </div>
            <div>
                <p className={`text-xs uppercase tracking-wide ${dark ? 'text-zinc-500' : 'text-stone-500'}`}>{product.category}</p>
                <h3 className={`font-medium line-clamp-1 ${dark ? 'text-zinc-100' : 'text-zinc-900'}`}>{product.title}</h3>
                <p className="text-amber-500 font-semibold mt-1">${product.price}</p>
            </div>
            <button
                onClick={() => addItem(product)}
                className={`mt-auto rounded-lg py-2 text-sm font-medium transition ${inCart ? (dark ? 'bg-zinc-800 text-zinc-300' : 'bg-stone-100 text-stone-700') : 'bg-amber-500 hover:bg-amber-600 text-zinc-900'
                    }`}
            >
                {inCart ? `In cart (${inCart.qty})` : 'Add to cart'}
            </button>
        </div>
    );
}