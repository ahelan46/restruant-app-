"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Order, OrderStatus } from "./types";

interface UseOrderTrackingOptions {
  orderId: string;
  /** Pass a real WebSocket URL like "ws://localhost:8000/ws/orders/{id}/" */
  wsUrl?: string;
  /** Polling interval in ms when WebSocket is not available (default 15 000) */
  pollInterval?: number;
}

interface UseOrderTrackingResult {
  orders: Order[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

// ─── Mock data for development ────────────────────────────────────────────────
function mockOrder(id: string): Order {
  return {
    id,
    orderNumber: `ORD-${id.slice(-6).toUpperCase()}`,
    status: "PREPARING",
    placedAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 25 * 60 * 1000).toISOString(),
    restaurantName: "The Spice Garden",
    restaurantImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
    items: [
      { id: "1", name: "Butter Chicken", quantity: 1, price: 14.99 },
      { id: "2", name: "Garlic Naan × 2", quantity: 2, price: 3.49 },
      { id: "3", name: "Mango Lassi", quantity: 1, price: 4.99 },
    ],
    subtotal: 26.96,
    deliveryFee: 2.99,
    tax: 2.43,
    total: 32.38,
    deliveryAddress: "42 Maple Street, Apt 3B, Chennai 600001",
    deliveryPartner: {
      name: "Ravi Kumar",
      phone: "+91 98765 43210",
    },
  };
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useOrderTracking({
  orderId,
  wsUrl,
  pollInterval = 3000,
}: UseOrderTrackingOptions): UseOrderTrackingResult {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchOrder = useCallback(async () => {
    try {
      if (typeof window !== 'undefined') {
        const { httpClient } = await import("../../lib/authService");
        const res = await httpClient.get('/api/orders/');
        const allOrders = res.data || [];
        
        // Filter out PAID or VOID orders to only show active ones, including COMPLETED/DELIVERED recent ones
        const activeOrders = allOrders.filter((o: any) => ['OPEN', 'COMPLETED', 'DELIVERED'].includes(o.status)).slice(0, 5);
        
        if (activeOrders.length > 0) {
          const formattedOrders = activeOrders.map((apiOrder: any) => {
            let trackerStatus: OrderStatus = "PLACED";
            
            // Check kot_status of items to determine overall tracker status
            if (apiOrder.status === 'COMPLETED' || apiOrder.status === 'DELIVERED') {
               trackerStatus = "DELIVERED";
            } else {
               const itemStatuses = apiOrder.items?.map((i: any) => i.kot_status) || [];
               if (itemStatuses.includes('SERVED')) {
                  trackerStatus = "DELIVERED";
               } else if (itemStatuses.includes('READY')) {
                  trackerStatus = "READY_FOR_PICKUP";
               } else if (itemStatuses.includes('COOKING')) {
                  trackerStatus = "PREPARING";
               }
            }
            
            return {
              id: apiOrder.id,
              orderNumber: `ORD-${String(apiOrder.id).split('-')[0]?.toUpperCase()}`,
              status: trackerStatus,
              placedAt: apiOrder.created_at || new Date().toISOString(),
              estimatedDelivery: new Date(new Date(apiOrder.created_at || Date.now()).getTime() + 25 * 60 * 1000).toISOString(),
              restaurantName: "Pinesphere Restaurant",
              restaurantImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
              items: apiOrder.items?.map((item: any) => ({
                id: item.id,
                name: item.menu_item_name || 'Item',
                quantity: item.quantity,
                price: parseFloat(item.unit_price) || 0
              })) || [],
              subtotal: parseFloat(apiOrder.subtotal) || 0,
              deliveryFee: 0,
              tax: parseFloat(apiOrder.tax_total) || 0,
              total: parseFloat(apiOrder.grand_total) || 0,
              deliveryAddress: apiOrder.order_type === 'DINE_IN' ? `Table ${apiOrder.table}` : (apiOrder.order_type === 'DELIVERY' ? "Delivery Address" : "Pickup at Counter"),
            };
          });
          
          setOrders(formattedOrders);
          setError(null);
          setLoading(false);
          return;
        }
      }

      setOrders([]);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load order");
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  // Connect WebSocket if URL provided
  useEffect(() => {
    if (!wsUrl) return;

    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as { status: OrderStatus };
        fetchOrder(); // Refetch all orders on update
      } catch {
        // ignore malformed messages
      }
    };

    ws.onerror = () => setError("Real-time connection lost. Retrying…");
    ws.onclose = () => {
      // Fallback to polling if WS closes unexpectedly
      pollRef.current = setInterval(fetchOrder, pollInterval);
    };

    return () => {
      ws.close();
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [wsUrl, fetchOrder, pollInterval]);

  // Polling fallback when no WebSocket URL
  useEffect(() => {
    if (wsUrl) return;
    fetchOrder();
    pollRef.current = setInterval(fetchOrder, pollInterval);
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [wsUrl, fetchOrder, pollInterval]);

  return { orders, loading, error, refetch: fetchOrder };
}
