"use client";

import { addItem } from "components/cart/actions";
import { Product, ProductVariant } from "lib/shopify/types";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useCart } from "./cart-context";
import DogImage from "./dog-image";

function DogButton({
  label,
  ariaLabel,
  disabled,
  color,
  ...handlers
}: {
  label: string;
  ariaLabel: string;
  disabled?: boolean;
  color: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <button
      aria-label={ariaLabel}
      disabled={disabled}
      {...handlers}
      className="relative w-full flex items-center justify-center gap-3 bg-neutral-800 text-neutral-400 py-[18px] px-[20px] rounded-[9999px] font-bold cursor-not-allowed opacity-50"
    >
      <span className="font-sans text-[16px] uppercase tracking-wider">
        {label}
      </span>
      <div className="absolute right-[10%] top-1/2 -translate-y-[70%] w-[120px] aspect-[579/348]">
        <DogImage url="/brown-stand-dachshund-still.webp" />
      </div>
    </button>
  );
}

function SubmitButton({
  availableForSale,
  selectedVariantId,
}: {
  availableForSale: boolean;
  selectedVariantId: string | undefined;
}) {
  if (!availableForSale) {
    return (
      <DogButton
        label="Out Of Stock"
        ariaLabel="Out Of Stock"
        disabled
        color="#9ca3af"
      />
    );
  }

  if (!selectedVariantId) {
    return (
      <DogButton
        label="Add To Cart"
        ariaLabel="Please select an option"
        disabled
        color="#9ca3af"
      />
    );
  }

  return <LiveSubmitButton />;
}

function LiveSubmitButton() {
  const [isHovered, setIsHovered] = useState(false);

  // Warm the browser's cache/decoder for the animated dog ahead of time, so
  // the very first hover doesn't stall on fetching+decoding it on demand.
  useEffect(() => {
    const img = new window.Image();
    img.src = "/brown-stand-dachshund.webp";
  }, []);

  const dogUrl = isHovered
    ? "/brown-stand-dachshund.webp"
    : "/brown-stand-dachshund-still.webp";

  return (
    <button
      aria-label="Add to cart"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group neumorphic-surface btn-primary-lift relative w-full flex items-center justify-center gap-3 py-[18px] px-[20px] text-(--color-neutral-gray-blue) hover:text-(--color-campfire)"
    >
      <span className="font-sans z-10 text-[16px] uppercase tracking-wider">
        Add To Cart
      </span>
      <div className="absolute right-[10%] top-1/2 -translate-y-[70%] w-[120px] aspect-[579/348] transition-transform duration-300 ease-out motion-safe:group-hover:-translate-x-2">
        <DogImage url={dogUrl} />
      </div>
    </button>
  );
}

export function AddToCart({ product }: { product: Product }) {
  const { variants, availableForSale } = product;
  const { addCartItem } = useCart();
  const searchParams = useSearchParams();
  const [message, formAction] = useActionState(addItem, null);

  const variant = variants.find((variant: ProductVariant) =>
    variant.selectedOptions.every(
      (option) => option.value === searchParams.get(option.name.toLowerCase()),
    ),
  );
  const defaultVariantId = variants.length === 1 ? variants[0]?.id : undefined;
  const selectedVariantId = variant?.id || defaultVariantId;
  const addItemAction = formAction.bind(null, selectedVariantId);
  const finalVariant = variants.find(
    (variant) => variant.id === selectedVariantId,
  )!;

  return (
    <form
      action={async () => {
        addCartItem(finalVariant, product);
        addItemAction();
      }}
    >
      <SubmitButton
        availableForSale={availableForSale}
        selectedVariantId={selectedVariantId}
      />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
