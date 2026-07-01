import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

// Use a clean axios instance for inventory to bypass expired token errors during testing
const inventoryClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

type ApiCollection<T> = T[] | { results?: T[] };

type BackendSupplier = {
 id: number;
 supplier_name: string;
 contact_person?: string;
 phone: string;
 email: string;
 address: string;
 category?: string;
 gst_number?: string;
 items_supplied?: string;
};

type BackendInventoryItem = {
 id: number;
 item_name: string;
 sku: string;
 category: string;
 unit_type: string;
 quantity: number;
 purchase_price: string;
 selling_price?: string;
 tax?: string;
 expiry_date: string;
 reorder_level: number;
 supplier?: BackendSupplier | number;
 supplier_name?: string;
 created_at?: string;
 updated_at?: string;
};

type BackendPurchaseOrder = {
 id: number;
 quantity: number;
 total_amount: string;
 status: string;
 order_date: string;
 inventory_item: BackendInventoryItem | number;
};

function extractCollection<T>(data: ApiCollection<T> | T) {
 if (Array.isArray(data)) {
 return data;
 }

 if (data && typeof data === "object" && "results" in data) {
 return data.results || [];
 }

 return [];
}

function mapSupplier(supplier?: BackendSupplier) {
 if (!supplier) {
 return undefined;
 }

 return {
 id: supplier.id,
 name: supplier.supplier_name,
 contact_person: supplier.contact_person || supplier.supplier_name,
 mobile: supplier.phone,
 email: supplier.email,
 address: supplier.address,
 category: supplier.category,
 gst_number: supplier.gst_number || "",
 items_supplied: supplier.items_supplied,
 is_active: true,
 };
}

function mapInventoryItem(item: BackendInventoryItem) {
  let mappedSupplier;
  if (typeof item.supplier === 'object' && item.supplier !== null) {
      mappedSupplier = mapSupplier(item.supplier);
  } else if (item.supplier) {
      mappedSupplier = {
          id: Number(item.supplier),
          name: item.supplier_name || `Supplier ${item.supplier}`,
          contact_person: item.supplier_name || "",
          mobile: "",
          email: "",
          address: "",
          is_active: true
      };
  }

  return {
  id: item.id,
  name: item.item_name,
  sku: item.sku,
  category: item.category,
  unit_type: item.unit_type,
  current_stock: String(item.quantity ?? 0),
  reorder_level: String(item.reorder_level ?? 0),
  purchase_price: String(item.purchase_price ?? "0"),
  expiry_date: item.expiry_date,
  is_active: true,
  supplier: mappedSupplier,
  };
}

function mapPurchaseOrder(order: BackendPurchaseOrder) {
 const inventoryItem =
 typeof order.inventory_item === "object"
 ? order.inventory_item
 : null;

 return {
 id: order.id,
 po_number: `PO-${String(order.id).padStart(4, "0")}`,
 supplier: inventoryItem?.supplier ? mapSupplier(inventoryItem.supplier as BackendSupplier) : undefined,
 total: String(order.total_amount ?? "0"),
 status: order.status,
 order_date: order.order_date,
 };
}

export const getInventoryItems = async () => {
 const response = await inventoryClient.get("/api/inventory/items/");
 return extractCollection<BackendInventoryItem>(response.data).map(mapInventoryItem);
};

export const getSuppliers = async () => {
 const response = await inventoryClient.get("/api/inventory/suppliers/");
 return extractCollection<BackendSupplier>(response.data).map(mapSupplier);
};

export const getPurchaseOrders = async () => {
 const response = await inventoryClient.get("/api/inventory/purchase-orders/");
 return extractCollection<BackendPurchaseOrder>(response.data).map(mapPurchaseOrder);
};

export const getLowStockItems = async () => {
 const response = await inventoryClient.get("/api/inventory/low-stock/");
 return extractCollection<BackendInventoryItem>(response.data).map(mapInventoryItem);
};

export const addInventoryItem = async (data: Partial<BackendInventoryItem>) => {
  const response = await inventoryClient.post("/api/inventory/items/", data);
  return mapInventoryItem(response.data);
};

export const getStockRequests = async () => {
  const response = await inventoryClient.get("/api/inventory/stock-requests/");
  return extractCollection(response.data);
};

export const processStockRequest = async (id: number, status: string) => {
  const response = await inventoryClient.post(`/api/inventory/stock-requests/${id}/process/`, { action: status });
  return response.data;
};

export const createStockRequest = async (data: any) => {
  const response = await inventoryClient.post("/api/inventory/stock-requests/", data);
  return response.data;
};

export const addSupplier = async (supplierData: Partial<BackendSupplier>) => {
 const response = await inventoryClient.post("/api/inventory/suppliers/", supplierData);
 return mapSupplier(response.data);
};

export const addPurchaseOrder = async (data: any) => {
  const response = await inventoryClient.post("/api/inventory/purchase-orders/", data);
  return mapPurchaseOrder(response.data);
};

export const updateReorderLevel = async (id: number, reorder_level: number) => {
  const response = await inventoryClient.patch(`/api/inventory/items/${id}/`, { reorder_level });
  return mapInventoryItem(response.data);
};

export const updateSupplier = async (id: number, supplierData: Partial<BackendSupplier>) => {
  const response = await inventoryClient.patch(`/api/inventory/suppliers/${id}/`, supplierData);
  return mapSupplier(response.data);
};