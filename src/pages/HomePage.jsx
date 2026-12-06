import { useEffect, useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Paper,
  Skeleton,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import ProductList from '../components/ProductList';
import {
  calculateAveragePrice,
  countAvailableProducts,
  formatPrice,
  resolveAssetPath
} from '../utils/productUtils';

const ADVANTAGES = [
  'широкий ассортимент экипировки;',
  'только оригинальные бренды;',
  'профессиональные консультанты;',
  'быстрая доставка по всей стране.'
];

const REVIEWS = [
  {
    author: 'Алексей С.',
    text: '«Отличный магазин, бутсы подошли идеально, доставили точно в оговоренное время!»'
  },
  {
    author: 'Мария В.',
    text: '«Качество экипировки на высшем уровне, оригинальный бренд. Буду заказывать ещё.»'
  }
];

const FAQ_ITEMS = [
  {
    question: 'Как осуществляется доставка?',
    answer:
      'Мы доставляем курьером по городу, а также экспресс-службами по всей стране в течение 2–5 дней.'
  },
  {
    question: 'Какие способы оплаты доступны?',
    answer:
      'Вы можете оплатить банковской картой онлайн, по счёту, либо наличными при получении заказа.'
  }
];

function HomePage({ favorites, onAddToCart, onToggleFavorite, onQuickOrder }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');
        const data = await getProducts({ signal: controller.signal });
        setProducts(data);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  const popularProducts = products.filter((item) => item.isPopular).slice(0, 3);
  const availableCount = countAvailableProducts(products);
  const averagePrice = calculateAveragePrice(products);
  const heroBgUrl = resolveAssetPath('images/responsive/hero_pic.webp');

  return (
    <Box component="main" id="main" className="app-main" sx={{ display: 'grid', gap: 5 }}>
      <Box
        component="section"
        className="hero"
        sx={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.86), rgba(15, 23, 42, 0.9)), url('${heroBgUrl}')`
        }}
      >
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', md: '2.25rem' } }}>
          Футбольный магазин FootballShop
        </Typography>
        <Typography sx={{ maxWidth: 600, mx: 'auto', mb: 3.5, color: '#f1f5f9', fontSize: { xs: '1rem', md: '1.125rem' } }}>
          Всё для футбола: от профессиональных мячей и бутс до удобной экипировки.
          Играй как чемпион вместе с нами!
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
          <Button component={Link} to="/catalog" variant="contained" size="large">
            Перейти к товарам
          </Button>
          <Button
            component={Link}
            to="/order"
            variant="outlined"
            size="large"
            sx={{
              color: '#ffffff',
              borderColor: 'rgba(255, 255, 255, 0.65)',
              '&:hover': { borderColor: '#ffffff', backgroundColor: 'rgba(255, 255, 255, 0.08)' }
            }}
          >
            Оставить заявку
          </Button>
        </Stack>
      </Box>

      <Box component="section" aria-labelledby="advantages-heading">
        <Typography id="advantages-heading" variant="h5" component="h2" className="section-title" sx={{ fontWeight: 700, mb: 2 }}>
          Наши преимущества
        </Typography>
        <ul className="advantages-list">
          {ADVANTAGES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Box>

      <Box component="section" id="popular" aria-labelledby="popular-heading">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          <Typography id="popular-heading" variant="h5" component="h2" className="section-title" sx={{ fontWeight: 700 }}>
            Популярные товары
          </Typography>
          <Button component={Link} to="/catalog" variant="text">
            Смотреть весь каталог →
          </Button>
        </Box>

        {isLoading && (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
              gap: 2.5
            }}
          >
            {[1, 2, 3].map((item) => (
              <Skeleton key={item} variant="rounded" height={400} />
            ))}
          </Box>
        )}

        {!isLoading && error && (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={() => setReloadKey((k) => k + 1)}>
                Попробовать снова
              </Button>
            }
          >
            Не удалось загрузить популярные товары: {error}
          </Alert>
        )}

        {!isLoading && !error && (
          <ProductList
            products={popularProducts}
            favorites={favorites}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
            onQuickOrder={onQuickOrder}
          />
        )}
      </Box>

      <Box component="section" aria-labelledby="reviews-heading">
        <Typography id="reviews-heading" variant="h5" component="h2" className="section-title" sx={{ fontWeight: 700, mb: 2 }}>
          Отзывы клиентов
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: 2
          }}
        >
          {REVIEWS.map((review) => (
            <Paper key={review.author} variant="outlined" sx={{ p: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                {review.author}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                {review.text}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Box>

      <Box component="section" aria-labelledby="faq-heading">
        <Typography id="faq-heading" variant="h5" component="h2" className="section-title" sx={{ fontWeight: 700, mb: 2 }}>
          Часто задаваемые вопросы
        </Typography>
        <Box sx={{ display: 'grid', gap: 1.5 }}>
          {FAQ_ITEMS.map((faq) => (
            <Accordion key={faq.question} variant="outlined" disableGutters>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography sx={{ fontWeight: 700 }}>{faq.question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary">
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>

      <Box component="aside" className="aside-info">
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
          Специальное предложение
        </Typography>
        <Typography variant="body1" sx={{ mb: 1.5 }}>
          Скидка 15% на вратарскую экипировку до конца месяца, а также дополнительная скидка 10% в корзине по промокоду{' '}
          <strong>FOOTBALL10</strong>.
        </Typography>
        <Button component={Link} to="/cart" variant="outlined" size="small">
          Перейти в корзину
        </Button>
      </Box>

      {!isLoading && !error && products.length > 0 && (
        <Typography variant="body2" color="text.secondary">
          В каталоге: {products.length} товаров (в наличии: {availableCount}), средняя цена: {formatPrice(averagePrice)}
        </Typography>
      )}
    </Box>
  );
}

export default HomePage;
