import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  IconButton,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { formatPrice, getProductStatus } from '../utils/productUtils';
import ProductPicture from './ProductPicture';

function ProductCard({
  product,
  isFavorite,
  onAddToCart,
  onToggleFavorite,
  onQuickOrder
}) {
  const title = product.title || product.name;
  const isAvailable = product.isAvailable !== false;

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        opacity: isAvailable ? 1 : 0.85,
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)'
        }
      }}
    >
      <Box sx={{ p: 2, pb: 0 }}>
        <Box className="product-image-wrap">
          {product.isNew && (
            <span className="product-card__badge product-card__badge--new">Новинка</span>
          )}
          {!product.isNew && product.isPopular && (
            <span className="product-card__badge">Хит</span>
          )}
          <Link to={`/catalog/${product.id}`} aria-label={`Открыть товар: ${title}`}>
            <ProductPicture
              image={product.image}
              imageResponsive={product.imageResponsive}
              alt={title}
              height={220}
            />
          </Link>
        </Box>
      </Box>

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.75, pb: 1.5 }}>
        <Typography
          component={Link}
          to={`/category/${product.category}`}
          variant="body2"
          color="text.secondary"
          sx={{
            width: 'fit-content',
            textDecoration: 'none',
            '&:hover': { color: 'primary.main', textDecoration: 'underline' }
          }}
        >
          {product.categoryName || product.category}
        </Typography>

        <Typography
          variant="h6"
          component={Link}
          to={`/catalog/${product.id}`}
          sx={{
            color: 'text.primary',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '18px',
            lineHeight: 1.3,
            '&:hover': { color: 'primary.main', textDecoration: 'underline' }
          }}
        >
          {title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, pt: 0.5 }}>
          {product.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, pt: 1 }}>
          <Typography variant="h6" component="p" color="primary" sx={{ fontWeight: 700, fontSize: '20px' }}>
            {formatPrice(product.price)}
          </Typography>
          {product.oldPrice > product.price && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: 'line-through' }}
            >
              {formatPrice(product.oldPrice)}
            </Typography>
          )}
        </Box>

        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            fontSize: '13px',
            color: isAvailable ? 'success.main' : 'error.main'
          }}
        >
          {getProductStatus(product)}{' '}
          <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>
            · Рейтинг {product.rating}/5
          </Box>
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, pt: 0, display: 'grid', gap: 1 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 40px', gap: 1 }}>
          <Button
            variant="contained"
            disabled={!isAvailable}
            onClick={() => onAddToCart(product, 1)}
            fullWidth
          >
            {isAvailable ? 'В корзину' : 'Недоступно'}
          </Button>

          <IconButton
            color={isFavorite ? 'error' : 'default'}
            aria-label={isFavorite ? `Убрать ${title} из избранного` : `Добавить ${title} в избранное`}
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(product.id)}
            sx={{
              border: 1,
              borderColor: isFavorite ? 'error.main' : 'divider',
              borderRadius: 1,
              width: 40,
              height: 40
            }}
          >
            {isFavorite ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
          </IconButton>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
          <Button
            component={Link}
            to={`/catalog/${product.id}`}
            variant="outlined"
            color="secondary"
            size="small"
          >
            Подробнее
          </Button>

          <Button
            variant="outlined"
            color="primary"
            size="small"
            onClick={() => onQuickOrder(title)}
          >
            Заказать
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
