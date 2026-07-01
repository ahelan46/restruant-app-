"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Tag,
  ChevronRight,
  MapPin,
  CreditCard,
  Bike,
  Clock,
  CheckCircle2,
  Star,
  Sparkles,
  Navigation,
} from "lucide-react";
import { useCart } from "../../components/dashboard/CartContext";
import CustomerTableSelector from "../../components/customer/shared/CustomerTableSelector";
import ReservationModal from "../../components/customer/ReservationModal";
import { httpClient } from "../../lib/authService";

const DELIVERY_FEE = 29;
const TAX_RATE = 0.05;
const FREE_DELIVERY_THRESHOLD = 499;

type DeliveryMode = "delivery" | "pickup" | "dine_in";

const RECOMMENDED = [
  {
    id: "c8f38efd-b62f-4705-95be-02fe8340878f",
    name: "Classic Cheeseburger",
    restaurant: "Burger King",
    rating: 4.5,
    price: 249,
    tag: "Popular",
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "156bcb5a-7e48-45be-88e7-ff4c58f5486e",
    name: "Margherita Pizza",
    restaurant: "Pizza Studio",
    rating: 4.5,
    price: 249,
    tag: "Popular",
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "5a5598ca-f977-41f9-8582-f9683d91da2b",
    name: "Chicken Biryani",
    restaurant: "Behrouz Biryani",
    rating: 4.8,
    price: 349,
    tag: "Top rated",
    imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "1ede1283-fa02-4098-b329-4121a44bcf2c",
    name: "Chocolate Truffle Cake",
    restaurant: "Theobroma",
    rating: 4.7,
    price: 550,
    tag: "Must try",
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "34edfa2a-6833-4ecd-a5e7-ff0890d71d93",
    name: "Paneer Tikka",
    restaurant: "Punjab Grill",
    rating: 4.4,
    price: 279,
    tag: "Trending",
    imageUrl: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "8f30f5ab-38d9-416e-ab7a-66cffd10c021",
    name: "Masala Dosa",
    restaurant: "Saravana Bhavan",
    rating: 4.6,
    price: 129,
    tag: "Value pick",
    imageUrl: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=400&q=80",
  },
];

function QuantityStepper({
  quantity,
  onDecrement,
  onIncrement,
}: {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-gray-700 bg-gray-800 p-1 shadow-inner">
      <button
        onClick={onDecrement}
        className="flex h-6 w-6 items-center justify-center rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-all"
        aria-label="Decrease quantity"
      >
        <Minus className="h-3 w-3" strokeWidth={2.5} />
      </button>
      <span className="w-6 text-center text-sm font-bold text-white">
        {quantity}
      </span>
      <button
        onClick={onIncrement}
        className="flex h-6 w-6 items-center justify-center rounded-full text-gray-400 hover:bg-amber-500 hover:text-gray-900 transition-all"
        aria-label="Increase quantity"
      >
        <Plus className="h-3 w-3" strokeWidth={2.5} />
      </button>
    </div>
  );
}

function RecommendedCard({ item }: { item: (typeof RECOMMENDED)[number] }) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const inCart = cartItems.find((c) => c.id === item.id);

  return (
    <div className="group flex flex-col rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden hover:border-gray-700 hover:shadow-lg transition-all duration-300">
      <div className="relative h-32 w-full overflow-hidden bg-gray-800">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60" />
        <span className="absolute left-2 top-2 rounded-lg bg-black/60 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-md uppercase tracking-wider">
          {item.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 z-10 -mt-6 bg-gradient-to-t from-gray-900 via-gray-900">
        <p className="text-sm font-bold text-white line-clamp-1">{item.name}</p>
        <p className="mt-0.5 text-xs text-gray-400 line-clamp-1">{item.restaurant}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1 mb-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" strokeWidth={0} />
              <span className="text-xs font-bold text-gray-300">{item.rating}</span>
            </div>
            <p className="text-sm font-bold text-amber-500">₹{item.price}</p>
          </div>
          {inCart ? (
            <QuantityStepper
              quantity={inCart.quantity}
              onDecrement={() => updateQuantity(item.id, inCart.quantity - 1)}
              onIncrement={() => updateQuantity(item.id, inCart.quantity + 1)}
            />
          ) : (
            <button
              onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, restaurant: item.restaurant, image: item.imageUrl })}
              className="flex h-8 items-center gap-1 rounded-full bg-white/10 px-3 text-xs font-bold text-white hover:bg-amber-500 hover:text-gray-950 transition-all backdrop-blur-md border border-white/5"
            >
              <Plus className="h-3 w-3" strokeWidth={3} />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function CouponInput() {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState("");

  const handleApply = () => {
    if (!code.trim()) return;
    if (code.toUpperCase() === "SAVE10") {
      setApplied(true);
      setError("");
    } else {
      setError("Invalid coupon code");
      setApplied(false);
    }
  };

  return (
    <div className="p-1 rounded-xl bg-gray-800/50 border border-gray-700/50 backdrop-blur-sm">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" strokeWidth={1.5} />
          <input
            value={code}
            onChange={(e) => { setCode(e.target.value); setError(""); setApplied(false); }}
            placeholder="Enter coupon code"
            className="h-11 w-full rounded-lg bg-transparent pl-10 pr-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 uppercase font-mono tracking-wider"
            aria-label="Coupon code"
          />
        </div>
        <button
          onClick={handleApply}
          disabled={applied}
          className="h-11 rounded-lg bg-gray-700 px-5 text-sm font-bold text-white hover:bg-gray-600 transition-all disabled:opacity-50 shadow-sm"
        >
          {applied ? "Applied" : "Apply"}
        </button>
      </div>
      {applied && (
        <p className="mt-2 flex items-center gap-1.5 px-2 text-xs font-bold text-green-400">
          <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
          SAVE10 applied — 10% off
        </p>
      )}
      {error && <p className="mt-2 px-2 text-xs font-bold text-red-400">{error}</p>}
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-gray-800 bg-gray-900/50 py-20 text-center backdrop-blur-md shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none" />
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-800/80 shadow-inner border border-gray-700">
        <ShoppingBag className="h-10 w-10 text-gray-400" strokeWidth={1.5} />
      </div>
      <h2 className="text-2xl font-serif font-bold text-white">Your cart feels light</h2>
      <p className="mt-2 text-gray-400 max-w-sm">Add some delicious items from our menu to get your order started.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-500 px-8 py-3.5 text-sm font-bold text-gray-950 hover:bg-amber-400 transition-all shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5"
      >
        Browse menu
        <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
      </Link>
    </div>
  );
}

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("delivery");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [instructions, setInstructions] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [dineInTime, setDineInTime] = useState("19:00");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [reservationData, setReservationData] = useState<any>(null);
  const [isLocating, setIsLocating] = useState(false);
  const router = useRouter();

  const TIME_OPTIONS = ["12:00", "12:30", "13:00", "13:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }
    
    setIsLocating(true);
    toast.loading("Finding your location...", { id: "locate" });
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          
          if (data && data.display_name) {
            setAddress(data.display_name);
            toast.success("Location updated!", { id: "locate" });
          } else {
            setAddress(`Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
            toast.success("Location updated using coordinates", { id: "locate" });
          }
        } catch (err) {
          toast.error("Failed to get address from coordinates", { id: "locate" });
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        toast.error("Could not get your location. Please check permissions.", { id: "locate" });
        setIsLocating(false);
      },
      { timeout: 10000 }
    );
  };

  // Load pre-selected table if any
  React.useEffect(() => {
    const saved = localStorage.getItem('customer_selected_dine_in_table');
    if (saved) {
      setTableNumber(saved);
      setDeliveryMode("dine_in");
    }
  }, []);

  const subtotal = cartTotal;
  const deliveryFee = deliveryMode === "pickup" ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = subtotal + deliveryFee + tax;
  const savings = deliveryMode === "delivery" && subtotal >= FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
  const cartIds = new Set(cartItems.map((i) => i.id));
  const suggestions = RECOMMENDED.filter((r) => !cartIds.has(r.id));

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    
    // Simulate order placement delay
    setTimeout(async () => {
      try {
        if (deliveryMode === 'dine_in') {
          // Mock validation logic for table availability as requested
          if (dineInTime === "19:30") {
            toast.error(`Table ${tableNumber} is already booked for ${dineInTime}. Please choose another time.`, {
              style: { background: '#7F1D1D', color: '#FECACA' }
            });
            setIsProcessing(false);
            return;
          }
        }

        const orderId = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        let orderTypeStr = 'DELIVERY';
        if (deliveryMode === 'dine_in') orderTypeStr = 'DINE_IN';
        if (deliveryMode === 'pickup') orderTypeStr = 'TAKEAWAY';

        const payload = {
          order_type: orderTypeStr,
          delivery_address: deliveryMode === 'delivery' ? address : undefined,
          phone_number: phone,
          items: cartItems.map(item => {
             const isReal = item.id.includes('-') && item.id.length > 20;
             return {
                 menu_item: isReal ? item.id : '9a26d36c-3739-48bc-be2a-2a181b2ee0e1', 
                 quantity: item.quantity,
                 unit_price: item.price,
                 notes: isReal ? instructions : `MOCK_ITEM:${item.name}${instructions ? ' | ' + instructions : ''}`
             };
          })
        };

        const res = await httpClient.post('/api/orders/', payload);

        toast.success(`Order ${orderId} placed successfully!`, {
          style: { background: '#10B981', color: '#fff', fontWeight: 'bold' }
        });
        
        clearCart();
        setIsProcessing(false);
        router.push('/');
      } catch (error) {
        toast.error("Failed to place order.");
        setIsProcessing(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gray-950 font-sans pb-24 selection:bg-amber-500/30">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in-up">

        {/* Header */}
        <div className="flex items-center justify-between mb-8 relative z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 border border-gray-800 text-gray-300 hover:text-white hover:bg-gray-800 transition-all shadow-sm"
              aria-label="Go back"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            <div>
              <h1 className="text-3xl font-serif font-bold text-white tracking-tight">Your Cart</h1>
              <p className="text-sm font-medium text-gray-400 mt-1">
                {cartItems.reduce((t, i) => t + i.quantity, 0)} item{cartItems.reduce((t, i) => t + i.quantity, 0) !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-red-400 bg-red-400/10 hover:bg-red-400/20 transition-all"
            >
              <Trash2 className="h-4 w-4" strokeWidth={2} />
              Clear
            </button>
          )}
        </div>

        {/* Empty state */}
        {cartItems.length === 0 && <EmptyCart />}

        {/* Cart + summary grid */}
        {cartItems.length > 0 && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">

            {/* Left column */}
            <div className="space-y-6">

              {/* Fulfillment */}
              <div className="rounded-3xl border border-gray-800 bg-gray-900/40 p-6 backdrop-blur-xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full" />
                <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <MapPin size={16} className="text-amber-500" /> Fulfillment
                </h3>

                <div className="flex p-1 bg-gray-950 rounded-xl border border-gray-800/60 shadow-inner">
                  {(["delivery", "pickup", "dine_in"] as DeliveryMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setDeliveryMode(mode)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-lg text-sm font-bold transition-all duration-300 ${deliveryMode === mode
                          ? "bg-gray-800 text-white shadow-md border border-gray-700"
                          : "text-gray-500 hover:text-gray-300"
                        }`}
                    >
                      {mode === "delivery" && <Bike className="h-4 w-4" strokeWidth={2} />}
                      {mode === "pickup" && <ShoppingBag className="h-4 w-4" strokeWidth={2} />}
                      {mode === "dine_in" && <MapPin className="h-4 w-4" strokeWidth={2} />}
                      {mode === "delivery" ? "Delivery" : mode === "pickup" ? "Takeaway" : "Dine In"}
                    </button>
                  ))}
                </div>

                {deliveryMode === "delivery" && (
                  <div className="mt-5 rounded-2xl border border-gray-800 bg-gray-950/50 p-4 relative z-10 transition-all">
                    <div className="flex flex-col gap-4">
                      
                      {/* Address Input */}
                      <div className="flex items-start gap-3 w-full">
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 mt-1">
                          <MapPin className="h-4 w-4 text-blue-400" strokeWidth={2} />
                        </div>
                        <div className="flex-1 w-full relative">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Delivery Address</label>
                          <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Enter your full address..."
                            rows={2}
                            className="w-full bg-gray-900 border border-gray-800 rounded-xl px-3 py-2 text-sm font-medium text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none resize-none transition-all shadow-inner"
                          />
                        </div>
                        <button 
                          onClick={handleLocateMe}
                          disabled={isLocating}
                          className="flex shrink-0 items-center justify-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 bg-blue-500/10 px-3 py-2 mt-6 rounded-lg transition-colors disabled:opacity-50"
                        >
                          <Navigation className={`w-3 h-3 ${isLocating ? 'animate-pulse' : ''}`} strokeWidth={2.5} />
                          Locate
                        </button>
                      </div>

                      {/* Phone Input */}
                      <div className="flex items-start gap-3 w-full">
                        <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                          <span className="text-green-400 text-sm font-bold">📞</span>
                        </div>
                        <div className="flex-1 w-full">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Phone Number</label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Enter your phone number..."
                            className="w-full bg-gray-900 border border-gray-800 rounded-xl px-3 py-2 text-sm font-medium text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all shadow-inner"
                          />
                        </div>
                      </div>

                      <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-gray-500 pl-11">
                        <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                        Est. delivery: <span className="text-gray-300">25–35 min</span>
                      </div>
                    </div>
                  </div>
                )}

                {deliveryMode === "pickup" && (
                  <div className="mt-5 rounded-2xl border border-gray-800 bg-gray-950/50 p-4 relative z-10 transition-all">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4 text-amber-400" strokeWidth={2} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Pickup Location</p>
                        <p className="text-sm font-medium text-gray-200 line-clamp-2">123 Main Street, Phase 1, Chennai 600001</p>
                        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                          <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                          Est. pickup: <span className="text-gray-300">15–20 min</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {deliveryMode === "dine_in" && (
                  <div className="mt-5 rounded-2xl border border-gray-800 bg-gray-950/50 p-5 relative z-10 animate-fade-in">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4 text-emerald-400" strokeWidth={2} />
                      </div>
                      <div>
                        <label className="text-sm font-bold text-gray-200 block">Select your table</label>
                        <p className="text-xs text-gray-500">Pick an available table from the floor map below.</p>
                      </div>
                    </div>

                    <CustomerTableSelector
                      selectedTable={tableNumber}
                      onSelectTable={setTableNumber}
                    />

                    {tableNumber && (
                      <div className="mt-6 pt-5 border-t border-gray-800 flex gap-3 animate-fade-in-up">
                        <button
                          onClick={() => setTableNumber("")}
                          className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-colors border border-gray-700"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => setShowReservationModal(true)}
                          className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2"
                        >
                          {reservationData ? "Edit Booking" : "Book Table"}
                        </button>
                      </div>
                    )}

                    {reservationData && (
                      <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Table {tableNumber} booked for {reservationData.date} at {reservationData.time}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <ReservationModal
                isOpen={showReservationModal}
                onClose={() => setShowReservationModal(false)}
                tableNumber={tableNumber}
                onConfirm={(data) => {
                  setReservationData(data);
                }}
              />

              {/* Items List */}
              <div className="rounded-3xl border border-gray-800 bg-gray-900/40 p-6 backdrop-blur-xl shadow-xl relative">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <ShoppingBag size={16} className="text-amber-500" /> Your Items
                </h3>

                <ul className="space-y-4">
                  {cartItems.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 bg-gray-950/50 p-3 rounded-2xl border border-gray-800/60 hover:border-gray-700 transition-colors">
                      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-800 overflow-hidden shadow-inner">
                        {item.image ? (
                          <Image src={item.image} alt={item.name} width={64} height={64} className="h-full w-full object-cover" />
                        ) : (
                          <ShoppingBag className="h-6 w-6 text-gray-500" strokeWidth={1.5} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-bold text-white truncate">{item.name}</p>
                        {item.restaurant && <p className="text-xs font-medium text-gray-500 truncate">{item.restaurant}</p>}
                        <p className="mt-1 text-sm font-bold text-amber-500">₹{item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <QuantityStepper
                          quantity={item.quantity}
                          onDecrement={() => updateQuantity(item.id, item.quantity - 1)}
                          onIncrement={() => updateQuantity(item.id, item.quantity + 1)}
                        />
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Special instructions */}
              <div className="rounded-3xl border border-gray-800 bg-gray-900/40 p-6 backdrop-blur-xl shadow-xl">
                <label htmlFor="instructions" className="mb-3 block text-sm font-bold uppercase tracking-widest text-gray-400">
                  Kitchen Instructions
                </label>
                <textarea
                  id="instructions"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="E.g. Make it extra spicy, dressing on the side..."
                  rows={3}
                  className="w-full rounded-xl bg-gray-950 border border-gray-800 resize-none p-4 text-sm font-medium text-white placeholder:text-gray-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all shadow-inner"
                />
              </div>
            </div>

            {/* Right column: order summary */}
            <div className="space-y-6">
              <div className="rounded-3xl border border-gray-800 bg-gray-900/60 p-6 backdrop-blur-2xl shadow-2xl lg:sticky lg:top-8 relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 blur-[60px] rounded-full pointer-events-none" />

                <h3 className="mb-6 text-lg font-serif font-bold text-white">Order Summary</h3>

                <CouponInput />

                {deliveryMode === "delivery" && subtotal < FREE_DELIVERY_THRESHOLD && (
                  <div className="mt-6 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/10 border border-amber-500/20 p-4 relative overflow-hidden">
                    <p className="text-sm font-bold text-amber-500 mb-2">
                      Add ₹{(FREE_DELIVERY_THRESHOLD - subtotal).toFixed(0)} more for free delivery
                    </p>
                    <div className="h-1.5 w-full rounded-full bg-gray-800 overflow-hidden shadow-inner">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-700 ease-out"
                        style={{ width: `${Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-sm font-medium text-gray-400">
                    <span>Subtotal</span><span className="text-white">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-gray-400">
                    <span>Delivery fee</span>
                    <span className={deliveryFee === 0 ? "text-green-400 font-bold" : "text-white"}>
                      {deliveryFee === 0 ? (deliveryMode === "pickup" ? "Free (Pickup)" : "Free") : `₹${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-gray-400">
                    <span>Tax (5%)</span><span className="text-white">₹{tax.toFixed(2)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-sm font-bold text-green-400">
                      <span>You save</span><span>−₹{savings.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-gray-800 pt-4 text-xl font-black text-white">
                    <span>Total</span><span className="text-amber-500">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-gray-800 bg-gray-950/50 py-3 text-center">
                  <CreditCard className="h-4 w-4 shrink-0 text-gray-500" strokeWidth={2} />
                  <p className="text-xs font-bold text-gray-400">Payment collected at checkout</p>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing || (deliveryMode === 'dine_in' && (!tableNumber || !reservationData))}
                  className={`mt-6 relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-4 text-base font-bold text-gray-950 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] disabled:opacity-50 disabled:cursor-not-allowed group`}
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="relative z-10 flex items-center gap-2">
                    {isProcessing ? (
                      "Processing Order..."
                    ) : (
                      <>
                        Place order · ₹{total.toFixed(2)}
                        <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Recommended dishes */}
        <section className="mt-12 rounded-3xl border border-gray-800 bg-gray-900/30 p-8 backdrop-blur-md">
          <div className="mb-6 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" strokeWidth={2} />
              <h2 className="text-lg font-serif font-bold text-white tracking-tight">
                {cartItems.length === 0 ? "Popular choices" : "Complete your meal"}
              </h2>
            </div>
            <Link href="/" className="text-sm font-bold text-amber-500 hover:text-amber-400 transition-colors">
              See menu
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {(cartItems.length === 0 ? RECOMMENDED.slice(0, 4) : suggestions.slice(0, 4)).map((item) => (
              <RecommendedCard key={item.id} item={item} />
            ))}
            {cartItems.length > 0 && suggestions.length === 0 && (
              <div className="col-span-full py-8 text-center text-sm font-bold text-gray-500">
                You&apos;ve added all our top picks — nice taste!
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
