import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <Box component="main" id="main" className="app-main">
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 3, md: 5 },
          maxWidth: 640,
          mx: 'auto',
          textAlign: 'center',
          display: 'grid',
          gap: 2
        }}
      >
        <Typography variant="h2" component="p" color="primary" sx={{ fontWeight: 800 }}>
          404
        </Typography>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          Страница не найдена
        </Typography>
        <Typography color="text.secondary">
          Возможно, адрес был введён с ошибкой или такой страницы больше не существует.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1, justifyContent: 'center' }}>
          <Button component={Link} to="/" variant="contained">
            Вернуться на главную
          </Button>
          <Button component={Link} to="/catalog" variant="outlined">
            Перейти в каталог
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

export default NotFoundPage;
