import { Alert, Box, Button } from '@mui/material';
import ProductCard from './ProductCard';

function ProductList({
  products,
  favorites,
  onAddToCart,
  onToggleFavorite,
  onQuickOrder,
  onResetFilters
}) {
  if (products.length === 0) {
    return (
      <Alert
        severity="info"
        action={
          onResetFilters ? (
            <Button color="inherit" size="small" onClick={onResetFilters}>
              Сбросить фильтры
            </Button>
          ) : null
        }
      >
        По выбранным условиям товары не найдены. Попробуйте изменить запрос или параметры фильтрации.
      </Alert>
    );
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, minmax(0, 1fr))',
          md: 'repeat(3, minmax(0, 1fr))'
        },
        gap: 2.5
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
          onQuickOrder={onQuickOrder}
        />
      ))}
    </Box>
  );
}

export default ProductList;
