type ResponsiveImageProps = {
  name: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
  hero?: boolean;
};

export function ResponsiveImage({
  name,
  alt,
  width,
  height,
  sizes,
  className,
  priority = false,
  hero = false,
}: ResponsiveImageProps) {
  const smallWidth = hero ? 800 : 640;
  const largeWidth = hero ? 1600 : 1200;

  return (
    <picture>
      <source
        media="(max-width: 700px)"
        srcSet={hero ? "/images/hero-mobile-800.webp" : `/images/${name}-${smallWidth}.webp`}
      />
      <img
        className={className}
        src={`/images/${name}-${largeWidth}.webp`}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
