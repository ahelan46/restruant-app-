"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { addInventoryItem, getSuppliers } from "../services/inventoryApi";
import { toast } from "react-hot-toast";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onItemAdded?: () => void;
};

export default function AddItemModal({ isOpen, onClose, onItemAdded }: Props) {
  const [loading, setLoading] = useState(false);
  const [suppliers, setSuppliers] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    item_name: "",
    sku: "",
    category: "Vegetables",
    unit_type: "Kg",
    quantity: "0",
    purchase_price: "0",
    selling_price: "0",
    tax: "0",
    expiry_date: "",
    reorder_level: "0",
    supplier_id: "",
  });

  useEffect(() => {
    if (isOpen) {
      getSuppliers().then(setSuppliers).catch(() => toast.error("Failed to load suppliers"));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        supplier: Number(formData.supplier_id) || undefined,
        quantity: Number(formData.quantity),
        purchase_price: Number(formData.purchase_price).toFixed(2),
        selling_price: Number(formData.selling_price).toFixed(2),
        tax: Number(formData.tax).toFixed(2),
        reorder_level: Number(formData.reorder_level),
      };
      
      await addInventoryItem(payload as any);
      toast.success("Item added successfully!");
      if (onItemAdded) onItemAdded();
      onClose();
    } catch (error: any) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Failed to add item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white w-full max-w-2xl rounded-2xl p-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Add Inventory Item</h2>
          <button onClick={onClose} className="text-2xl">×</button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Item Name *</label>
            <input required name="item_name" value={formData.item_name} onChange={handleChange} type="text" placeholder="e.g. Tomatoes" className="border rounded-xl px-4 py-3 w-full" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">SKU *</label>
            <input required name="sku" value={formData.sku} onChange={handleChange} type="text" placeholder="e.g. VEG-TOM-001" className="border rounded-xl px-4 py-3 w-full" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Category *</label>
            <select required name="category" value={formData.category} onChange={handleChange} className="border rounded-xl px-4 py-3 w-full bg-white">
              <option value="Vegetables">Vegetables</option>
              <option value="Meat">Meat</option>
              <option value="Dairy">Dairy</option>
              <option value="Beverages">Beverages</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Unit Type *</label>
            <select required name="unit_type" value={formData.unit_type} onChange={handleChange} className="border rounded-xl px-4 py-3 w-full bg-white">
              <option value="Kg">Kg</option>
              <option value="Litre">Litre</option>
              <option value="Pieces">Pieces</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Supplier *</label>
            <select required name="supplier_id" value={formData.supplier_id} onChange={handleChange} className="border rounded-xl px-4 py-3 w-full bg-white">
              <option value="">Select Supplier</option>
              {suppliers.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Stock Quantity</label>
            <input name="quantity" value={formData.quantity} onChange={handleChange} type="number" min="0" step="0.01" className="border rounded-xl px-4 py-3 w-full" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Purchase Price *</label>
            <input required name="purchase_price" value={formData.purchase_price} onChange={handleChange} type="number" min="0" step="0.01" className="border rounded-xl px-4 py-3 w-full" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Selling Price *</label>
            <input required name="selling_price" value={formData.selling_price} onChange={handleChange} type="number" min="0" step="0.01" className="border rounded-xl px-4 py-3 w-full" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Tax (%) *</label>
            <input required name="tax" value={formData.tax} onChange={handleChange} type="number" min="0" step="0.01" className="border rounded-xl px-4 py-3 w-full" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Reorder Level *</label>
            <input required name="reorder_level" value={formData.reorder_level} onChange={handleChange} type="number" min="0" className="border rounded-xl px-4 py-3 w-full" />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm text-gray-600 mb-1">Expiry Date *</label>
            <input required name="expiry_date" value={formData.expiry_date} onChange={handleChange} type="date" className="border rounded-xl px-4 py-3 w-full" />
          </div>

          <div className="md:col-span-2 flex justify-end gap-4 mt-4">
            <button type="button" onClick={onClose} disabled={loading} className="border px-5 py-3 rounded-xl disabled:opacity-50">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2">
              {loading ? "Saving..." : "Save Item"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}