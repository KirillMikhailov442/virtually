export const getRoomUrl = (roomId: string): string =>
  `${window.location.origin}${import.meta.env.BASE_URL}rooms/${encodeURIComponent(roomId)}`;
