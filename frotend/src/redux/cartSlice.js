import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cartItems: localStorage.getItem('cartItems')
        ? JSON.parse(localStorage.getItem('cartItems'))
        : [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,

    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;

            const existingItem = state.cartItems.find(
                (i) => i._id === item._id
            );

            if (existingItem) {
                existingItem.quantity += item.quantity;
            } else {
                state.cartItems.push({
                    ...item,
                    quantity: item.quantity || 1
                });
            }

            localStorage.setItem(
                'cartItems',
                JSON.stringify(state.cartItems)
            );
        },

        removeFromCart: (state, action) => {
            const itemId = action.payload;

            state.cartItems = state.cartItems.filter(
                (item) => item._id !== itemId
            );

            localStorage.setItem(
                'cartItems',
                JSON.stringify(state.cartItems)
            );
        },

        updateCartQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.cartItems.find((cartItem) => cartItem._id === id);

            if (item && quantity > 0) {
                item.quantity = quantity;
                localStorage.setItem(
                    'cartItems',
                    JSON.stringify(state.cartItems)
                );
            }
        },

        clearCart: (state) => {
            state.cartItems = [];
            localStorage.removeItem('cartItems');
        }
    },
});

export const {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
