import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface User {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: "user" | "admin";
    country: string;
    city: string;
    state: string;
    addressLine: string;
    postalCode: string;
}

interface CurrentUser {
    user: User | null;
}

const initialState: CurrentUser = {
    user: null,
};

const currentProductSlice = createSlice({
    name: "User",
    initialState,
    reducers: {
        setCurrentUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
        },
        clearCurrentUser: (state) => {
            state.user = null;
        },
    },
});

export const {
    setCurrentUser,
    clearCurrentUser,
} = currentProductSlice.actions;

export default currentProductSlice.reducer;
