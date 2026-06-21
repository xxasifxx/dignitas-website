import { formatPrice, type Service } from "@/data/catalog";

export function PriceTag({ price, className = "" }: { price: Service["price"]; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary ${className}`}>
      {formatPrice(price)}
    </span>
  );
}
