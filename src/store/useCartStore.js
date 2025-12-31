import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
    items: [],
    promoCode: '',
    discount: 0,

    // Add item to cart
    addItem: (product, quantity, vehicle) => {
        const { items } = get();
        const existingItem = items.find(item => item.product.id === product.id);

        if (existingItem) {
            // Update quantity if item already exists
            set({
                items: items.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            });
        } else {
            // Add new item
            set({
                items: [...items, { product, quantity, vehicle }]
            });
        }
    },

    // Remove item from cart
    removeItem: (productId) => {
        set({
            items: get().items.filter(item => item.product.id !== productId)
        });
    },

    // Update item quantity
    updateQuantity: (productId, newQuantity) => {
        if (newQuantity <= 0) {
            get().removeItem(productId);
            return;
        }

        set({
            items: get().items.map(item =>
                item.product.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        });
    },

    // Apply promo code
    applyPromoCode: (code) => {
        // Mock promo code logic - in production, this would call an API
        const validCodes = {
            'SAVE10': 10,
            'WELCOME20': 20,
            'FREESHIP': 0
        };

        const discountPercent = validCodes[code.toUpperCase()] || 0;

        set({
            promoCode: code.toUpperCase(),
            discount: discountPercent
        });

        return discountPercent > 0;
    },

    // Clear cart
    clearCart: () => {
        set({
            items: [],
            promoCode: '',
            discount: 0
        });
    },

    // Get cart totals
    getCartTotals: () => {
        const { items, discount } = get();

        const subtotal = items.reduce((sum, item) => {
            const price = parseFloat(item.product.price.replace('$', ''));
            return sum + (price * item.quantity);
        }, 0);

        const deliveryFee = subtotal > 50 ? 0 : 5.00; // Free delivery over $50
        const tax = subtotal * 0.08; // 8% tax
        const discountAmount = (subtotal * discount) / 100;
        const total = subtotal + deliveryFee + tax - discountAmount;

        return {
            subtotal: subtotal.toFixed(2),
            deliveryFee: deliveryFee.toFixed(2),
            tax: tax.toFixed(2),
            discountAmount: discountAmount.toFixed(2),
            total: total.toFixed(2),
            itemCount: items.reduce((sum, item) => sum + item.quantity, 0)
        };
    }
}));
