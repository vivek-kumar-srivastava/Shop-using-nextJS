import { createSlice } from '@reduxjs/toolkit'; // Correct import for createSlice

const cartSlice = createSlice({
    name: "cart",
    initialState: [], // Corrected typo: initialState
    reducers: {
        addItem: (state, action) => {
            state.push(action.payload);
        },
        removeItem: (state, action) => {
            return state.filter((data) => data.id !== action.payload);
        }
    }
});

export const { addItem, removeItem } = cartSlice.actions; // Export the individual actions
export default cartSlice.reducer; // Export the reducer as the default export