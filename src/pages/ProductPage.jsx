import { useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  CircularProgress,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import ProductPicture from '../components/ProductPicture';
import { formatPrice, getProductStatus } from '../utils/productUtils';

function ProductPage({ favorites, onAddToCart, onToggleFavorite, onQuickOrder }) {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');
        setQuantity(1);
        const foundProduct = await getProductById(productId, { signal: controller.signal });
        setProduct(foundProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  if (isLoading) {
    return (
      <Box component="main" id="main" className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 280 }}>
          <Stack spacing={2} sx={{ alignItems: 'center' }}>
            <CircularProgress />
            <Typography>Загрузка товара...</Typography>
          </Stack>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box component="main" id="main" className="app-main">
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => setReloadKey((k) => k + 1)}>
              Попробовать снова
            </Button>
          }
        >
          Не удалось загрузить товар: {error}
        </Alert>
      </Box>
    );
  }

  if (!product) {
    return (
      <Box component="main" id="main" className="app-main">
        <Paper variant="outlined" sx={{ p: 4, display: 'grid', gap: 2, maxWidth: 640, mx: 'auto' }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            Товар не найден
          </Typography>
          <Typography color="text.secondary">
            Проверьте адрес страницы или вернитесь в каталог товаров.
          </Typography>
          <Box>
            <Button component={Link} to="/catalog" variant="contained">
              Вернуться в каталог
            </Button>
          </Box>
        </Paper>
      </Box>
    );
  }

  const title = product.title || product.name;
  const isAvailable = product.isAvailable !== false;
  const isFavorite = favorites.includes(product.id);

  return (
    <Box component="main" id="main" className="app-main" sx={{ display: 'grid', gap: 3 }}>
      <Breadcrumbs aria-label="Хлебные крошки">
        <MuiLink component={Link} to="/" underline="hover" color="inherit">
          Главная
        </MuiLink>
        <MuiLink component={Link} to="/catalog" underline="hover" color="inherit">
          Каталог
        </MuiLink>
        <Typography color="text.primary">{title}</Typography>
      </Breadcrumbs>

      <Box>
        <Button component={Link} to="/catalog" startIcon={<ArrowBackIcon />} variant="text">
          Назад в каталог
        </Button>
      </Box>

      <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(280px, 440px) 1fr' },
            gap: 4,
            alignItems: 'start'
          }}
        >
          <Box className="product-image-wrap">
            {product.isNew && (
              <span className="product-card__badge product-card__badge--new">Новинка</span>
            )}
            {!product.isNew && product.isPopular && (
              <span className="product-card__badge">Хит</span>
            )}
            <ProductPicture
              image={product.image}
              imageResponsive={product.imageResponsive}
              alt={title}
              height="auto"
              sizes="(max-width: 767px) 100vw, 440px"
            />
          </Box>

          <Box sx={{ display: 'grid', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Категория:{' '}
              <MuiLink component={Link} to={`/category/${product.category}`} underline="hover">
                {product.categoryName || product.category}
              </MuiLink>
            </Typography>

            <Typography variant="h4" component="h1" className="section-title" sx={{ fontWeight: 700, width: 'fit-content' }}>
              {title}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, flexWrap: 'wrap' }}>
              <Typography variant="h4" component="p" color="primary" sx={{ fontWeight: 700 }}>
                {formatPrice(product.price)}
              </Typography>
              {product.oldPrice > product.price && (
                <Typography variant="h6" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                  {formatPrice(product.oldPrice)}
                </Typography>
              )}
              {product.discountPercent > 0 && (
                <Typography variant="body2" color="error" sx={{ fontWeight: 700 }}>
                  Скидка {product.discountPercent}%
                </Typography>
              )}
            </Box>

            <Typography variant="body2" sx={{ fontWeight: 600, color: isAvailable ? 'success.main' : 'error.main' }}>
              {isAvailable && product.inStock
                ? `В наличии (${product.inStock} шт.)`
                : getProductStatus(product)}
              <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>
                {' '}| Рейтинг: {product.rating}/5
              </Box>
            </Typography>

            <Typography variant="body1" color="text.secondary">
              {product.description}
            </Typography>

            {product.specs && (
              <Box sx={{ overflowX: 'auto' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                  Технические характеристики
                </Typography>
                <table className="specs-table">
                  <thead>
                    <tr>
                      <th scope="col">Параметр</th>
                      <th scope="col">Значение</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(product.specs).map(([param, value]) => (
                      <tr key={param}>
                        <td data-label="Параметр">{param}</td>
                        <td data-label="Значение">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Box>
            )}

            <Stack direction="row" spacing={1.5} useFlexGap sx={{ pt: 1, flexWrap: 'wrap', alignItems: 'center' }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1
                }}
              >
                <IconButton
                  size="small"
                  aria-label="Уменьшить количество"
                  disabled={!isAvailable || quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography sx={{ px: 2, fontWeight: 700 }} aria-live="polite">
                  {quantity}
                </Typography>
                <IconButton
                  size="small"
                  aria-label="Увеличить количество"
                  disabled={!isAvailable || quantity >= 99}
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>

              <Button
                variant="contained"
                size="large"
                disabled={!isAvailable}
                onClick={() => onAddToCart(product, quantity)}
              >
                {isAvailable ? 'В корзину' : 'Нет в наличии'}
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={() => onQuickOrder(title)}
              >
                Купить в 1 клик
              </Button>

              <Button
                component={Link}
                to="/order"
                state={{ productTitle: title, category: product.category }}
                variant="outlined"
                color="secondary"
                size="large"
              >
                Оставить заявку
              </Button>

              <IconButton
                color={isFavorite ? 'error' : 'default'}
                aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(product.id)}
                sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}
              >
                {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </IconButton>
            </Stack>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default ProductPage;
