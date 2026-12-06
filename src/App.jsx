import { useEffect, useState } from 'react';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { Alert, CssBaseline, Fab, Snackbar, ThemeProvider } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import QuickOrderDialog from './components/QuickOrderDialog';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import ContactsPage from './pages/ContactsPage';
import FeedbackPage from './pages/FeedbackPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';
import { createShopTheme } from './theme/muiTheme';
import { STORAGE_KEYS } from './utils/productUtils';

function readStoredJson(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME);
  if (saved === 'dark' || saved === 'light') {
    return saved;
  }
  return 'light';
}

function App() {
  const [themeMode, setThemeMode] = useState(getInitialTheme);
  const [cartItems, setCartItems] = useState(() => readStoredJson(STORAGE_KEYS.CART, []));
  const [favorites, setFavorites] = useState(() => readStoredJson(STORAGE_KEYS.FAVORITES, []));
  const [promoCode, setPromoCode] = useState(() => sessionStorage.getItem(STORAGE_KEYS.PROMO) || '');

  const [quickOrderProduct, setQuickOrderProduct] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    message: '',
    severity: 'info'
  });

  const theme = createShopTheme(themeMode);

  function showToast(message, severity = 'info') {
    setToast({ open: true, message, severity });
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
    localStorage.setItem(STORAGE_KEYS.THEME, themeMode);
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (promoCode) {
      sessionStorage.setItem(STORAGE_KEYS.PROMO, promoCode);
    } else {
      sessionStorage.removeItem(STORAGE_KEYS.PROMO);
    }
  }, [promoCode]);

  // Синхронизация темы, корзины и избранного между вкладками браузера
  useEffect(() => {
    function handleStorageSync(event) {
      if (event.key === STORAGE_KEYS.THEME) {
        setThemeMode(event.newValue === 'dark' ? 'dark' : 'light');
      }
      if (event.key === STORAGE_KEYS.CART) {
        setCartItems(readStoredJson(STORAGE_KEYS.CART, []));
      }
      if (event.key === STORAGE_KEYS.FAVORITES) {
        setFavorites(readStoredJson(STORAGE_KEYS.FAVORITES, []));
      }
    }

    window.addEventListener('storage', handleStorageSync);
    return () => {
      window.removeEventListener('storage', handleStorageSync);
    };
  }, []);

  // Показ кнопки «Наверх» при прокрутке
  useEffect(() => {
    function handleScroll() {
      setShowScrollTop(window.scrollY > 300);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  function handleToggleTheme() {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(`Включена ${next === 'dark' ? 'тёмная' : 'светлая'} тема`, 'info');
      return next;
    });
  }

  function handleAddToCart(product, count = 1) {
    const title = product.title || product.name;
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(99, item.quantity + count) }
            : item
        );
      }
      return [
        ...prevItems,
        {
          id: product.id,
          title,
          name: title,
          price: product.price,
          oldPrice: product.oldPrice,
          categoryName: product.categoryName,
          image: product.image,
          imageResponsive: product.imageResponsive,
          quantity: count
        }
      ];
    });
    showToast(`«${title}» добавлен в корзину`, 'success');
  }

  function handleUpdateQuantity(productId, delta) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.min(99, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveFromCart(productId) {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    showToast('Товар удалён из корзины', 'info');
  }

  function handleClearCart(silent = false) {
    setCartItems([]);
    setPromoCode('');
    if (!silent) {
      showToast('Корзина полностью очищена', 'info');
    }
  }

  function handleToggleFavorite(productId) {
    const exists = favorites.includes(productId);
    setFavorites((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    showToast(
      exists ? 'Товар удалён из избранного' : 'Товар добавлен в избранное',
      exists ? 'info' : 'success'
    );
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app">
        <a className="skip-link" href="#main">
          Перейти к основному содержимому
        </a>

        <Header
          cartCount={cartCount}
          favoritesCount={favorites.length}
          themeMode={themeMode}
          onToggleTheme={handleToggleTheme}
        />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                favorites={favorites}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                onQuickOrder={setQuickOrderProduct}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <CatalogPage
                key="catalog-all"
                favorites={favorites}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                onQuickOrder={setQuickOrderProduct}
              />
            }
          />
          <Route
            path="/category/:category"
            element={
              <CatalogPage
                key="catalog-category"
                favorites={favorites}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                onQuickOrder={setQuickOrderProduct}
              />
            }
          />
          <Route
            path="/catalog/:productId"
            element={
              <ProductPage
                favorites={favorites}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                onQuickOrder={setQuickOrderProduct}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cartItems={cartItems}
                promoCode={promoCode}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveFromCart={handleRemoveFromCart}
                onClearCart={handleClearCart}
                onApplyPromo={setPromoCode}
                onShowToast={showToast}
              />
            }
          />
          <Route
            path="/order"
            element={
              <OrderPage
                cartItems={cartItems}
                promoCode={promoCode}
                onClearCart={handleClearCart}
                onShowToast={showToast}
              />
            }
          />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/feedback" element={<FeedbackPage onShowToast={showToast} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <Footer themeMode={themeMode} />

        <QuickOrderDialog
          key={quickOrderProduct || 'closed'}
          open={Boolean(quickOrderProduct)}
          productTitle={quickOrderProduct}
          onClose={() => setQuickOrderProduct('')}
          onShowToast={showToast}
        />

        {showScrollTop && (
          <Fab
            color="primary"
            size="small"
            aria-label="Вернуться в начало страницы"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{ position: 'fixed', right: 20, bottom: 20, zIndex: 1200 }}
          >
            <KeyboardArrowUpIcon />
          </Fab>
        )}

        <Snackbar
          open={toast.open}
          autoHideDuration={2600}
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity={toast.severity}
            variant="filled"
            onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      </div>
    </ThemeProvider>
  );
}

export default App;
