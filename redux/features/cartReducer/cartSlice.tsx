import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ProductAttributeValue {
    name: string;
    value?: string;
    imageIndex: number;
}

export interface ProductAttribute {
    title: string;
    values: ProductAttributeValue[];
}

export interface ProductFeature {
    title: string;
    description: string;
}

export interface Product {
    productId: number;
    title: string;
    shortDescription: string;
    variant: Record<string,string>;
    quantity:number;
    imagesUrl: number;
}

interface CurrentProductState {
    cart: Product | null;
}

const initialState: CurrentProductState = {
    cart: null,
};

const currentProductSlice = createSlice({
    name: "currentProduct",
    initialState,
    reducers: {
        setCurrentCart: (state, action: PayloadAction<Product | null>) => {
            state.cart = action.payload;
        },
        clearCart: (state) => {
            state.cart = null;
        },
    },
});

export const {
    setCurrentCart,
    clearCart,
} = currentProductSlice.actions;

export default currentProductSlice.reducer;
