"use client";

import { useState } from "react";
import InventoryHeader from "../../inventory/components/InventoryHeader";
import SearchBar from "../../inventory/components/SearchBar";
import FilterBar from "../../inventory/components/FilterBar";
import InventoryTable from "../../inventory/components/InventoryTable";
import AddItemModal from "../../inventory/components/AddItemModal";
import LoadingSkeleton from "../../inventory/components/LoadingSkeleton";
import EmptyState from "../../inventory/components/EmptyState";
import StatusBadge from "../../inventory/components/StatusBadge";
import useInventory from "../../inventory/hooks/useInventory";

const columns = [
  { key: "name", label: "Item" },
  { key: "sku", label: "SKU" },
  { key: "category", label: "Category" },
  { key: "current_stock", label: "Stock" },
  { key: "status", label: "Status" },
];

export default function InventoryPage() {
  const [openModal, setOpenModal] = useState(false);
  const { items, loading, error } = useInventory();

  const formattedData = items.map((item) => ({
    ...item,
    status: (
      <StatusBadge
        status={
          Number(item.current_stock) <= Number(item.reorder_level)
            ? "Low Stock"
            : "In Stock"
        }
      />
    ),
  }));

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      <InventoryHeader onAddItem={() => setOpenModal(true)} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        <div className="card-light rounded-2xl p-5 border border-[var(--color-border)]">
          <p className="text-sm text-gray-500">Total Items</p>
          <h2 className="text-3xl font-semibold mt-3">{items.length}</h2>
        </div>

        <div className="card-light rounded-2xl p-5 border border-[var(--color-border)]">
          <p className="text-sm text-gray-500">Low Stock Items</p>
          <h2 className="text-3xl font-semibold mt-3 text-orange-500">
            {
              items.filter(
                (item) => Number(item.current_stock) <= Number(item.reorder_level)
              ).length
            }
          </h2>
        </div>

        <div className="card-light rounded-2xl p-5 border border-[var(--color-border)]">
          <p className="text-sm text-gray-500">Active Suppliers</p>
          <h2 className="text-3xl font-semibold mt-3 text-blue-500">
            {new Set(items.map(i => i.supplier?.id).filter(Boolean)).size}
          </h2>
        </div>
      </div>

      <div className="card-light rounded-2xl p-6 mt-6 border border-[var(--color-border)] flex-1">
        <div className="flex flex-col lg:flex-row gap-4 justify-between">
          <SearchBar />
          <FilterBar />
        </div>

        <div className="mt-6">
          {loading ? (
            <LoadingSkeleton />
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : formattedData.length === 0 ? (
            <EmptyState
              title="No Inventory Data"
              subtitle="Add inventory items to see them here"
            />
          ) : (
            <InventoryTable columns={columns} data={formattedData} />
          )}
        </div>
      </div>

      <AddItemModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onItemAdded={() => window.location.reload()}
      />
    </div>
  );
}
