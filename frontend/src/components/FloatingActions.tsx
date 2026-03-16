import { Box, Fab, Tooltip } from '@mui/material';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import SettingsIcon from '@mui/icons-material/Settings';
import InfoIcon from '@mui/icons-material/Info';
import LayersIcon from '@mui/icons-material/Layers';
import ShareIcon from '@mui/icons-material/Share';

export default function FloatingActions() {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 24,
        right: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        zIndex: 10,
      }}
    >
      <Tooltip title="Search Location" placement="left">
        <Fab size="small" sx={{ bgcolor: 'background.paper', color: 'text.secondary' }}>
          <ZoomInIcon />
        </Fab>
      </Tooltip>
      
      <Tooltip title="Settings" placement="left">
        <Fab size="small" sx={{ bgcolor: 'background.paper', color: 'text.secondary' }}>
          <SettingsIcon />
        </Fab>
      </Tooltip>
      
      <Tooltip title="About" placement="left">
        <Fab size="small" sx={{ bgcolor: 'background.paper', color: 'text.secondary' }}>
          <InfoIcon />
        </Fab>
      </Tooltip>

      <Tooltip title="Share" placement="left">
        <Fab size="small" sx={{ bgcolor: 'background.paper', color: 'text.secondary' }}>
          <ShareIcon />
        </Fab>
      </Tooltip>

      <Box sx={{ my: 1 }} /> {/* Spacer */}

      <Tooltip title="Change Map Type" placement="left">
        <Fab size="small" sx={{ bgcolor: 'background.paper', color: 'text.secondary' }}>
          <LayersIcon />
        </Fab>
      </Tooltip>
      
      <Tooltip title="My Location" placement="left">
        <Fab size="small" sx={{ bgcolor: 'background.paper', color: 'text.secondary' }}>
          <MyLocationIcon />
        </Fab>
      </Tooltip>
      
      {/* Zoom Controls bundled together matching design */}
      <Box sx={{ display: 'flex', flexDirection: 'column', borderRadius: 10, overflow: 'hidden', bgcolor: 'background.paper', mt: 2, boxShadow: 3 }}>
        <Fab size="small" disableRipple sx={{ boxShadow: 'none', borderRadius: 0, bgcolor: 'transparent', color: 'text.secondary', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <ZoomInIcon />
        </Fab>
        <Fab size="small" disableRipple sx={{ boxShadow: 'none', borderRadius: 0, bgcolor: 'transparent', color: 'text.secondary' }}>
          <ZoomOutIcon />
        </Fab>
      </Box>
    </Box>
  );
}
