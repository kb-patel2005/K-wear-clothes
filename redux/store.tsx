'use client'

import { configureStore } from "@reduxjs/toolkit";
import currentProductReducer from "./features/currentProduct/currentProductSlice";
import currentUserReducer from "./features/currentUser/currentUserSlice";

export const makeStore = () => {
    return configureStore({
        reducer: {
            currentProduct: currentProductReducer,
            currentUser: currentUserReducer,
        },
    });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];