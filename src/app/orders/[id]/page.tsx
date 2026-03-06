import { notFound } from "next/navigation";
import { getOrderById, orders } from "@/data/orders";
import { OrderDetailClient } from "@/components/order-detail-client";
import logger from "@/lib/logger";

export function generateStaticParams() {
  return orders.map((order) => ({ id: order.id }));
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = getOrderById(params.id);

  if (!order) {
    logger.warn({ orderId: params.id }, "Order not found");
    notFound();
  }

  return <OrderDetailClient order={order} />;
}
