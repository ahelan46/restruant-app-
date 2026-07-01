"use client";

import { useState, useEffect } from "react";
import { getInventoryItems, getSuppliers, addPurchaseOrder } from "../services/inventoryApi";
import { Plus, Trash2 } from "lucide-react";

export default function CreatePOForm({ onClose }: { onClose?: () => void }) {
  const [items, setItems] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [selectedSupplierId, setSelectedSupplierId] = useState<string>("");
  
  const [lineItems, setLineItems] = useState([
    { id: Date.now().toString(), inventory_item: "", quantity: "", amount: "" }
  ]);

  const [expectedDelivery, setExpectedDelivery] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    Promise.all([getInventoryItems(), getSuppliers()])
      .then(([itemsData, suppliersData]) => {
        setItems(itemsData);
        setSuppliers(suppliersData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredItems = selectedSupplierId 
    ? items.filter(item => item.supplier?.id.toString() === selectedSupplierId)
    : [];

  const handleAddLineItem = () => {
    setLineItems([
      ...lineItems,
      { id: Date.now().toString(), inventory_item: "", quantity: "", amount: "" }
    ]);
  };

  const handleRemoveLineItem = (id: string) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter(item => item.id !== id));
    }
  };

  const handleLineItemChange = (id: string, field: string, value: string) => {
    setLineItems(lineItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!selectedSupplierId) {
      alert("Please select a supplier first.");
      return;
    }

    const validItems = lineItems.filter(li => li.inventory_item && li.quantity && li.amount);
    if (validItems.length === 0) {
      alert("Please add at least one valid item with quantity and amount.");
      return;
    }

    setSaving(true);

    try {
      // Create a purchase order for each line item, since backend treats each as a separate PO row
      await Promise.all(
        validItems.map(li => 
          addPurchaseOrder({
            inventory_item: Number(li.inventory_item),
            quantity: Number(li.quantity),
            total_amount: Number(li.amount),
            status: 'Pending'
            // expectedDelivery and notes could be added to backend later
          })
        )
      );

      alert("Purchase order(s) created successfully!");
      if (onClose) onClose();
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Failed to create Purchase Orders. Check console for details.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-slate-500">Loading form data...</div>;
  }

  return (
    <form className="flex flex-col h-full" onSubmit={handleSubmit}>
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        
        {/* Supplier Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Select Supplier</h3>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Supplier *</label>
            <select 
              value={selectedSupplierId}
              onChange={(e) => {
                setSelectedSupplierId(e.target.value);
                // Reset items if supplier changes
                setLineItems([{ id: Date.now().toString(), inventory_item: "", quantity: "", amount: "" }]);
              }}
              className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
              required
            >
              <option value="">Choose a supplier...</option>
              {suppliers.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Items Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2 flex justify-between items-center">
            <span>Purchase Items</span>
            <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{lineItems.length} added</span>
          </h3>

          {!selectedSupplierId ? (
            <div className="text-sm text-amber-600 bg-amber-50 p-4 rounded-lg border border-amber-100">
              Please select a supplier above to view available items.
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-sm text-red-600 bg-red-50 p-4 rounded-lg border border-red-100">
              This supplier has no registered inventory items.
            </div>
          ) : (
            <div className="space-y-4">
              {lineItems.map((li, index) => (
                <div key={li.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-4 relative group">
                  {lineItems.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => handleRemoveLineItem(li.id)}
                      className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                  
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Item {index + 1} *</label>
                    <select 
                      value={li.inventory_item}
                      onChange={(e) => handleLineItemChange(li.id, 'inventory_item', e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
                      required
                    >
                      <option value="">Choose an item...</option>
                      {filteredItems.map(item => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Quantity *</label>
                      <input 
                        type="number" 
                        value={li.quantity}
                        onChange={(e) => handleLineItemChange(li.id, 'quantity', e.target.value)}
                        placeholder="e.g. 50" 
                        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" 
                        required 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Total Amount *</label>
                      <input 
                        type="number" 
                        step="0.01" 
                        value={li.amount}
                        onChange={(e) => handleLineItemChange(li.id, 'amount', e.target.value)}
                        placeholder="e.g. 1500.00" 
                        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" 
                        required 
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button 
                type="button"
                onClick={handleAddLineItem}
                className="w-full py-2.5 border-2 border-dashed border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:border-emerald-300 font-medium text-sm rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <Plus size={16} /> Add Another Item
              </button>
            </div>
          )}
        </div>

        {/* Extra Details */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Order Details</h3>
          
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Expected Delivery</label>
            <input 
              type="date" 
              value={expectedDelivery}
              onChange={(e) => setExpectedDelivery(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Notes</label>
            <textarea 
              rows={3} 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional notes..." 
              className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none resize-none" 
            />
          </div>
        </div>

      </div>

      {/* Form Footer */}
      <div className="flex gap-3 pt-4 border-t border-slate-100 bg-white p-6">
        <button 
          type="button" 
          onClick={onClose}
          className="flex-1 py-3 px-4 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button 
          type="submit" 
          disabled={saving || !selectedSupplierId || filteredItems.length === 0}
          className="flex-1 py-3 px-4 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-colors shadow-sm"
        >
          {saving ? "Creating PO(s)..." : "Create PO"}
        </button>
      </div>
    </form>
  );
}