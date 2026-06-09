import { httpClient } from "../../lib/authService";

export type AdminDashboardData = {
  kpis: {
    today_sales: number;
    orders_today: number;
    active_tables: number;
    customers_today: number;
    staff_present: number;
    low_stock_items: number;
  };
  ai_insights: Array<{
    id: number;
    text: string;
    icon: string;
    color: string;
  }>;
  tasks: Array<{
    id: number;
    title: string;
    subtitle: string;
  }>;
  sales_analytics: {
    revenue_trend: number[];
    top_items: Array<{
      name: string;
      qty: number;
    }>;
  };
  live_status: {
    available: number;
    occupied: number;
    reserved: number;
    cleaning: number;
  };
  order_status: {
    new: number;
    preparing: number;
    ready: number;
    served: number;
    cancelled: number;
  };
  employee_overview: {
    total: number;
    present: number;
    absent: number;
    late: number;
  };
  inventory_alerts: Array<{
    id: number;
    message: string;
    type: string;
  }>;
  customer_insights: {
    new: number;
    repeat: number;
    loyalty: number;
  };
};

export async function fetchAdminDashboardData(): Promise<AdminDashboardData> {
  const response = await httpClient.get("/api/admin-dashboard/");
  return response.data;
}
