import { useState } from 'react';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LightModeIcon from '@mui/icons-material/LightMode';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography
} from '@mui/material';
import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/cart', label: 'Корзина' },
  { to: '/order', label: 'Заявка' },
  { to: '/contacts', label: 'Контакты' },
  { to: '/feedback', label: 'Обратная связь' }
];

function Header({ cartCount, favoritesCount, themeMode, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = themeMode === 'dark';

  function handleCloseDrawer() {
    setMobileOpen(false);
  }

  return (
    <>
      <AppBar
        position="static"
        color="inherit"
        elevation={0}
        sx={{
          backgroundColor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider'
        }}
      >
        <Toolbar
          sx={{
            width: 'min(100%, 1172px)',
            mx: 'auto',
            gap: 2,
            justifyContent: 'space-between',
            minHeight: { xs: 60, md: 68 }
          }}
        >
          <Typography
            component={Link}
            to="/"
            variant="h6"
            sx={{
              color: 'primary.main',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: { xs: '1.25rem', md: '1.5rem' }
            }}
          >
            FootballShop
          </Typography>

          <Box
            component="nav"
            aria-label="Основная навигация"
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 2.5
            }}
          >
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.end}
                disableRipple
                sx={{
                  px: 0,
                  py: 0.75,
                  minWidth: 'auto',
                  color: 'text.primary',
                  fontWeight: 400,
                  fontSize: '15px',
                  borderRadius: 0,
                  borderBottom: '2px solid transparent',
                  '&:hover': {
                    color: 'primary.main',
                    backgroundColor: 'transparent'
                  },
                  '&.active': {
                    color: 'primary.main',
                    fontWeight: 700,
                    borderBottomColor: 'primary.main'
                  }
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton
              onClick={onToggleTheme}
              aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
              title={isDark ? 'Светлая тема' : 'Тёмная тема'}
              size="small"
              sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
                width: 36,
                height: 36
              }}
            >
              {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
            </IconButton>

            <Button
              component={Link}
              to="/category/favorites"
              variant="outlined"
              color="secondary"
              size="small"
              aria-label={`Избранное (${favoritesCount})`}
              title="Избранные товары"
              startIcon={<FavoriteBorderIcon fontSize="small" />}
              sx={{ minWidth: 'auto', px: 1.25, height: 36 }}
            >
              {favoritesCount}
            </Button>

            <Button
              component={Link}
              to="/cart"
              variant="contained"
              color="primary"
              size="small"
              aria-label={`Перейти в корзину (${cartCount})`}
              startIcon={<ShoppingCartIcon fontSize="small" />}
              sx={{ px: 1.5, height: 36 }}
            >
              {cartCount}
            </Button>

            <IconButton
              onClick={() => setMobileOpen(true)}
              aria-label="Открыть главное меню"
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
                width: 38,
                height: 38
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={mobileOpen} onClose={handleCloseDrawer}>
        <Box sx={{ width: 260, p: 2 }} role="presentation">
          <Typography variant="h6" color="primary" sx={{ mb: 1, fontWeight: 700 }}>
            FootballShop
          </Typography>
          <Divider sx={{ mb: 1 }} />
          <List>
            {NAV_ITEMS.map((item) => (
              <ListItem key={item.to} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.to}
                  end={item.end}
                  onClick={handleCloseDrawer}
                  sx={{
                    borderRadius: 1,
                    '&.active': {
                      color: 'primary.main',
                      fontWeight: 700,
                      backgroundColor: 'action.selected'
                    }
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}

export default Header;
