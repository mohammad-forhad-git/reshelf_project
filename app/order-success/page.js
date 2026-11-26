import { Suspense } from "react";
import OrderSuccess from "@/components/OrderSuccess";

export const metadata = {
  title: "Order placed",
  robots: { index: false },
};

export default function OrderSuccessPage() {
  return (
    <div className="container">
      <Suspense fallback={<p className="loading">Loading your order…</p>}>
        <OrderSuccess />
      </Suspense>
    </div>
  );
}
