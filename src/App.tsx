import { AppBar, Toolbar, Typography, Container, keyframes, Button, Box, Grid } from '@mui/material';
import { styled, SxProps } from '@mui/system';
import Flex from './components/common/Flex';
import Logo from './assets/logo.svg';
import Robot from './assets/layout/robot.svg'
import RobotGreen from './assets/layout/robot-green.svg'
import Orb from './assets/layout/orb-sides-both.png'
import OrbTop from './assets/layout/orb-top.png'
import Background from './assets/layout/background.svg'
import { useState } from 'react';

// import Icon1 from './assets/layout/1.png';
// import Icon2 from './assets/layout/2.png';
// import Icon3 from './assets/layout/3.png';
// import Icon4 from './assets/layout/4.png';
// import Icon5 from './assets/layout/5.png';

// import Card1 from './assets/layout/card-1.png'
// import Card2 from './assets/layout/card-2.png'
// import Card3 from './assets/layout/card-3.png'
// import Card4 from './assets/layout/card-4.png'
// import Card5 from './assets/layout/card-5.png'



const spin = keyframes`
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.05); }
  100% { transform: rotate(360deg) scale(1); }
`;

const pulse = keyframes`
  0% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.3; }
  100% { transform: scale(1); opacity: 0.5; }
`;


const OrbContainer = styled(Box)({
  'backgroundImage': `url(${Orb})`,
  'backgroundSize': 'contain',
  'backgroundRepeat': 'no-repeat',
  'backgroundPosition': 'center',
  'width': '305px',
  'backgroundColor': 'transparent',
  'borderRadius': '50%',
  'height': '305px',
})

const BackgroundBox = styled(Box)({
  position: 'absolute',
  zIndex: -1,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
})

const BackgroundContainer = styled(Box)({
  position: 'relative',
})

const FilterButton = styled(Button)({
  borderRadius: 2,
  border: 'none',
  boxShadow: 'none',
  fontWeight: 450,
  letterSpacing: '-2%',
  fontSize: '20px',
})

function getProgressState(state: string) {
  if (state === 'all') {
    return '30%'
  }

  if (state === 'strategy') {
    return '50%'
  }

  if (state === 'auto') {
    return '100%'
  }

  return '0%'
}

function RobotSwitcher({ sx }: { sx?: SxProps }) {
  return (
    <Box sx={{
      ...sx,
      height: '48px',
      width: '80px',
      display: 'inline-block',
      borderWidth: '2px',
      borderRadius: '30px',
      borderStyle: 'solid',
      borderColor: 'text.secondary',
    }}>
      <Flex
        sx={{
          width: '100%',
          height: '100%',
          flex: 1,
          padding: '10px',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box />
        <Box
          component="img"
          src={RobotGreen}
          width="26px"
          height="23px"
          color="text.secondary"
        />
      </Flex>
    </Box>
  )
}

function ProgressBar({ progress, width }: { progress: string, width?: string }) {
  return (
    <Box sx={{ width: width || '100%', height: '10px', borderRadius: '5px', backgroundColor: 'rgba(255, 255, 255, 0.12)' }}>
      <Box sx={{ width: progress, height: '100%', borderRadius: '5px', backgroundColor: 'rgba(255, 255, 255, 0.24)' }} />
    </Box>
  )
}

function App() {
  const [filter, setFilter] = useState('all');

  const handleFilterChange = (filter: string) => {
    setFilter(filter);
  };

  return (
    <Flex
      column
      fullWidth
      sx={{
        minHeight: '884px',
        maxWidth: '1138px',
        position: 'relative',
        margin: 'auto auto',
      }}
    >
      <BackgroundBox>
        <Box
          component="img"
          src={Background}
          alt="Background"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </BackgroundBox>

      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
        }}
      >
        <Toolbar sx={{ gap: 1, py: 3 }}>
          <Box component="img" src={Logo} sx={{ width: 18, height: 48 }} />
          <Typography
            variant="body1"
            component="div"
            sx={{
              flexGrow: 1,
              fontSize: '1.5rem'
            }}
          >
            All Bots
          </Typography>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="xl"
        sx={{
          flexGrow: 1,
        }}
      >
        <Flex sx={{ py: 5 }} column center fullWidth>
          <Flex mb="36px" column center fullWidth>
            <Typography
              variant="h2"
              color="text.secondary"
              sx={{
                margin: 0,
                fontSize: '1.5rem',
                fontWeight: 400,
                letterSpacing: '-1px',
              }}
            >
              Smart filters. Trusted sources.
            </Typography>
            <Typography
              variant="h1"
              sx={{
                letterSpacing: '-1px',
                lineHeight: '1.1',
                fontSize: '4.1rem',
                textAlign: 'center',
                mb: '14px',
              }}
            >
              Let agents cut noise in <br />
              <RobotSwitcher
                sx={{
                  verticalAlign: 'middle',
                  marginTop: '-20px',
                  marginRight: '-22px'
                }}
              />
              <Box
                component="span"
                sx={{ display: 'inline-block', paddingLeft: '34px' }}>
                Auto Trading!
              </Box>
            </Typography>
            <Box>
              <Button
                variant="outlined"
                color="primary"
                sx={{
                  width: '220px',
                  height: '64px',
                  textTransform: 'none',
                  fontSize: '16px'
                }}
                endIcon={<Box component="img" src={Robot} />}
              >
                Create AutoBot
              </Button>
            </Box>
          </Flex>
          <Box>
            <Flex center column sx={{ height: '100%' }}>
              <OrbContainer>

              </OrbContainer>
            </Flex>
          </Box>

          <Flex sx={{ marginTop: '-22px', maxWidth: '100px', width: '100%' }} column center fullWidth>
            <Flex center gap={2} mb={4} sx={{
              color: 'custom.tertiaryColor'
            }}>
              <FilterButton
                variant="text"
                color={filter === 'all' ? 'primary' : 'inherit'}
                onClick={() => handleFilterChange('all')}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none'
                }}
              >
                Filter
              </FilterButton>
              <FilterButton
                variant="text"
                onClick={() => handleFilterChange('strategy')}
                color={filter === 'strategy' ? 'primary' : 'inherit'}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none'
                }}
              >
                Strategy
              </FilterButton>
              <FilterButton
                variant="text"
                color={filter === 'auto' ? 'primary' : 'inherit'}
                onClick={() => handleFilterChange('auto')}
              >
                Auto
              </FilterButton>
            </Flex>
            <Flex>
              <ProgressBar progress={getProgressState(filter)} />
            </Flex>
          </Flex>
        </Flex>
      </Container>
    </Flex>
  );
}

export default App;
