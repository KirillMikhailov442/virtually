import s from './app-logo.module.scss';
import { Box, Heading } from '@chakra-ui/react';

const LOGO_SRC = `${import.meta.env.BASE_URL}icons/virtually-192.png`;

const LOGO_SIZES = {
  md: { image: 40, fontSize: '24px' },
  lg: { image: 48, fontSize: '28px' },
} as const;

interface AppLogoProps {
  size?: keyof typeof LOGO_SIZES;
  titleAs?: 'h1' | 'span';
}

export const AppLogo = ({ size = 'md', titleAs = 'span' }: AppLogoProps) => {
  const { image, fontSize } = LOGO_SIZES[size];

  return (
    <Box alignItems="center" display="flex" gap="12px" minWidth="0">
      <img alt="Virtually" className={s.logo} height={image} src={LOGO_SRC} width={image} />
      <Heading as={titleAs} fontSize={fontSize} fontWeight="700" margin={0}>
        Virtually
      </Heading>
    </Box>
  );
};
