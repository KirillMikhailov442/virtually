import { useRoomsFilters } from '../../hooks/use-rooms-filters';
import { CallsList } from '../calls-list';
import { RoomsToolbar } from '../rooms-toolbar';
import s from './calls-content.module.scss';
import { Box } from '@chakra-ui/react';

export const CallsContent = () => {
  const { filters, setStatus, setSearch, reset } = useRoomsFilters();

  return (
    <Box className={s.content}>
      <RoomsToolbar
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        search={filters.search}
        status={filters.status}
      />
      <CallsList filters={filters} onReset={reset} />
    </Box>
  );
};
