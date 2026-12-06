import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Divider,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import ProductPicture from '../components/ProductPicture';
import { calculateCartSummary, formatPrice } from '../utils/productUtils';

function CartPage({
  cartItems,
  promoCode,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  onApplyPromo,
  onShowToast
}) {
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [confirmClear, setConfirmClear] = useState(false);

  const summary = calculateCartSummary(cartItems, promoCode);

  function handlePromoSubmit(event) {
    event.preventDefault();
    const code = promoInput.trim().toUpperCase();

    if (!code) {
      onApplyPromo('');
      onShowToast('Промокод снят', 'info');
      return;
    }

    if (code === 'FOOTBALL10') {
      onApplyPromo(code);
      onShowToast('Промокод FOOTBALL10 применён (-10%)', 'success');
    } else {
      onShowToast('Неверный промокод. Попробуйте FOOTBALL10', 'error');
    }
  }

  return (
    <Box component="main" id="main" className="app-main" sx={{ display: 'grid', gap: 3 }}>
      <Breadcrumbs aria-label="Хлебные крошки">
        <MuiLink component={Link} to="/" underline="hover" color="inherit">
          Главная
        </MuiLink>
        <Typography color="text.primary">Корзина</Typography>
      </Breadcrumbs>

      <Box>
        <Typography variant="h4" component="h1" className="section-title" sx={{ fontWeight: 700, mb: 1.5 }}>
          Корзина товаров
        </Typography>
        <Typography color="text.secondary">
          Здесь отображаются все выбранные вами товары. Вы можете изменить количество, применить промокод или перейти к оформлению заказа.
        </Typography>
      </Box>

      {cartItems.length === 0 ? (
        <Paper variant="outlined" sx={{ p: 5, textAlign: 'center', display: 'grid', gap: 2, justifyItems: 'center' }}>
          <ShoppingCartOutlinedIcon color="action" sx={{ fontSize: 64 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Ваша корзина пуста
          </Typography>
          <Typography color="text.secondary">
            Вы пока не добавили ни одного товара. Откройте каталог, чтобы выбрать экипировку.
          </Typography>
          <Button component={Link} to="/catalog" variant="contained" size="large">
            Перейти в каталог
          </Button>
        </Paper>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
            gap: 3,
            alignItems: 'start'
          }}
        >
          <Box sx={{ display: 'grid', gap: 2 }}>
            {/* Таблица для планшетов и десктопа */}
            <TableContainer component={Paper} variant="outlined" sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Table aria-label="Товары в корзине">
                <TableHead>
                  <TableRow>
                    <TableCell>Товар</TableCell>
                    <TableCell>Цена</TableCell>
                    <TableCell>Количество</TableCell>
                    <TableCell>Сумма</TableCell>
                    <TableCell align="right">Удалить</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cartItems.map((item) => {
                    const title = item.title || item.name;
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Box sx={{ width: 64, height: 64, flexShrink: 0 }}>
                              <ProductPicture
                                image={item.image}
                                imageResponsive={item.imageResponsive}
                                alt={title}
                                height={64}
                                sizes="64px"
                              />
                            </Box>
                            <Box>
                              <MuiLink
                                component={Link}
                                to={`/catalog/${item.id}`}
                                underline="hover"
                                sx={{ fontWeight: 600 }}
                              >
                                {title}
                              </MuiLink>
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                                {item.categoryName}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatPrice(item.price)}</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'inline-flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
                            <IconButton
                              size="small"
                              aria-label={`Уменьшить количество: ${title}`}
                              disabled={item.quantity <= 1}
                              onClick={() => onUpdateQuantity(item.id, -1)}
                            >
                              <RemoveIcon fontSize="small" />
                            </IconButton>
                            <Typography sx={{ px: 1.5, fontWeight: 600 }}>{item.quantity}</Typography>
                            <IconButton
                              size="small"
                              aria-label={`Увеличить количество: ${title}`}
                              disabled={item.quantity >= 99}
                              onClick={() => onUpdateQuantity(item.id, 1)}
                            >
                              <AddIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                          {formatPrice(item.price * item.quantity)}
                        </TableCell>
                        <TableCell align="right">
                          <IconButton
                            color="error"
                            aria-label={`Удалить товар ${title}`}
                            onClick={() => onRemoveFromCart(item.id)}
                          >
                            <DeleteOutlineIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Карточки для узких мобильных экранов */}
            <Stack spacing={1.5} sx={{ display: { xs: 'flex', sm: 'none' } }}>
              {cartItems.map((item) => {
                const title = item.title || item.name;
                return (
                  <Paper key={item.id} variant="outlined" sx={{ p: 2, display: 'grid', gap: 1.5 }}>
                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                      <Box sx={{ width: 64, height: 64, flexShrink: 0 }}>
                        <ProductPicture
                          image={item.image}
                          imageResponsive={item.imageResponsive}
                          alt={title}
                          height={64}
                          sizes="64px"
                        />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <MuiLink component={Link} to={`/catalog/${item.id}`} sx={{ fontWeight: 700 }}>
                          {title}
                        </MuiLink>
                        <Typography variant="body2" color="text.secondary">
                          {formatPrice(item.price)}
                        </Typography>
                      </Box>
                      <IconButton
                        color="error"
                        aria-label={`Удалить товар ${title}`}
                        onClick={() => onRemoveFromCart(item.id)}
                      >
                        <DeleteOutlineIcon />
                      </IconButton>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
                        <IconButton size="small" disabled={item.quantity <= 1} onClick={() => onUpdateQuantity(item.id, -1)}>
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{ px: 1.5, fontWeight: 600 }}>{item.quantity}</Typography>
                        <IconButton size="small" disabled={item.quantity >= 99} onClick={() => onUpdateQuantity(item.id, 1)}>
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 700 }}>
                        {formatPrice(item.price * item.quantity)}
                      </Typography>
                    </Box>
                  </Paper>
                );
              })}
            </Stack>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5 }}>
              <Button component={Link} to="/catalog" variant="outlined">
                ← Продолжить покупки
              </Button>

              {confirmClear ? (
                <Stack direction="row" spacing={1}>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => {
                      onClearCart();
                      setPromoInput('');
                      setConfirmClear(false);
                    }}
                  >
                    Подтвердить очистку
                  </Button>
                  <Button variant="outlined" onClick={() => setConfirmClear(false)}>
                    Отмена
                  </Button>
                </Stack>
              ) : (
                <Button variant="outlined" color="error" onClick={() => setConfirmClear(true)}>
                  Очистить корзину
                </Button>
              )}
            </Box>
          </Box>

          <Paper variant="outlined" sx={{ p: 3, display: 'grid', gap: 2, position: { md: 'sticky' }, top: { md: 84 } }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Сводка заказа
            </Typography>
            <Divider />

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography color="text.secondary">Всего товаров:</Typography>
              <Typography sx={{ fontWeight: 600 }}>{summary.count} шт.</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography color="text.secondary">Стоимость товаров:</Typography>
              <Typography>{formatPrice(summary.subtotal)}</Typography>
            </Box>

            {summary.discount > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', color: 'success.main' }}>
                <Typography>Скидка по промокоду (10%):</Typography>
                <Typography sx={{ fontWeight: 600 }}>-{formatPrice(summary.discount)}</Typography>
              </Box>
            )}

            <Divider />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Итого:
              </Typography>
              <Typography variant="h5" color="primary" sx={{ fontWeight: 800 }}>
                {formatPrice(summary.total)}
              </Typography>
            </Box>

            <Box component="form" onSubmit={handlePromoSubmit} sx={{ display: 'flex', gap: 1 }}>
              <TextField
                size="small"
                label="Промокод"
                placeholder="FOOTBALL10"
                value={promoInput}
                onChange={(event) => setPromoInput(event.target.value)}
                fullWidth
              />
              <Button type="submit" variant="outlined" sx={{ whiteSpace: 'nowrap' }}>
                Применить
              </Button>
            </Box>

            {summary.promoCode === 'FOOTBALL10' && (
              <Alert severity="success" sx={{ py: 0.5 }}>
                Промокод <strong>FOOTBALL10</strong> активен (-10%).
              </Alert>
            )}

            <Button component={Link} to="/order" variant="contained" size="large" fullWidth>
              Перейти к оформлению
            </Button>
          </Paper>
        </Box>
      )}
    </Box>
  );
}

export default CartPage;
