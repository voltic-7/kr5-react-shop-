import { useEffect, useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  Link as MuiLink,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Skeleton,
  TextField,
  Typography
} from '@mui/material';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { CATEGORY_LABELS, getPreparedProducts } from '../utils/productUtils';

const PAGE_SIZE = 6;

function CatalogPage({ favorites, onAddToCart, onToggleFavorite, onQuickOrder }) {
  const { category: routeCategory } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortType, setSortType] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);

  const activeCategory = routeCategory || selectedCategory;

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog() {
      try {
        setIsLoading(true);
        setError('');
        const loadedProducts = await getProducts({ signal: controller.signal });
        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не удалось загрузить каталог товаров.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  const visibleProducts = getPreparedProducts(products, {
    search: searchQuery,
    category: activeCategory,
    minPrice,
    maxPrice,
    sort: sortType,
    favorites
  });

  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedProducts = visibleProducts.slice(startIndex, startIndex + PAGE_SIZE);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    activeCategory !== 'all' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    sortType !== 'popular';

  function handleSearchChange(value) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handleCategoryChange(nextCategory) {
    setCurrentPage(1);
    if (routeCategory) {
      navigate(nextCategory === 'all' ? '/catalog' : `/category/${nextCategory}`);
    } else {
      setSelectedCategory(nextCategory);
    }
  }

  function handleMinPriceChange(value) {
    setMinPrice(value);
    setCurrentPage(1);
  }

  function handleMaxPriceChange(value) {
    setMaxPrice(value);
    setCurrentPage(1);
  }

  function handleSortChange(value) {
    setSortType(value);
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setSelectedCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setSortType('popular');
    setCurrentPage(1);
    if (routeCategory) {
      navigate('/catalog');
    }
  }

  function handlePageChange(_event, nextPage) {
    setCurrentPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const pageTitle = routeCategory
    ? `Категория: ${CATEGORY_LABELS[routeCategory] || routeCategory}`
    : 'Каталог футбольных товаров';

  return (
    <Box component="main" id="main" className="app-main" sx={{ display: 'grid', gap: 3 }}>
      <Breadcrumbs aria-label="Хлебные крошки">
        <MuiLink component={Link} to="/" underline="hover" color="inherit">
          Главная
        </MuiLink>
        {routeCategory ? (
          <MuiLink component={Link} to="/catalog" underline="hover" color="inherit">
            Каталог
          </MuiLink>
        ) : (
          <Typography color="text.primary">Каталог</Typography>
        )}
        {routeCategory && (
          <Typography color="text.primary">
            {CATEGORY_LABELS[routeCategory] || routeCategory}
          </Typography>
        )}
      </Breadcrumbs>

      <Box>
        <Typography variant="h4" component="h1" className="section-title" sx={{ fontWeight: 700, mb: 1.5 }}>
          {pageTitle}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          На этой странице представлен широкий ассортимент футбольной экипировки от ведущих производителей. Используйте фильтры для удобного поиска по категориям и цене.
        </Typography>
      </Box>

      {isLoading && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2.5
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((item) => (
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
          Не удалось загрузить каталог: {error}
        </Alert>
      )}

      {!isLoading && !error && (
        <Box className="catalog-layout">
          <CatalogControls
            selectedCategory={activeCategory}
            minPrice={minPrice}
            maxPrice={maxPrice}
            hasActiveFilters={hasActiveFilters}
            onCategoryChange={handleCategoryChange}
            onMinPriceChange={handleMinPriceChange}
            onMaxPriceChange={handleMaxPriceChange}
            onResetFilters={handleResetFilters}
          />

          <Box component="section" aria-label="Список экипировки" sx={{ display: 'grid', gap: 2 }}>
            <Paper
              variant="outlined"
              sx={{
                p: 1.5,
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 1.5,
                alignItems: { sm: 'center' }
              }}
            >
              <TextField
                id="catalog-search"
                label="Поиск экипировки"
                type="search"
                size="small"
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="По названию или описанию..."
                fullWidth
                slotProps={{
                  input: {
                    endAdornment: searchQuery ? (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          aria-label="Очистить поисковый запрос"
                          onClick={() => handleSearchChange('')}
                        >
                          <ClearIcon fontSize="small" />
                        </IconButton>
                      </InputAdornment>
                    ) : null
                  }
                }}
              />

              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 210 } }}>
                <InputLabel id="sort-select-label">Сортировка</InputLabel>
                <Select
                  labelId="sort-select-label"
                  id="sort-select"
                  value={sortType}
                  label="Сортировка"
                  onChange={(event) => handleSortChange(event.target.value)}
                >
                  <MenuItem value="popular">По популярности</MenuItem>
                  <MenuItem value="price-asc">Сначала дешевле</MenuItem>
                  <MenuItem value="price-desc">Сначала дороже</MenuItem>
                  <MenuItem value="name-asc">По названию (А-Я)</MenuItem>
                </Select>
              </FormControl>
            </Paper>

            <Typography variant="body2" color="text.secondary" aria-live="polite">
              Найдено товаров: <strong>{visibleProducts.length}</strong>
              {totalPages > 1 ? ` (страница ${safePage} из ${totalPages})` : ''}
            </Typography>

            <ProductList
              products={paginatedProducts}
              favorites={favorites}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              onQuickOrder={onQuickOrder}
              onResetFilters={hasActiveFilters ? handleResetFilters : null}
            />

            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1 }}>
                <Pagination
                  count={totalPages}
                  page={safePage}
                  onChange={handlePageChange}
                  color="primary"
                  shape="rounded"
                />
              </Box>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default CatalogPage;
