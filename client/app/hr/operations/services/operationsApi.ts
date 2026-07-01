import { httpClient } from "../../../lib/authService";

export interface OperationsData {
  kpis: {
    orders_today: number;
    active_orders: number;
    occupied_tables: number;
    avg_wait_time: string;
  };
  tables: {
    list: Array<{
      id: number;
      table_number: string;
      status: string;
      capacity: number;
    }>;
    counts: {
      available: number;
      occupied: number;
      reserved: number;
      cleaning: number;
    };
  };
  orders: Array<{
    id: string;
    table: string;
    customer: string;
    amount: string;
    status: string;
    time: string;
  }>;
  kitchen: {
    new: Array<{ id: string; name: string; qty: number; time: string }>;
    preparing: Array<{ id: string; name: string; qty: number; time: string }>;
    ready: Array<{ id: string; name: string; qty: number; time: string }>;
  };
  reservations: Array<any>;
}

export const fetchOperationsData = async (): Promise<OperationsData> => {
  const [opsRes, resRes] = await Promise.all([
    httpClient.get("/api/operations/live/"),
    httpClient.get("/api/reservations/").catch(() => ({ data: [] }))
  ]);
  const data = opsRes.data;
  if (resRes.data) {
    const resResults = resRes.data.results || resRes.data;
    if (Array.isArray(resResults)) {
      data.reservations = resResults;
    }
  }
  return data;
};
