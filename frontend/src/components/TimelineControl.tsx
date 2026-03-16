import { Paper, Box, IconButton, Typography } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import SkipNextIcon from '@mui/icons-material/SkipNext';

export default function TimelineControl() {
  return (
    <Paper
      elevation={6}
      sx={{
        position: 'absolute',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        px: 2,
        py: 0.5,
        borderRadius: 8,
        zIndex: 10,
        backgroundColor: 'rgba(30, 30, 40, 0.9)', // slightly darker/bluer than sidebar
      }}
    >
      <IconButton size="small" sx={{ color: 'white' }}>
        <PlayArrowIcon />
      </IconButton>
      
      <Box sx={{ display: 'flex', alignItems: 'center', mx: 2, gap: 1 }}>
         <IconButton size="small" sx={{ color: 'text.secondary' }}>
           <SkipPreviousIcon fontSize="small"/>
         </IconButton>
         
         <Box sx={{ textAlign: 'center', minWidth: 120 }}>
           <Typography variant="body2" fontWeight="bold" sx={{ color: 'white', letterSpacing: 1 }}>
             28 Jan
           </Typography>
           <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 'bold' }}>
             12 : 46 PM
           </Typography>
         </Box>

         <IconButton size="small" sx={{ color: 'text.secondary' }}>
           <SkipNextIcon fontSize="small"/>
         </IconButton>
      </Box>

    </Paper>
  );
}
