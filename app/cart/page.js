import CartView from "@/components/CartView";

export const metadata = {
  title: "Your cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Your cart</h1>
      </header>
      <CartView />
    </div>
  );
}
