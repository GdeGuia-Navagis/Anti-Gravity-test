import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import MapContainer from './components/MapContainer';
import Sidebar from './components/Sidebar';
import FloatingActions from './components/FloatingActions';
import TimelineControl from './components/TimelineControl';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#121212',
      paper: 'rgba(30, 30, 30, 0.85)', // Semi-transparent paper for floating panels
    },
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(10px)', // Glassmorphism effect
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
        {/* Full Screen Map Layer */}
        <MapContainer />
        
        {/* Floating UI Overlay Layers */}
        <Sidebar />
        <FloatingActions />
        <TimelineControl />
      </Box>
    </ThemeProvider>
  );
}

export default App;
