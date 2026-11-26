import CheckoutForm from "@/components/CheckoutForm";

export const metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Checkout</h1>
        <p>No account needed. We&rsquo;ll call you to confirm your order before we send it.</p>
      </header>
      <CheckoutForm />
    </div>
  );
}
