"use client";

import React, { useState } from "react";
import { 
  Bell, 
  UtensilsCrossed, 
  Printer,
  X
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";
import { toast } from "react-hot-toast";
import { usePOS } from "../../components/shared/POSContext";

export default function WaiterRequestsPage() {
  const { data: fetchedTables, loading, mutate } = usePolling<any[]>('/api/tables/', 20000);
  const { data: fetchedOrders } = usePolling<any[]>('/api/orders/', 20000);
  const pendingBillTables = fetchedTables?.filter(t => t.status === 'billing_pending') || [];

  const [billModalOpen, setBillModalOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState<any>(null);

  const activeOrderForTable = fetchedOrders?.find(o => 
    o.table?.toString() === selectedTable?.id?.toString() && 
    (o.status === 'OPEN' || o.status === 'HELD')
  );

  const { orders: waiterOrders } = usePOS();

  // Try to find the order in the local waiter context to match what the waiter generated
  const localWaiterOrder = selectedTable ? waiterOrders.find(o => o.tableNumber === `T${selectedTable.table_number}`) : null;

  const displayOrder = activeOrderForTable || (localWaiterOrder ? {
    grand_total: localWaiterOrder.items.reduce((sum: number, item: any) => sum + item.price, 0),
    items: localWaiterOrder.items.map((item: any) => ({
      id: item.id,
      quantity: 1, // Mock data items don't have quantity, they are flat, but we can assume 1
      price: item.price,
      name: item.name
    }))
  } : null);

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-600/20 to-orange-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-rose-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10">
          <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300 flex items-center gap-3">
            <Bell className="text-rose-400 h-8 w-8" />
            Waiter Requests
          </h2>
          <p className="text-rose-400/80 font-medium mt-2 text-lg">Process incoming bill requests from the dining floor.</p>
        </div>
      </div>

      {loading && <div className="py-10 text-center"><p className="text-slate-400 font-medium animate-pulse">Syncing floor data...</p></div>}
      
      {/* Requests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {pendingBillTables.map(t => (
          <div key={t.id} className="bg-rose-500/10 border border-rose-500/30 backdrop-blur-md rounded-3xl p-6 flex flex-col justify-between shadow-[0_0_20px_rgba(244,63,94,0.15)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-[30px]"></div>
            
            <div className="flex items-start gap-4 text-white relative z-10 mb-6">
              <div className="p-4 bg-rose-500/20 text-rose-400 rounded-2xl border border-rose-500/30 shadow-inner">
                <UtensilsCrossed size={32} />
              </div>
              <div>
                <h4 className="font-black text-2xl tracking-tight">Table {t.table_number}</h4>
                <span className="inline-block px-3 py-1 bg-rose-500/20 text-rose-300 text-xs font-bold rounded-md uppercase tracking-wider mt-2 border border-rose-500/30">
                  Bill Requested
                </span>
              </div>
            </div>
            
            <p className="text-sm font-medium text-rose-200/80 mb-6 relative z-10">
              The customer at Table {t.table_number} has finished dining and the waiter has requested the final bill for processing.
            </p>
            
            <button 
              onClick={() => {
                setSelectedTable(t);
                setBillModalOpen(true);
              }}
              className="relative z-10 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-white px-6 py-4 rounded-xl text-sm font-bold shadow-[0_0_15px_rgba(244,63,94,0.4)] transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 w-full"
            >
              <Printer className="h-5 w-5" /> Generate & Print Bill
            </button>
          </div>
        ))}
      </div>

      {!loading && pendingBillTables.length === 0 && (
        <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-500 bg-slate-900/40 rounded-3xl border border-dashed border-white/10">
          <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <Bell className="h-10 w-10 text-slate-600 opacity-50" />
          </div>
          <p className="font-bold text-2xl tracking-wide text-white mb-2">No Active Requests</p>
          <p className="text-slate-500 text-lg">All caught up! Waiters haven't requested any bills yet.</p>
        </div>
      )}

      {/* Bill Modal (Mock implementation) */}
      {billModalOpen && selectedTable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white text-slate-900 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl relative animate-fade-in-up">
            <button 
              onClick={() => setBillModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="p-8 text-center border-b border-dashed border-slate-300">
              <h2 className="text-2xl font-black mb-1">Pinesphere</h2>
              <p className="text-slate-500 text-sm">POS Terminal Receipt</p>
              <div className="mt-6 text-left">
                <p><strong>Table:</strong> {selectedTable.table_number}</p>
                <p><strong>Status:</strong> Bill Requested</p>
                <p><strong>Time:</strong> {new Date().toLocaleTimeString()}</p>
              </div>
            </div>
            <div className="p-8 bg-slate-50">
              {displayOrder ? (
                <>
                  <div className="mb-6 space-y-3 max-h-48 overflow-y-auto custom-scrollbar-light">
                    {displayOrder.items?.map((item: any, i: number) => {
                      const name = item.menu_item?.name || item.name || `Item #${i+1}`;
                      const qty = item.quantity || 1;
                      const price = item.price || item.menu_item?.price || 0;
                      return (
                        <div key={item.id || i} className="flex justify-between text-sm text-slate-600">
                          <span>{qty}x {name}</span>
                          <span className="font-semibold text-slate-800">₹{(qty * price).toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between items-center mb-6 text-xl font-black text-slate-900 pt-4 border-t border-dashed border-slate-300">
                    <span>Total Amount</span>
                    <span>₹{displayOrder.grand_total.toFixed(2)}</span>
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-500 italic mb-4 text-center">Fetching bill details from server...</p>
              )}
              <button 
                onClick={() => {
                  toast.success(`Bill printed for Table ${selectedTable.table_number}`);
                  setTimeout(() => {
                    setBillModalOpen(false);
                  }, 1500);
                }}
                className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-rose-600/20"
              >
                <Printer className="h-5 w-5" /> Print Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
