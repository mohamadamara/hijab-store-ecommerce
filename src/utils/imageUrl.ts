const IMAGE_CACHE_VERSION =
  import.meta.env.VITE_IMAGE_CACHE_VERSION ||
  import.meta.env.VITE_APP_VERSION ||
  `${Date.now()}`;

export const withImageVersion = (src: string): string => {
  if (!src) return src;
  const separator = src.includes('?') ? '&' : '?';
  return `${src}${separator}v=${encodeURIComponent(IMAGE_CACHE_VERSION)}`;
};
