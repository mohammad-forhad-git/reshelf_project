import WishlistView from "@/components/WishlistView";

export const metadata = {
  title: "Your wishlist",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Your wishlist</h1>
        <p>Books you&rsquo;ve saved on this device. Used books are often single copies, so don&rsquo;t wait too long.</p>
      </header>
      <WishlistView />
    </div>
  );
}
