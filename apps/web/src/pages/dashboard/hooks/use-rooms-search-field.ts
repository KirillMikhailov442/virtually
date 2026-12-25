import { ROOMS_SEARCH_DEBOUNCE_MS } from '../model/rooms.const';
import { useEffect, useRef, useState } from 'react';

import { useDebounce } from '@shared/lib';

export const useRoomsSearchField = (search: string, onSearch: (value: string) => void) => {
  const [value, setValue] = useState(search);
  const debouncedValue = useDebounce(value, ROOMS_SEARCH_DEBOUNCE_MS);
  const lastCommittedRef = useRef(search);
  const lastDebouncedRef = useRef(search);

  useEffect(() => {
    if (search === lastCommittedRef.current) {
      return;
    }

    lastCommittedRef.current = search;
    setValue(search);
  }, [search]);

  useEffect(() => {
    if (debouncedValue === lastDebouncedRef.current) {
      return;
    }

    lastDebouncedRef.current = debouncedValue;

    const nextSearch = debouncedValue.trim();

    if (nextSearch === lastCommittedRef.current) {
      return;
    }

    lastCommittedRef.current = nextSearch;
    onSearch(nextSearch);
  }, [debouncedValue, onSearch]);

  return { value, onChange: setValue };
};
