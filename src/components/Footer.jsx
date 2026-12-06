import { Box, Link as MuiLink, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function Footer({ themeMode }) {
  const isDark = themeMode === 'dark';

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        py: 4,
        px: 2,
        backgroundColor: isDark ? '#0b0c0e' : '#495057',
        color: '#ffffff',
        textAlign: 'center',
        borderTop: isDark ? '1px solid #2d3748' : 'none'
      }}
    >
      <Stack
        direction="row"
        spacing={2.5}
        useFlexGap
        sx={{ mb: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}
      >
        <MuiLink component={Link} to="/" color="inherit" underline="hover">
          Главная
        </MuiLink>
        <MuiLink component={Link} to="/catalog" color="inherit" underline="hover">
          Каталог
        </MuiLink>
        <MuiLink component={Link} to="/cart" color="inherit" underline="hover">
          Корзина
        </MuiLink>
        <MuiLink component={Link} to="/order" color="inherit" underline="hover">
          Заявка
        </MuiLink>
        <MuiLink component={Link} to="/contacts" color="inherit" underline="hover">
          Контакты
        </MuiLink>
        <MuiLink component={Link} to="/feedback" color="inherit" underline="hover">
          Обратная связь
        </MuiLink>
      </Stack>

      <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
        &copy; 2026 FootballShop. Все права защищены.
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.85 }}>
        Магазин оригинальной футбольной экипировки
      </Typography>
    </Box>
  );
}

export default Footer;
