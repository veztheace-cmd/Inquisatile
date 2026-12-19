type ImagePlaceholderProps = {
  label?: string;
  className?: string;
};

/**
 * Graceful stand-in for missing images. Once real imagery exists this will be
 * replaced by next/image inside the cards; for now it keeps layouts honest.
 */
export default function ImagePlaceholder({
  label = "Image coming soon",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex h-full w-full items-center justify-center px-4 text-center bg-sage/15 ${className}`}
    >
      <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark">
        {label}
      </span>
    </div>
  );
}
