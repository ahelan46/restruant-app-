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
  reservations: Array<{
    id: number;
    name: string;
    pax: string;
    time: string;
    status: string;
  }>;
}

export const fetchOperationsData = async (): Promise<OperationsData> => {
  const response = await httpClient.get("/api/operations/live/");
  return response.data;
};
