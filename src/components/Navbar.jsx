import { Moon, Sun, ShoppingCart, Package } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function Navbar({ onCartClick }) {
    const { theme, toggleTheme } = useTheme();
    const { totalCount } = useCart();
    const dark = theme === 'dark';

    return (
        <nav className={`flex items-center justify-between px-6 py-4 border-b ${dark ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-stone-200 text-zinc-900'}`}>
            <div className="flex items-center gap-2">
                <Package size={22} className="text-amber-500" />
                <span className="font-semibold tracking-tight text-lg">Marketstack</span>
            </div>
            <div className="flex items-center gap-3">
                <button
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className={`p-2 rounded-full transition ${dark ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-stone-100 hover:bg-stone-200'}`}
                >
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button
                    onClick={onCartClick}
                    aria-label="Open cart"
                    className={`relative p-2 rounded-full transition ${dark ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-stone-100 hover:bg-stone-200'}`}
                >
                    <ShoppingCart size={18} />
                    {totalCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {totalCount}
                        </span>
                    )}
                </button>
            </div>
        </nav>
    );
}