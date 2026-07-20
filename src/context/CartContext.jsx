import { createContext, useContext, useReducer, useMemo, useCallback, useEffect } from 'react';

const CartContext = createContext(null);

// localStorage se initial cart load karo (refresh survive kare)
function loadInitialCart() {
    try {
        const saved = localStorage.getItem('cart');
        return saved ? { items: JSON.parse(saved) } : { items: [] };
    } catch {
        return { items: [] };
    }
}

function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const exists = state.items.find(i => i.id === action.payload.id);
            if (exists) {
                return {
                    items: state.items.map(i =>
                        i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
                    ),
                };
            }
            return { items: [...state.items, { ...action.payload, qty: 1 }] };
        }
        case 'INCREMENT':
            return {
                items: state.items.map(i =>
                    i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
                ),
            };
        case 'DECREMENT':
            return {
                items: state.items
                    .map(i => (i.id === action.payload.id ? { ...i, qty: i.qty - 1 } : i))
                    .filter(i => i.qty > 0),
            };
        case 'REMOVE_ITEM':
            return { items: state.items.filter(i => i.id !== action.payload.id) };
        case 'CLEAR_CART':
            return { items: [] };
        default:
            return state;
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);

    // jab bhi items change ho, localStorage mein save kar do
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(state.items));
    }, [state.items]);

    const addItem = useCallback(p => dispatch({ type: 'ADD_ITEM', payload: p }), []);
    const increment = useCallback(id => dispatch({ type: 'INCREMENT', payload: { id } }), []);
    const decrement = useCallback(id => dispatch({ type: 'DECREMENT', payload: { id } }), []);
    const removeItem = useCallback(id => dispatch({ type: 'REMOVE_ITEM', payload: { id } }), []);
    const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);

    const totalCount = useMemo(() => state.items.reduce((sum, i) => sum + i.qty, 0), [state.items]);
    const totalPrice = useMemo(() => state.items.reduce((sum, i) => sum + i.qty * i.price, 0), [state.items]);

    const value = useMemo(
        () => ({ items: state.items, addItem, increment, decrement, removeItem, clearCart, totalCount, totalPrice }),
        [state.items, addItem, increment, decrement, removeItem, clearCart, totalCount, totalPrice]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
    return ctx;
}