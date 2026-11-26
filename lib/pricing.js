import { site } from "@/lib/site";

export function getZone(id) {
  return site.delivery.zones.find((zone) => zone.id === id) ?? null;
}

export function getPayment(id) {
  return site.payments.find((payment) => payment.id === id) ?? null;
}

/**
 * Works out the order total. Used by the cart and checkout pages, and
 * again on the server so the customer can never change the price.
 * lines: [{ price, qty }]
 */
export function calculateTotals(lines, zoneId) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0);
  const zone = getZone(zoneId);
  const freeOver = site.delivery.freeOver;
  const freeDelivery = freeOver > 0 && subtotal >= freeOver;
  const delivery = !zone || itemCount === 0 || freeDelivery ? 0 : zone.fee;

  return { subtotal, delivery, total: subtotal + delivery, itemCount, freeDelivery };
}

// How much more to spend to get free delivery (null if there's no offer)
export function amountUntilFreeDelivery(subtotal) {
  const freeOver = site.delivery.freeOver;
  if (!freeOver) return null;
  return Math.max(0, freeOver - subtotal);
}

export function lowestDeliveryFee() {
  return Math.min(...site.delivery.zones.map((zone) => zone.fee));
}
