import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slice'; // Import the default export (the reducer) from your slice

const appStore = configureStore({
    reducer: {
        cart: cartReducer, // Use the imported cartReducer here
    }
});

export default appStore;