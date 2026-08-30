interface ImagePlaceholderProps {
  label: string;
  className?: string;
  aspect?: string; // e.g. "aspect-square", "aspect-video", "aspect-[4/3]"
}

export default function ImagePlaceholder({
  label,
  className = "",
  aspect = "aspect-square",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border-2 border-dashed border-border bg-white/50 text-center text-xs text-muted ${aspect} ${className}`}
    >
      {label}
    </div>
  );
}