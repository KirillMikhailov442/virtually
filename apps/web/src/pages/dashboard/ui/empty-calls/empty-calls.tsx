import s from './empty-calls.module.scss';
import { Box, Heading, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface IEmptyCallsProps {
  illustration: ReactNode;
  title: string;
  description: string;
  action: ReactNode;
}

export const EmptyCalls = ({ illustration, title, description, action }: IEmptyCallsProps) => {
  return (
    <Box as="section" className={s.state}>
      <Box aria-hidden="true" className={s.illustration}>
        {illustration}
      </Box>
      <Heading as="h2" fontSize="20px" fontWeight="700" margin={0}>
        {title}
      </Heading>
      <Text color="app.muted" margin={0} maxWidth="420px">
        {description}
      </Text>
      {action}
    </Box>
  );
};
