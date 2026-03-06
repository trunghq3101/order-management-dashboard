import { orders } from "@/data/orders";
import { OrderTable } from "@/components/order-table";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Order Management</h1>
          <p className="mt-1 text-muted-foreground">
            View and manage all customer orders
          </p>
        </div>
        <OrderTable orders={orders} />
      </div>
    </main>
  );
}
