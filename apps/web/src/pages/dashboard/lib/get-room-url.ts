export const getRoomUrl = (slug: string): string =>
  `${window.location.origin}${import.meta.env.BASE_URL}rooms/${encodeURIComponent(slug)}`;
