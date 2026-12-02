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

export interface ProductHighlight {
    title: string;
    value: string;
    description: string;
}

export interface ProductFeature {
    title: string;
    description: string;
}

export interface Product {
    _id?:string;
    id: number;
    title: string;
    shortDescription: string;
    originalPrice: number;
    discountPrice: number;
    rating: number;
    category: string;
    images: string[];
    attributes: ProductAttribute[];
    highlights: ProductHighlight[];
    moreAbout?: {
        title: string;
        description: string;
        features: ProductFeature[];
    };
}

interface CurrentProductState {
    product: Product | null;
}

const initialState: CurrentProductState = {
    product: null,
};

const currentProductSlice = createSlice({
    name: "currentProduct",
    initialState,
    reducers: {
        setCurrentProduct: (state, action: PayloadAction<Product | null>) => {
            state.product = action.payload;
        },
        clearCurrentProduct: (state) => {
            state.product = null;
        },
    },
});

export const {
    setCurrentProduct,
    clearCurrentProduct,
} = currentProductSlice.actions;

export default currentProductSlice.reducer;
