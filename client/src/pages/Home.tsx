import { Box, Typography } from '@mui/material';

export function Home() {
  return (
    <Box
      sx={{
        py: 8,
        bgcolor: 'background.default',
      }}
    >
      <Typography
        variant="h3"
        component="h2"
        sx={{
          mb: 4,
          fontWeight: 'bold',
          textTransform: 'uppercase',
        }}
      >
        Home
      </Typography>
    </Box>
  );
}
