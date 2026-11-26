// Small pieces used wherever books are shown.
import { formatPrice } from "@/lib/format";
import { getCondition } from "@/lib/books";

export function Price({ price, originalPrice, size = "md" }) {
  const showOriginal = originalPrice && originalPrice > price;
  return (
    <p className={`price price--${size}`}>
      <span className="price__now">{formatPrice(price)}</span>
      {showOriginal && (
        <s className="price__was">
          <span className="visually-hidden">Originally </span>
          {formatPrice(originalPrice)}
        </s>
      )}
    </p>
  );
}

export function ConditionLabel({ id }) {
  const condition = getCondition(id);
  return <span className={`condition condition--${condition.id}`}>{condition.label}</span>;
}
