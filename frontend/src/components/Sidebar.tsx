import { Paper, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider, Box, IconButton } from '@mui/material';
import SatelliteIcon from '@mui/icons-material/Satellite';
import RadarIcon from '@mui/icons-material/Radar';
import AirIcon from '@mui/icons-material/Air';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import CheckIcon from '@mui/icons-material/Check';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function Sidebar() {
  return (
    <Paper
      elevation={4}
      sx={{
        position: 'absolute',
        top: 24,
        left: 24,
        width: 250,
        borderRadius: 3,
        overflow: 'hidden',
        zIndex: 10, // Ensure it floats above the map
        display: { xs: 'none', sm: 'block' }, // Hide on mobile for now, handle responsiveness later
      }}
    >
      {/* Header Profile/Title Area matching the design */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1, backgroundColor: 'rgba(0,0,0,0.3)' }}>
         <Box sx={{ 
            width: 32, 
            height: 32, 
            borderRadius: '50%', 
            background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 10px rgba(33, 150, 243, 0.5)'
         }}>
           <Box sx={{ width: 16, height: 16, backgroundColor: 'white', borderRadius: '50%' }} />
         </Box>
         <Typography variant="h6" fontWeight="bold" sx={{ fontSize: '1.1rem', letterSpacing: 1 }}>
           EARTH
         </Typography>
      </Box>

      <Box sx={{ px: 2, py: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="overline" color="text.secondary" fontWeight="bold">
          EARTHQUAKE MAPS
        </Typography>
        <IconButton size="small">
          <ExpandMoreIcon fontSize="small" />
        </IconButton>
      </Box>

      <List dense disablePadding>
        {/* We adapt the weather toggles to Earthquake relevant toggles, but keep the icons for the design vibe */}
        <ListItem disablePadding sx={{ py: 0.5 }}>
          <ListItemButton>
            <ListItemIcon sx={{ minWidth: 36 }}><SatelliteIcon fontSize="small" /></ListItemIcon>
            <ListItemText primary="Tectonic Plates" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding sx={{ py: 0.5 }}>
          <ListItemButton>
            <ListItemIcon sx={{ minWidth: 36 }}><RadarIcon fontSize="small" /></ListItemIcon>
            <ListItemText primary="Recent Events" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding sx={{ py: 0.5 }}>
          <ListItemButton>
            <ListItemIcon sx={{ minWidth: 36 }}><AirIcon fontSize="small" /></ListItemIcon>
            <ListItemText primary="Magnitude Filter" />
          </ListItemButton>
        </ListItem>
      </List>
      
      <Divider sx={{ my: 1, opacity: 0.2 }} />
      
      {/* Secondary toggles */}
      <List dense disablePadding>
        <ListItem disablePadding sx={{ py: 0.5, bgcolor: 'rgba(144, 202, 249, 0.15)' }}>
          <ListItemButton selected>
            <ListItemIcon sx={{ minWidth: 36 }}><CheckIcon fontSize="small" color="primary" /></ListItemIcon>
            <ListItemText primary="Magnitude > 5.0" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding sx={{ py: 0.5, pl: 6.5 }}>
          <ListItemButton>
            <ListItemText primary="Magnitude > 7.0" sx={{ opacity: 0.7 }} />
          </ListItemButton>
        </ListItem>
      </List>

      <Divider sx={{ my: 1, opacity: 0.2 }} />

      <List dense disablePadding>
         <ListItem disablePadding sx={{ py: 0.5 }}>
          <ListItemButton>
            <ListItemIcon sx={{ minWidth: 36 }}><ThermostatIcon fontSize="small" /></ListItemIcon>
            <ListItemText primary="Depth Heatmap" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding sx={{ py: 0.5 }}>
          <ListItemButton>
            <ListItemIcon sx={{ minWidth: 36 }}><WaterDropIcon fontSize="small" /></ListItemIcon>
            <ListItemText primary="Tsunami Warnings" />
          </ListItemButton>
        </ListItem>
      </List>

      <Box sx={{ height: 16 }} /> {/* Padding bottom */}
    </Paper>
  );
}
