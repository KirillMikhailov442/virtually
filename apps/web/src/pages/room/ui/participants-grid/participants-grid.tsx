import { useRoomGrid } from '../../hooks/use-room-grid';
import { splitIntoChunks } from '../../lib/split-into-chunks';
import type { IRoomParticipant } from '../../types';
import { ParticipantTile } from '../participant-tile';
import s from './participants-grid.module.scss';
import { Box } from '@chakra-ui/react';
import clsx from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';

import { useTranslations } from '@shared/i18n';

interface ParticipantsGridProps {
  participants: readonly IRoomParticipant[];
}

const renderRow = (row: readonly IRoomParticipant[]) => (
  <Box key={row[0].name} className={s.row}>
    {row.map((participant) => (
      <ParticipantTile key={participant.name} participant={participant} />
    ))}
  </Box>
);

export const ParticipantsGrid = ({ participants }: ParticipantsGridProps) => {
  const t = useTranslations();
  const grid = useRoomGrid(participants);
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);
  const [paginationEl, setPaginationEl] = useState<HTMLDivElement | null>(null);

  if (grid.mode === 'grid') {
    return (
      <Box className={s.grid} style={{ '--room-cols': grid.columns } as CSSProperties}>
        {grid.rows.map(renderRow)}
      </Box>
    );
  }

  return (
    <Box className={s.carousel} style={{ '--room-cols': grid.columns } as CSSProperties}>
      <Swiper
        className={s.swiper}
        modules={[Navigation, Pagination]}
        navigation={prevEl && nextEl ? { prevEl, nextEl } : false}
        pagination={paginationEl ? { clickable: true, el: paginationEl } : false}
        slidesPerView={1}
      >
        {grid.slides.map((slide) => (
          <SwiperSlide key={slide[0].name}>
            <Box className={s.slide}>{splitIntoChunks(slide, grid.columns).map(renderRow)}</Box>
          </SwiperSlide>
        ))}
      </Swiper>
      <button ref={setPrevEl} aria-label={t('room.prevSlide')} className={clsx(s.navButton, s.prev)} type="button">
        <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.8} />
      </button>
      <button ref={setNextEl} aria-label={t('room.nextSlide')} className={clsx(s.navButton, s.next)} type="button">
        <ChevronRight aria-hidden="true" size={22} strokeWidth={1.8} />
      </button>
      <div ref={setPaginationEl} className={s.pagination} />
    </Box>
  );
};
