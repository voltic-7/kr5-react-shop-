import { useEffect, useRef, useState } from 'react';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormHelperText,
  Link as MuiLink,
  MenuItem,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { submitOrder } from '../api/productsApi';
import FormField from '../components/FormField';
import { formatPhoneMask, validateOrderForm } from '../utils/formValidation';
import {
  calculateCartSummary,
  formatPrice,
  STORAGE_KEYS
} from '../utils/productUtils';

const EMPTY_FORM_DATA = {
  name: '',
  phone: '',
  email: '',
  date: '',
  topic: '',
  selectedProduct: '',
  category: '',
  delivery: 'courier',
  address: '',
  comment: '',
  agreement: false
};

function getInitialOrderForm(locationState) {
  let draft = {};
  const savedDraft = localStorage.getItem(STORAGE_KEYS.ORDER_DRAFT);

  if (savedDraft) {
    try {
      const parsed = JSON.parse(savedDraft);
      if (parsed && typeof parsed === 'object') {
        draft = parsed;
      }
    } catch {
      localStorage.removeItem(STORAGE_KEYS.ORDER_DRAFT);
    }
  }

  const nextState = {
    ...EMPTY_FORM_DATA,
    ...draft
  };

  if (locationState?.productTitle) {
    nextState.selectedProduct = locationState.productTitle;
    nextState.topic = 'product';
  }
  if (locationState?.category) {
    nextState.category = locationState.category;
  }

  return nextState;
}

function OrderPage({ cartItems, promoCode, onClearCart, onShowToast }) {
  const location = useLocation();
  const [formData, setFormData] = useState(() => getInitialOrderForm(location.state));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [submittedOrderNumber, setSubmittedOrderNumber] = useState('');

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const commentRef = useRef(null);

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;
  const cartSummary = calculateCartSummary(cartItems, promoCode);

  useEffect(() => {
    const hasDraftContent =
      formData.name.trim() !== '' ||
      formData.phone.trim() !== '' ||
      formData.email.trim() !== '' ||
      formData.date !== '' ||
      formData.topic !== '' ||
      formData.selectedProduct.trim() !== '' ||
      formData.category !== '' ||
      formData.address.trim() !== '' ||
      formData.comment.trim() !== '' ||
      formData.agreement;

    if (hasDraftContent) {
      localStorage.setItem(STORAGE_KEYS.ORDER_DRAFT, JSON.stringify(formData));
    } else {
      localStorage.removeItem(STORAGE_KEYS.ORDER_DRAFT);
    }
  }, [formData]);

  function handleFieldChange(event) {
    const { name, type, value, checked } = event.target;
    let nextValue = type === 'checkbox' ? checked : value;

    if (name === 'phone') {
      nextValue = formatPhoneMask(nextValue);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue
    }));
    setFormMessage('');
    setSubmittedOrderNumber('');
  }

  function focusFirstInvalid(currentErrors) {
    const order = [
      ['name', nameRef],
      ['phone', phoneRef],
      ['email', emailRef],
      ['topic', null],
      ['comment', commentRef],
      ['agreement', null]
    ];

    for (const [key, ref] of order) {
      if (currentErrors[key]) {
        if (ref?.current) {
          ref.current.focus();
        } else {
          document.getElementById(`field-${key}`)?.focus();
        }
        break;
      }
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage('Проверьте правильность заполнения полей формы.');
      focusFirstInvalid(errors);
      onShowToast('Исправьте ошибки в форме', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await submitOrder({
        ...formData,
        cartItems
      });

      setSubmittedOrderNumber(response.orderNumber);
      setFormMessage('');
      setFormData(EMPTY_FORM_DATA);
      setIsSubmitted(false);
      localStorage.removeItem(STORAGE_KEYS.ORDER_DRAFT);

      if (cartItems.length > 0) {
        onClearCart(true);
      }

      onShowToast(`Заказ ${response.orderNumber} успешно оформлен!`, 'success');
    } catch {
      setFormMessage('Не удалось отправить заявку. Попробуйте ещё раз.');
      onShowToast('Ошибка при отправке заявки', 'error');
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleResetDraft() {
    setFormData(EMPTY_FORM_DATA);
    setFormMessage('');
    setSubmittedOrderNumber('');
    setIsSubmitted(false);
    localStorage.removeItem(STORAGE_KEYS.ORDER_DRAFT);
    onShowToast('Черновик формы очищен', 'info');
  }

  return (
    <Box component="main" id="main" className="app-main" sx={{ display: 'grid', gap: 3 }}>
      <Breadcrumbs aria-label="Хлебные крошки">
        <MuiLink component={Link} to="/" underline="hover" color="inherit">
          Главная
        </MuiLink>
        <Typography color="text.primary">Оформление заявки</Typography>
      </Breadcrumbs>

      <Box>
        <Typography variant="h4" component="h1" className="section-title" sx={{ fontWeight: 700, mb: 1.5 }}>
          Оформление заявки на экипировку
        </Typography>
        <Typography color="text.secondary">
          Заполните форму ниже для заказа товаров или получения консультации по экипировке. Наш специалист свяжется с вами в течение 15 минут для уточнения деталей.
        </Typography>
      </Box>

      {cartSummary.count > 0 && !submittedOrderNumber && (
        <Alert
          severity="info"
          action={
            <Button component={Link} to="/cart" color="inherit" size="small">
              Открыть корзину
            </Button>
          }
        >
          В вашей корзине <strong>{cartSummary.count} шт.</strong> на сумму{' '}
          <strong>{formatPrice(cartSummary.total)}</strong>. При отправке заявки заказ будет оформлен с этими товарами.
        </Alert>
      )}

      {submittedOrderNumber && (
        <Paper variant="outlined" className="order-success-card">
          <CheckCircleOutlineIcon color="success" sx={{ fontSize: 52 }} />
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mt: 1 }}>
            Заказ успешно оформлен!
          </Typography>
          <Typography className="order-success-card__number" color="primary">
            Номер вашего заказа: {submittedOrderNumber}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2.5 }}>
            Наш менеджер свяжется с вами в течение 15 минут для подтверждения адреса и доставки.
          </Typography>
          <Button component={Link} to="/catalog" variant="contained">
            Вернуться к покупкам
          </Button>
        </Paper>
      )}

      <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 } }}>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: 'grid', gap: 2 }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 2
            }}
          >
            <FormField
              label="Ваше имя"
              name="name"
              value={formData.name}
              error={isSubmitted ? errors.name : ''}
              onChange={handleFieldChange}
              placeholder="Иван Иванов"
              autoComplete="name"
              required
              inputRef={nameRef}
            />

            <FormField
              label="Номер телефона"
              name="phone"
              type="tel"
              value={formData.phone}
              error={isSubmitted ? errors.phone : ''}
              helperText="Формат: +7 (900) 000-00-00"
              onChange={handleFieldChange}
              placeholder="+7 (900) 000-00-00"
              autoComplete="tel"
              required
              inputRef={phoneRef}
            />

            <FormField
              label="Электронная почта"
              name="email"
              type="email"
              value={formData.email}
              error={isSubmitted ? errors.email : ''}
              onChange={handleFieldChange}
              placeholder="example@mail.ru"
              autoComplete="email"
              required
              inputRef={emailRef}
            />

            <FormField
              label="Желаемая дата связи"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleFieldChange}
            />

            <FormField
              label="Тема заявки"
              name="topic"
              value={formData.topic}
              error={isSubmitted ? errors.topic : ''}
              onChange={handleFieldChange}
              select
              required
            >
              <MenuItem value="">Выберите тему</MenuItem>
              <MenuItem value="product">Заказ товара</MenuItem>
              <MenuItem value="consultation">Консультация по размеру</MenuItem>
              <MenuItem value="delivery">Вопрос по доставке</MenuItem>
              <MenuItem value="wholesale">Оптовая заявка для команды</MenuItem>
            </FormField>

            <FormField
              label="Выбранный товар"
              name="selectedProduct"
              value={formData.selectedProduct}
              onChange={handleFieldChange}
              placeholder="Например: Бутсы Predator Pro"
            />

            <FormField
              label="Категория товара"
              name="category"
              value={formData.category}
              onChange={handleFieldChange}
              select
            >
              <MenuItem value="">Не выбрано</MenuItem>
              <MenuItem value="balls">Футбольные мячи</MenuItem>
              <MenuItem value="shoes">Бутсы и обувь</MenuItem>
              <MenuItem value="equipment">Вратарская экипировка и гетры</MenuItem>
            </FormField>

            <FormField
              label="Способ доставки"
              name="delivery"
              value={formData.delivery}
              onChange={handleFieldChange}
              select
            >
              <MenuItem value="courier">Курьерская доставка по Москве</MenuItem>
              <MenuItem value="cdek">Транспортная компания (СДЭК / Boxberry)</MenuItem>
              <MenuItem value="pickup">Самовывоз из магазина</MenuItem>
            </FormField>
          </Box>

          <FormField
            label="Адрес доставки"
            name="address"
            value={formData.address}
            onChange={handleFieldChange}
            placeholder="Город, улица, дом, квартира"
          />

          <FormField
            label="Комментарий к заявке"
            name="comment"
            value={formData.comment}
            error={isSubmitted ? errors.comment : ''}
            onChange={handleFieldChange}
            placeholder="Укажите размер обуви, пожелания по расцветке или удобное время звонка"
            as="textarea"
            inputRef={commentRef}
          />

          <Box>
            <FormControlLabel
              control={
                <Checkbox
                  id="field-agreement"
                  name="agreement"
                  checked={formData.agreement}
                  onChange={handleFieldChange}
                />
              }
              label="Я подтверждаю согласие на обработку персональных данных *"
            />
            {isSubmitted && errors.agreement && (
              <FormHelperText error sx={{ ml: 1.5 }}>
                {errors.agreement}
              </FormHelperText>
            )}
          </Box>

          {formMessage && (
            <Alert severity="warning" aria-live="polite">
              {formMessage}
            </Alert>
          )}

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isSubmitting}
              startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : null}
            >
              {isSubmitting ? 'Отправка заявки...' : 'Отправить заявку'}
            </Button>
            <Button
              type="button"
              variant="outlined"
              color="secondary"
              size="large"
              disabled={isSubmitting}
              onClick={handleResetDraft}
            >
              Очистить черновик
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}

export default OrderPage;
