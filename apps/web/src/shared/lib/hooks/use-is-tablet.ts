import { useMediaQuery } from './use-media-query';

import { TABLET_MEDIA_QUERY } from '@shared/config';

export const useIsTablet = (): boolean => useMediaQuery(TABLET_MEDIA_QUERY);
