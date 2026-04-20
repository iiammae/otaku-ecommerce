import React, { createContext, useContext, useState, useEffect } from 'react';

type OrderStatus = 'Shipped' | 'In Transit' | 'Delivered' | 'Cancelled';

export interface OrderItem {
    id: string;
    name: string;
    variant: string;
    price: number;
    quantity: number;
    image: string;
}

export interface Order {
    id: string;
    date: string;
    status: OrderStatus;
    total: number;
    items: OrderItem[];
    address?: {
        name: string;
        details: string;
    };
    payment?: {
        method: string;
        last4: string;
    };
    tracking?: string;
}

interface OrderContextType {
    orders: Order[];
    addOrder: (order: Order) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('otakubox_orders');
        if (saved) {
            try {
                setOrders(JSON.parse(saved));
            } catch {}
        }
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (isHydrated) {
            localStorage.setItem('otakubox_orders', JSON.stringify(orders));
        }
    }, [orders, isHydrated]);

    const addOrder = (order: Order) => {
        setOrders(prev => [order, ...prev]);
    };

    return (
        <OrderContext.Provider value={{ orders, addOrder }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (!context) {
        throw new Error('useOrders must be used within an OrderProvider');
    }
    return context;
};
