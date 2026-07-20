import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ open, onClose }) {
    const { theme } = useTheme();
    const { items, increment, decrement, removeItem, clearCart, totalPrice } = useCart();
    const dark = theme === 'dark';

    return (
        <>
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-black/40 transition-opacity ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            />
            <aside
                className={`fixed top-0 right-0 h-full w-80 max-w-full z-10 border-l transform transition-transform ${open ? 'translate-x-0' : 'translate-x-full'} ${dark ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-stone-200 text-zinc-900'}`}
            >
                <div className="flex items-center justify-between px-5 py-4 border-b border-inherit">
                    <h2 className="font-semibold">Your Cart</h2>
                    <button onClick={onClose} aria-label="Close cart"><X size={18} /></button>
                </div>

                <div className="p-5 flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: 'calc(100% - 130px)' }}>
                    {items.length === 0 && <p className={dark ? 'text-zinc-500' : 'text-stone-500'}>Cart is empty.</p>}
                    {items.map(item => (
                        <div key={item.id} className="flex items-center justify-between gap-2">
                            <div>
                                <p className="text-sm font-medium">{item.name}</p>
                                <p className="text-xs text-amber-500">${item.price} × {item.qty}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => decrement(item.id)} className={`p-1 rounded ${dark ? 'bg-zinc-800' : 'bg-stone-100'}`}><Minus size={14} /></button>
                                <span className="w-4 text-center text-sm">{item.qty}</span>
                                <button onClick={() => increment(item.id)} className={`p-1 rounded ${dark ? 'bg-zinc-800' : 'bg-stone-100'}`}><Plus size={14} /></button>
                                <button onClick={() => removeItem(item.id)} className="p-1 rounded text-red-500"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                </div>

                {items.length > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-inherit">
                        <div className="flex justify-between mb-3 text-sm">
                            <span>Total</span>
                            <span className="font-semibold text-amber-500">${totalPrice}</span>
                        </div>
                        <button onClick={clearCart} className={`w-full py-2 rounded-lg text-sm ${dark ? 'bg-zinc-800' : 'bg-stone-100'}`}>
                            Clear cart
                        </button>
                    </div>
                )}
            </aside>
        </>
    );
}