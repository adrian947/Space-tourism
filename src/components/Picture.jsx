const stripExt = (src) => src.replace(/\.(png|jpe?g|webp|avif)$/i, "");

/**
 * <picture> with AVIF -> WebP -> original fallback.
 * `art` adds art-directed sources: [{ media, src, width, height }].
 * Non-priority images are lazy + async decoded so they never block the main one.
 */
export const Picture = ({
  src,
  alt = "",
  width,
  height,
  art = [],
  priority = false,
  className,
  imgClassName,
}) => {
  const base = stripExt(src);

  return (
    <picture className={className}>
      {art.map(({ media, src: artSrc, width: w, height: h }) => {
        const b = stripExt(artSrc);
        return [
          <source key={`${media}-avif`} media={media} type='image/avif' srcSet={`${b}.avif`} width={w} height={h} />,
          <source key={`${media}-webp`} media={media} type='image/webp' srcSet={`${b}.webp`} width={w} height={h} />,
        ];
      })}
      <source type='image/avif' srcSet={`${base}.avif`} />
      <source type='image/webp' srcSet={`${base}.webp`} />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={imgClassName}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchpriority={priority ? "high" : "low"}
        draggable='false'
      />
    </picture>
  );
};
