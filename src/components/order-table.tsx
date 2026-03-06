"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowUpDown, ChevronUp, ChevronDown, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { Order, OrderStatus, CustomerType, PaymentMethod } from "@/types/order";
import { formatCurrency, formatDate } from "@/lib/utils";

type SortKey = "id" | "customer" | "status" | "items" | "total" | "date";
type SortDir = "asc" | "desc";

const STATUS_RANK: Record<OrderStatus, number> = {
  processing: 0,
  shipped: 1,
  delivered: 2,
  cancelled: 3,
};

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  credit_card: "Credit Card",
  bank_transfer: "Bank Transfer",
};

const selectClass =
  "h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-ring";

export function OrderTable({ orders }: { orders: Order[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [customerTypeFilter, setCustomerTypeFilter] = useState<CustomerType | "all">("all");
  const [paymentFilter, setPaymentFilter] = useState<PaymentMethod | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const router = useRouter();

  const hasActiveFilters =
    search !== "" ||
    statusFilter !== "all" ||
    customerTypeFilter !== "all" ||
    paymentFilter !== "all";

  function clearFilters() {
    setSearch("");
    setStatusFilter("all");
    setCustomerTypeFilter("all");
    setPaymentFilter("all");
    setSortKey("date");
    setSortDir("desc");
  }

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function SortIcon({ columnKey }: { columnKey: SortKey }) {
    if (sortKey !== columnKey) {
      return <ArrowUpDown className="ml-1 inline h-3.5 w-3.5 text-muted-foreground/50" />;
    }
    return sortDir === "asc" ? (
      <ChevronUp className="ml-1 inline h-3.5 w-3.5" />
    ) : (
      <ChevronDown className="ml-1 inline h-3.5 w-3.5" />
    );
  }

  const filtered = orders
    .filter((order) => {
      const q = search.toLowerCase();
      return (
        order.id.toLowerCase().includes(q) ||
        order.customer.name.toLowerCase().includes(q) ||
        order.customer.email.toLowerCase().includes(q) ||
        order.status.toLowerCase().includes(q)
      );
    })
    .filter((order) => statusFilter === "all" || order.status === statusFilter)
    .filter((order) => customerTypeFilter === "all" || order.customer.type === customerTypeFilter)
    .filter((order) => paymentFilter === "all" || order.payment.method === paymentFilter)
    .sort((a, b) => {
      let cmp = 0;
      const dir = sortDir === "asc" ? 1 : -1;

      switch (sortKey) {
        case "id":
          cmp = a.id.localeCompare(b.id);
          break;
        case "customer":
          cmp = a.customer.name.localeCompare(b.customer.name);
          break;
        case "status":
          cmp = STATUS_RANK[a.status] - STATUS_RANK[b.status];
          break;
        case "items":
          cmp = a.items.length - b.items.length;
          break;
        case "total":
          cmp = a.total - b.total;
          break;
        case "date":
          cmp = a.createdAt.localeCompare(b.createdAt);
          break;
      }

      if (cmp !== 0) return cmp * dir;
      // Tiebreaker: date descending
      return b.createdAt.localeCompare(a.createdAt);
    });

  function activeFilterSummary(): string[] {
    const parts: string[] = [];
    if (statusFilter !== "all") parts.push(`Status: ${statusFilter}`);
    if (customerTypeFilter !== "all") parts.push(`Customer: ${customerTypeFilter.toUpperCase()}`);
    if (paymentFilter !== "all") parts.push(`Payment: ${PAYMENT_LABELS[paymentFilter]}`);
    if (search) parts.push(`Search: '${search}'`);
    return parts;
  }

  return (
    <div className="space-y-4">
      {/* Search and filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 w-[220px]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as OrderStatus | "all")}
          className={selectClass}
        >
          <option value="all">All Statuses</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <select
          value={customerTypeFilter}
          onChange={(e) => setCustomerTypeFilter(e.target.value as CustomerType | "all")}
          className={selectClass}
        >
          <option value="all">All Customers</option>
          <option value="regular">Regular</option>
          <option value="vip">VIP</option>
        </select>

        <select
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value as PaymentMethod | "all")}
          className={selectClass}
        >
          <option value="all">All Payments</option>
          <option value="credit_card">Credit Card</option>
          <option value="bank_transfer">Bank Transfer</option>
        </select>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="inline-flex items-center gap-1 rounded-md border border-input px-3 h-9 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {([
                ["id", "Order ID", ""],
                ["customer", "Customer", ""],
                ["status", "Status", ""],
                ["items", "Items", ""],
                ["total", "Total", "text-right"],
                ["date", "Date", ""],
              ] as [SortKey, string, string][]).map(([key, label, className]) => (
                <TableHead key={key} className={className}>
                  <button
                    onClick={() => handleSort(key)}
                    className="inline-flex items-center hover:text-foreground transition-colors"
                  >
                    {label}
                    <SortIcon columnKey={key} />
                  </button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  <div className="text-muted-foreground">
                    No orders found.
                    {hasActiveFilters && (
                      <div className="mt-2 space-y-1">
                        <p className="text-xs">
                          Active filters: {activeFilterSummary().join(", ")}
                        </p>
                        <button
                          onClick={clearFilters}
                          className="text-xs text-primary underline hover:no-underline"
                        >
                          Clear all filters
                        </button>
                      </div>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((order) => (
                <TableRow
                  key={order.id}
                  className="cursor-pointer"
                  onClick={() => router.push(`/orders/${order.id}`)}
                >
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {order.customer.name}
                      {order.customer.type === "vip" && (
                        <Badge className="bg-purple-100 text-purple-800 border-purple-200 text-[10px] px-1.5 py-0">
                          VIP
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={order.status} />
                  </TableCell>
                  <TableCell>{order.items.length} item{order.items.length !== 1 && "s"}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(order.total)}
                    {order.discount > 0 && (
                      <span className="ml-1 text-xs text-green-600">(-{formatCurrency(order.discount)})</span>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(order.createdAt)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {orders.length} orders
      </p>
    </div>
  );
}
