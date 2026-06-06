import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import placeholderFashion from "@/assets/placeholder-fashion.jpg";

type Props = {
  src?: string | null;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
};

function isSafe(url?: string | null): url is string {
  return !!url && typeof url === "string" && /^https?:\/\//i.test(url);
}

export function ProductImage({ src, alt, className, loading = "lazy" }: Props) {
  const placeholder = typeof placeholderFashion === "string" ? placeholderFashion : placeholderFashion.src;
  const initial = isSafe(src) ? src : placeholder;
  const [current, setCurrent] = useState<string>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const imageUrl = isSafe(src) ? src : "";
    console.log("Product image URL:", imageUrl);
    setCurrent(imageUrl || placeholder);
    setLoaded(false);
  }, [src]);

  return (
    <div className={cn("relative w-full h-full overflow-hidden bg-secondary", className)}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-secondary to-muted" />}
      <img
        src={current}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (current !== placeholder) {
            setCurrent(placeholder);
          } else {
            setLoaded(true);
          }
        }}
        className={cn(
          "w-full h-full object-cover transition-opacity duration-500",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}

export { placeholderFashion };
