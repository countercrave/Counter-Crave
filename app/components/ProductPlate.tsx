import Image from "next/image";
import type { ReactNode } from "react";

export function ProductPlate({
  src,
  alt,
  size = "md",
  priority = false,
  children,
}: {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`plate plate-${size}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={size === "xl" ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"}
        priority={priority}
        referrerPolicy="no-referrer"
      />
      {children}
    </div>
  );
}

export function SpecStrip({ items, label }: { items: string[]; label?: string }) {
  const visible = items.filter(Boolean);
  if (!visible.length) return null;
  return (
    <ul className="spec-strip" aria-label={label ?? "Key specifications"}>
      {visible.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function BuyButton({ href, small = false, label = "Buy Now" }: { href: string; small?: boolean; label?: string }) {
  const amazon = href.includes("amazon.com");
  return (
    <a
      className={`buy-button${small ? " buy-button-small" : ""}`}
      href={href}
      target="_blank"
      rel={amazon ? "sponsored nofollow noopener" : "noopener"}
    >
      {label}
      <span aria-hidden="true">→</span>
    </a>
  );
}

export function ProsCons({ pros, cons, compact = false }: { pros: string[]; cons: string[]; compact?: boolean }) {
  if (pros.length === 0 && cons.length === 0) return null;
  const single = pros.length === 0 || cons.length === 0;
  return (
    <div className={`pros-cons${compact ? " pros-cons-compact" : ""}${single ? " pros-cons-single" : ""}`}>
      {pros.length > 0 && (
        <div className="pros">
          <strong>Good</strong>
          <ul>{pros.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      )}
      {cons.length > 0 && (
        <div className="cons">
          <strong>Watch</strong>
          <ul>{cons.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
