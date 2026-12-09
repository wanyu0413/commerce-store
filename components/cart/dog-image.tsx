// Full-colour dog from design-assets/brown-stand-dachshund.gif. Shared by the
// "Add to cart" and "Proceed to Checkout" buttons so they stay identical.
export default function DogImage({
  url,
  className = "",
}: {
  url: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 bg-contain bg-center bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(${url})` }}
    />
  );
}
