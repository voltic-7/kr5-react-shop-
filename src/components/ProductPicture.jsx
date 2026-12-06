import { resolveAssetPath } from '../utils/productUtils';

/**
 * Адаптивное изображение с поддержкой WebP/JPEG srcset из public/images/responsive.
 */
function ProductPicture({
  image,
  imageResponsive,
  alt,
  height = 220,
  sizes = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw',
  style = {}
}) {
  if (!image) {
    return null;
  }

  const fallbackSrc = resolveAssetPath(image);

  if (!imageResponsive) {
    return (
      <img
        src={fallbackSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{
          width: '100%',
          height,
          objectFit: 'cover',
          borderRadius: '4px',
          ...style
        }}
      />
    );
  }

  const webpSrcSet = [
    `${resolveAssetPath(`images/responsive/${imageResponsive}-360.webp`)} 360w`,
    `${resolveAssetPath(`images/responsive/${imageResponsive}-720.webp`)} 720w`
  ].join(', ');

  const jpgSrcSet = [
    `${resolveAssetPath(`images/responsive/${imageResponsive}-360.jpg`)} 360w`,
    `${resolveAssetPath(`images/responsive/${imageResponsive}-720.jpg`)} 720w`
  ].join(', ');

  return (
    <picture>
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <source type="image/jpeg" srcSet={jpgSrcSet} sizes={sizes} />
      <img
        src={fallbackSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{
          width: '100%',
          height,
          objectFit: 'cover',
          borderRadius: '4px',
          ...style
        }}
      />
    </picture>
  );
}

export default ProductPicture;
