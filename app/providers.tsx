"use client";

import { Provider } from "react-redux";
import { makeStore } from "../redux/store";
import type { AppStore } from "../redux/store";
import { useEffect,  useState } from "react";

export default function Providers({
    children,
}: {
    children: React.ReactNode;
}) {
    const [store, setStore] = useState<AppStore | null>(null);

    useEffect(() => {
        setStore(makeStore());
    }, []);

    if (!store) {
        return null;
    }

    return (
        <Provider store={store}>
            {children}
        </Provider>
    );
}
