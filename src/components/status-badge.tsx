"use client";

import { Badge } from "@/components/ui/badge";
import { OrderStatus } from "@/types/order";

const statusConfig: Record<OrderStatus, { label: string; className: string }> = {
  processing: { label: "Processing", className: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  shipped: { label: "Shipped", className: "bg-blue-100 text-blue-800 border-blue-200" },
  delivered: { label: "Delivered", className: "bg-green-100 text-green-800 border-green-200" },
  cancelled: { label: "Cancelled", className: "bg-red-100 text-red-800 border-red-200" },
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const config = statusConfig[status];
  return <Badge className={config.className}>{config.label}</Badge>;
}
