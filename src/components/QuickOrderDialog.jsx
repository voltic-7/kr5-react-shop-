import { useRef, useState } from 'react';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormHelperText,
  MenuItem,
  Typography
} from '@mui/material';
import { submitOrder } from '../api/productsApi';
import { formatPhoneMask, validateQuickOrderForm } from '../utils/formValidation';
import FormField from './FormField';

function QuickOrderDialog({ open, productTitle, onClose, onShowToast }) {
  const [formData, setFormData] = useState({
    selectedProduct: productTitle || '',
    name: '',
    email: '',
    phone: '',
    date: '',
    topic: productTitle ? 'product' : '',
    comment: '',
    agreement: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const errors = validateQuickOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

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
  }

  function focusFirstInvalidField(currentErrors) {
    const fieldOrder = [
      ['name', nameRef],
      ['email', emailRef],
      ['phone', phoneRef],
      ['topic', null],
      ['agreement', null]
    ];

    for (const [key, ref] of fieldOrder) {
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
      focusFirstInvalidField(errors);
      onShowToast('Исправьте ошибки в форме быстрого заказа', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await submitOrder(formData);
      setOrderNumber(result.orderNumber);
      onShowToast(`Заказ ${result.orderNumber} оформлен!`, 'success');
    } catch {
      onShowToast('Не удалось отправить быструю заявку', 'error');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={isSubmitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="quick-order-dialog-title"
    >
      <DialogTitle id="quick-order-dialog-title">
        Быстрое оформление заявки
      </DialogTitle>

      {orderNumber ? (
        <>
          <DialogContent>
            <Box className="order-success-card" sx={{ mt: 1 }}>
              <CheckCircleOutlineIcon color="success" sx={{ fontSize: 48 }} />
              <Typography variant="h6" sx={{ mt: 1, fontWeight: 700 }}>
                Заявка успешно оформлена!
              </Typography>
              <Typography className="order-success-card__number" color="primary">
                Номер заказа: {orderNumber}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Менеджер свяжется с вами в течение 15 минут для подтверждения заказа
                {formData.selectedProduct ? ` («${formData.selectedProduct}»)` : ''}.
              </Typography>
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button variant="contained" onClick={onClose}>
              Закрыть
            </Button>
          </DialogActions>
        </>
      ) : (
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0 }}
        >
          <DialogContent dividers sx={{ display: 'grid', gap: 1.25, overflowY: 'auto' }}>
            {productTitle && (
              <Alert severity="info">
                Выбранный товар: <strong>{productTitle}</strong>
              </Alert>
            )}

            <FormField
              label="Ваше имя"
              name="name"
              value={formData.name}
              error={isSubmitted ? errors.name : ''}
              onChange={handleFieldChange}
              placeholder="Введите ваше имя"
              autoComplete="name"
              required
              inputRef={nameRef}
            />

            <FormField
              label="E-mail адрес"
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
              <MenuItem value="product">Заказ выбранного товара</MenuItem>
              <MenuItem value="consultation">Консультация по размеру</MenuItem>
              <MenuItem value="delivery">Уточнение условий доставки</MenuItem>
            </FormField>

            <FormField
              label="Комментарий к заявке"
              name="comment"
              value={formData.comment}
              onChange={handleFieldChange}
              placeholder="Укажите размер, расцветку или пожелания по доставке"
              as="textarea"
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
                label="Я согласен на обработку персональных данных *"
              />
              {isSubmitted && errors.agreement && (
                <FormHelperText error sx={{ ml: 1.5 }}>
                  {errors.agreement}
                </FormHelperText>
              )}
            </Box>
          </DialogContent>

          <DialogActions sx={{ px: 3, py: 2, gap: 1, flexShrink: 0 }}>
            <Button onClick={onClose} disabled={isSubmitting}>
              Закрыть
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              startIcon={isSubmitting ? <CircularProgress size={16} color="inherit" /> : null}
            >
              {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
            </Button>
          </DialogActions>
        </Box>
      )}
    </Dialog>
  );
}

export default QuickOrderDialog;
