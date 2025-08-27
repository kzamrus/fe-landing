import { Box, BoxProps } from '@mui/material';
import { styled } from '@mui/system';

type FlexProps = BoxProps & {
  column?: boolean;
  center?: boolean;
  between?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
};

const Flex = styled(Box, {
  shouldForwardProp: (prop) => !['column', 'center', 'between', 'fullWidth', 'fullHeight'].includes(prop as string),
})<FlexProps>(({ column, center, between, fullWidth, fullHeight }) => ({
  display: 'flex',
  flexDirection: column ? 'column' : 'row',
  alignItems: center || between ? 'center' : 'flex-start',
  justifyContent: between ? 'space-between' : center ? 'center' : 'flex-start',
  width: fullWidth ? '100%' : 'auto',
  height: fullHeight ? '100%' : 'auto',
}));

export default Flex;
