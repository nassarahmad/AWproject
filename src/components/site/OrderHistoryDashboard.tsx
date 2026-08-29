import { useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { useCart, type Order, type CartItem } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";
import { MOCK_PAST_ORDERS } from "@/lib/mockOrders";
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  Search,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
  ShoppingBag,
  Copy,
  Check,
  Printer,
  ShieldCheck,
  FileText,
} from "lucide-react";

export function OrderHistoryDashboard() {
  const { orders: sessionOrders, addItem } = useCart();
  const { formatCurrency } = useCurrency();

  const [activeTab, setActiveTab] = useState<"all" | "active" | "delivered" | "returned">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [addedItemSuccess, setAddedItemSuccess] = useState<string | null>(null);
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<Order | null>(null);

  // Combine real session orders + mock orders (ensuring no duplicate IDs)
  const allOrders = useMemo(() => {
    const combined = [...sessionOrders];
    MOCK_PAST_ORDERS.forEach((mock) => {
      if (!combined.some((o) => o.id === mock.id)) {
        combined.push(mock);
      }
    });
    // Sort descending by createdAt
    return combined.sort((a, b) => b.createdAt - a.createdAt);
  }, [sessionOrders]);

  // Filter orders
  const filteredOrders = useMemo(() => {
    return allOrders.filter((o) => {
      // Tab filter
      if (
        activeTab === "active" &&
        o.status !== "placed" &&
        o.status !== "production" &&
        o.status !== "shipped"
      ) {
        return false;
      }
      if (activeTab === "delivered" && o.status !== "delivered") {
        return false;
      }
      if (activeTab === "returned" && o.status !== "return_requested" && o.status !== "returned") {
        return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesId = o.id.toLowerCase().includes(q);
        const matchesItem = o.items.some((i) => i.name.toLowerCase().includes(q));
        const matchesCarrier =
          o.tracking?.carrier.toLowerCase().includes(q) ||
          o.tracking?.number.toLowerCase().includes(q);
        return matchesId || matchesItem || matchesCarrier;
      }

      return true;
    });
  }, [allOrders, activeTab, searchQuery]);

  // Key Post-Purchase Stats
  const totalSpent = useMemo(() => allOrders.reduce((acc, o) => acc + o.total, 0), [allOrders]);
  const activeOrdersCount = useMemo(
    () => allOrders.filter((o) => ["placed", "production", "shipped"].includes(o.status)).length,
    [allOrders],
  );

  const handleCopyTracking = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedId(num);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleReorderItem = (item: CartItem) => {
    addItem({
      productId: item.productId,
      name: item.name,
      image: item.image,
      price: item.price,
      size: item.size,
      quantity: 1,
    });
    setAddedItemSuccess(item.id);
    setTimeout(() => setAddedItemSuccess(null), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Luxury Post-Purchase Membership Banner */}
      <div className="bg-gradient-to-r from-surface via-surface to-surface/80 border border-border p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
          <Sparkles className="w-48 h-48 text-primary" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-primary uppercase tracking-[0.3em] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>AimoWear Black Tier · Member Vault</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl italic text-foreground mt-1">
              Personal Order History & Logistics
            </h2>
            <p className="text-xs text-muted-foreground mt-1 max-w-xl">
              Track live garment tailoring, air shipping updates, digital authenticity receipts, and
              concierge re-order services.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t md:border-t-0 md:border-l border-border/60 pt-4 md:pt-0 md:pl-6 text-center font-mono">
            <div>
              <p className="text-[9px] text-muted-foreground uppercase tracking-widest">
                Lifetime Spend
              </p>
              <p className="font-display text-xl italic text-primary mt-0.5">
                {formatCurrency(totalSpent)}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-muted-foreground uppercase tracking-widest">
                In Transit
              </p>
              <p className="font-display text-xl italic text-foreground mt-0.5">
                {activeOrdersCount}{" "}
                <span className="text-[10px] font-sans text-emerald-400">active</span>
              </p>
            </div>
            <div>
              <p className="text-[9px] text-muted-foreground uppercase tracking-widest">
                Complimentary
              </p>
              <p className="text-xs text-amber-400 font-bold mt-1">Tailoring Guarantee</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        {/* Tab Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {(
            [
              ["all", "All Purchases"],
              ["active", "In Transit / Active"],
              ["delivered", "Delivered"],
              ["returned", "Returns & Exchanges"],
            ] as const
          ).map(([key, label]) => {
            const count = allOrders.filter((o) => {
              if (key === "active") return ["placed", "production", "shipped"].includes(o.status);
              if (key === "delivered") return o.status === "delivered";
              if (key === "returned") return ["return_requested", "returned"].includes(o.status);
              return true;
            }).length;

            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-3 py-1.5 text-[10px] uppercase font-mono tracking-widest font-bold border transition-colors whitespace-nowrap flex items-center gap-2 ${
                  activeTab === key
                    ? "bg-primary border-primary text-white"
                    : "bg-surface border-border text-muted-foreground hover:text-foreground hover:border-border/80"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded-xs ${activeTab === key ? "bg-white/20 text-white" : "bg-background text-muted-foreground"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search order ID or item..."
            className="w-full bg-surface border border-border/70 pl-9 pr-3 py-1.5 text-xs font-mono placeholder:text-muted-foreground/60 outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-surface border border-border/60 p-12 text-center space-y-4">
          <Package className="w-10 h-10 text-muted-foreground mx-auto stroke-[1.2]" />
          <div>
            <h3 className="font-display text-xl italic text-foreground">
              No matching orders found
            </h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
              You haven't placed any orders matching this category filter or search query yet.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-mono font-bold hover:brightness-110 transition-all shadow-md"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Explore Collection</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => {
            const isExpanded = expandedOrderId === order.id;
            const isShipped = order.status === "shipped";
            const isDelivered = order.status === "delivered";

            // Status timeline step calculation
            const steps = [
              { key: "placed", label: "Order Confirmed" },
              { key: "production", label: "Atelier Tailoring" },
              { key: "shipped", label: "Air Cargo Transit" },
              { key: "delivered", label: "Delivered & Inspected" },
            ];

            const currentStepIdx =
              order.status === "delivered"
                ? 3
                : order.status === "shipped"
                  ? 2
                  : order.status === "production"
                    ? 1
                    : 0;

            return (
              <div
                key={order.id}
                className="bg-surface border border-border/80 hover:border-primary/50 transition-all rounded-xs overflow-hidden shadow-xs"
              >
                {/* Order Top Summary Header */}
                <div className="p-5 sm:p-6 bg-surface/90 flex flex-wrap items-center justify-between gap-4 border-b border-border/40">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <p className="font-display text-2xl italic text-foreground">{order.id}</p>
                      <span
                        className={`text-[9px] uppercase font-mono tracking-widest font-bold px-2.5 py-0.5 rounded-xs border flex items-center gap-1.5 ${
                          isDelivered
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                            : isShipped
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse"
                              : "bg-primary/10 text-primary border-primary/30"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        <span>{order.status.replace("_", " ")}</span>
                      </span>
                    </div>

                    <p className="text-[11px] font-mono text-muted-foreground flex flex-wrap items-center gap-3">
                      <span>
                        Placed:{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span>•</span>
                      <span>
                        {order.items.length} {order.items.length === 1 ? "Item" : "Items"}
                      </span>
                      <span>•</span>
                      <span className="text-primary font-bold">{formatCurrency(order.total)}</span>
                    </p>
                  </div>

                  {/* Actions Header Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedReceiptOrder(order)}
                      className="px-3 py-1.5 bg-background border border-border hover:border-primary text-[10px] font-mono uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                    >
                      <FileText className="w-3 h-3" />
                      <span className="hidden sm:inline">Receipt</span>
                    </button>

                    <Link
                      to="/order/$id"
                      params={{ id: order.id }}
                      className="px-3 py-1.5 bg-background border border-border hover:border-primary text-[10px] font-mono uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span className="hidden sm:inline">Full Tracking</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                      className="p-1.5 bg-background border border-border hover:border-primary text-muted-foreground hover:text-foreground transition-colors"
                      title={isExpanded ? "Collapse Details" : "Expand Details"}
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Status Timeline Visual Bar */}
                <div className="px-6 py-5 bg-background/50 border-b border-border/30">
                  <div className="grid grid-cols-4 gap-2 relative">
                    {steps.map((step, idx) => {
                      const isDone = idx <= currentStepIdx;
                      return (
                        <div key={step.key} className="text-center relative z-10">
                          <div
                            className={`mx-auto w-7 h-7 rounded-full flex items-center justify-center border text-[10px] font-mono font-bold transition-all ${
                              isDone
                                ? "bg-primary border-primary text-white shadow-[0_0_10px_rgba(225,29,72,0.4)]"
                                : "bg-surface border-border text-muted-foreground/60"
                            }`}
                          >
                            {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                          </div>
                          <p
                            className={`mt-2 text-[9px] font-mono uppercase tracking-widest font-medium ${
                              isDone ? "text-foreground font-bold" : "text-muted-foreground/60"
                            }`}
                          >
                            {step.label}
                          </p>

                          {/* Connecting Bar */}
                          {idx < steps.length - 1 && (
                            <div
                              className={`absolute top-3.5 left-[calc(50%+14px)] right-[calc(-50%+14px)] h-0.5 z-0 ${
                                idx < currentStepIdx ? "bg-primary" : "bg-border/60"
                              }`}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Shipping & Delivery Quick Info Banner */}
                {order.tracking && (
                  <div className="px-6 py-3.5 bg-surface/50 flex flex-wrap items-center justify-between gap-3 text-xs font-mono border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <Truck className="w-3.5 h-3.5 text-primary" />
                      <span className="text-muted-foreground">{order.tracking.carrier}:</span>
                      <strong className="text-foreground">{order.tracking.number}</strong>
                      <button
                        type="button"
                        onClick={() => handleCopyTracking(order.tracking!.number)}
                        className="text-muted-foreground hover:text-primary transition-colors"
                        title="Copy tracking number"
                      >
                        {copiedId === order.tracking.number ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-[11px]">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span className="text-muted-foreground">Estimated Delivery:</span>
                      <span className="text-foreground font-bold">
                        {new Date(order.tracking.eta).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                )}

                {/* Items Preview List (Always visible or Expanded) */}
                <div className="p-6 space-y-4">
                  <p className="text-[9px] font-mono uppercase tracking-[0.25em] text-muted-foreground font-bold">
                    Purchased Garments ({order.items.length})
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 bg-background border border-border/50 p-3 rounded-xs group"
                      >
                        <div className="w-16 h-20 bg-surface border border-border/40 overflow-hidden shrink-0">
                          <img
                            src={item.image || "/images/garment_rack_tees.jpg"}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/images/garment_rack_tees.jpg";
                            }}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0 space-y-1 font-mono">
                          <p className="text-xs font-bold text-foreground truncate">{item.name}</p>
                          <p className="text-[10px] text-muted-foreground">
                            Size: <strong className="text-foreground">{item.size}</strong> • Qty:{" "}
                            {item.quantity}
                          </p>
                          <p className="text-xs font-bold text-primary">
                            {formatCurrency(item.price)}
                          </p>
                        </div>

                        {/* Re-order Action */}
                        <button
                          type="button"
                          onClick={() => handleReorderItem(item)}
                          className="px-2.5 py-1.5 bg-surface border border-border hover:border-primary text-[9px] uppercase font-mono tracking-wider font-bold text-muted-foreground hover:text-primary transition-colors shrink-0 flex items-center gap-1"
                          title="Buy this item again"
                        >
                          {addedItemSuccess === item.id ? (
                            <>
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Added</span>
                            </>
                          ) : (
                            <>
                              <RotateCcw className="w-3 h-3" />
                              <span>Re-order</span>
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Expanded Logistics Log & Packaging Notes */}
                  {isExpanded && (
                    <div className="pt-4 border-t border-border/40 space-y-4 animate-in fade-in duration-200">
                      {order.tracking?.updates && (
                        <div className="space-y-2">
                          <p className="text-[9px] font-mono uppercase tracking-widest text-primary font-bold">
                            Live Logistics Log & Waypoints
                          </p>
                          <div className="bg-background border border-border/60 p-3 space-y-2 text-xs font-mono">
                            {order.tracking.updates.map((upd, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-3 border-b border-border/30 last:border-0 pb-2 last:pb-0"
                              >
                                <span className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0" />
                                <div className="flex-1 space-y-0.5">
                                  <p className="text-foreground font-bold">{upd.label}</p>
                                  <p className="text-[10px] text-muted-foreground">
                                    {upd.location} • {new Date(upd.at).toLocaleString()}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="p-3 bg-primary/5 border border-primary/20 text-[11px] font-mono text-muted-foreground flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-primary shrink-0" />
                        <span>
                          <strong>Luxury Packaging Guarantee:</strong> Delivered in AimoWear
                          signature matte black linen box with wax seal, organic lavender care
                          sachet, and personalized member certificate.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Printable / Digital Receipt Modal */}
      {selectedReceiptOrder && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSelectedReceiptOrder(null)}
              className="absolute top-4 right-4 text-xs font-mono text-muted-foreground hover:text-foreground"
            >
              ✕ CLOSE
            </button>

            <div className="text-center border-b border-border/60 pb-4">
              <h3 className="font-display text-2xl tracking-wider">AimoWear Studio</h3>
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mt-1">
                Official Digital Purchase Receipt
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-border/30 pb-2">
                <span className="text-muted-foreground">Receipt Number:</span>
                <span className="font-bold">{selectedReceiptOrder.id}</span>
              </div>
              <div className="flex justify-between border-b border-border/30 pb-2">
                <span className="text-muted-foreground">Date:</span>
                <span>{new Date(selectedReceiptOrder.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between border-b border-border/30 pb-2">
                <span className="text-muted-foreground">Payment Method:</span>
                <span className="uppercase">{selectedReceiptOrder.paymentMethod}</span>
              </div>
              {selectedReceiptOrder.paymentNote && (
                <div className="text-[10px] text-muted-foreground bg-background p-2 border border-border/40">
                  {selectedReceiptOrder.paymentNote}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                Purchased Items
              </p>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedReceiptOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-xs font-mono border-b border-border/20 pb-1"
                  >
                    <span>
                      {item.name} ({item.size}) x{item.quantity}
                    </span>
                    <span className="font-bold">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-3 space-y-1 text-xs font-mono text-right">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal:</span>
                <span>{formatCurrency(selectedReceiptOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Air Freight Shipping:</span>
                <span>
                  {selectedReceiptOrder.shipping === 0
                    ? "FREE"
                    : formatCurrency(selectedReceiptOrder.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-primary pt-1 border-t border-border/40">
                <span>Total Paid:</span>
                <span>{formatCurrency(selectedReceiptOrder.total)}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 bg-primary text-white py-3 text-xs uppercase font-mono tracking-widest font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
