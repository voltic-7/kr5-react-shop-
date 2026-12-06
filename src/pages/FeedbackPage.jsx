import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Link as MuiLink,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { submitOrder } from '../api/productsApi';
import FormField from '../components/FormField';
import ProductPicture from '../components/ProductPicture';
import { validateFeedbackForm } from '../utils/formValidation';
import { STORAGE_KEYS } from '../utils/productUtils';

const INITIAL_FEEDBACK = {
  name: '',
  email: '',
  message: ''
};

const SUPPORT_TEAM = [
  {
    title: 'На связи с клиентами',
    description: 'Быстро отвечает на сообщения и помогает с оформлением заказов онлайн.',
    image: 'images/admin.jpg',
    imageResponsive: 'admin',
    alt: 'Администратор службы заботы на связи'
  },
  {
    title: 'Контроль качества',
    description: 'Лично инспектирует каждую партию бутс и мячей перед отправкой покупателям.',
    image: 'images/admin1.jpg',
    imageResponsive: 'admin1',
    alt: 'Администратор отдела контроля качества'
  },
  {
    title: 'Индивидуальный подбор',
    description: 'Помогает подобрать оптимальный размер обуви и экипировки под особенности вашей игры.',
    image: 'images/admin2.jpg',
    imageResponsive: 'admin2',
    alt: 'Консультант по подбору экипировки'
  }
];

function getInitialFeedbackForm() {
  const saved = localStorage.getItem(STORAGE_KEYS.FEEDBACK_DRAFT);
  if (!saved) {
    return INITIAL_FEEDBACK;
  }
  try {
    const parsed = JSON.parse(saved);
    return { ...INITIAL_FEEDBACK, ...parsed };
  } catch {
    localStorage.removeItem(STORAGE_KEYS.FEEDBACK_DRAFT);
    return INITIAL_FEEDBACK;
  }
}

function FeedbackPage({ onShowToast }) {
  const [formData, setFormData] = useState(getInitialFeedbackForm);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const errors = validateFeedbackForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  useEffect(() => {
    const hasData =
      formData.name.trim() !== '' ||
      formData.email.trim() !== '' ||
      formData.message.trim() !== '';

    if (hasData) {
      localStorage.setItem(STORAGE_KEYS.FEEDBACK_DRAFT, JSON.stringify(formData));
    } else {
      localStorage.removeItem(STORAGE_KEYS.FEEDBACK_DRAFT);
    }
  }, [formData]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setSuccessMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      if (errors.name && nameRef.current) nameRef.current.focus();
      else if (errors.email && emailRef.current) emailRef.current.focus();
      else if (errors.message && messageRef.current) messageRef.current.focus();
      onShowToast('Проверьте поля формы обратной связи', 'error');
      return;
    }

    try {
      setIsSending(true);
      await submitOrder(formData);
      setSuccessMessage('Ваше сообщение успешно отправлено! Спасибо за обратную связь.');
      setFormData(INITIAL_FEEDBACK);
      setIsSubmitted(false);
      localStorage.removeItem(STORAGE_KEYS.FEEDBACK_DRAFT);
      onShowToast('Обращение отправлено', 'success');
    } catch {
      onShowToast('Не удалось отправить обращение', 'error');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <Box component="main" id="main" className="app-main" sx={{ display: 'grid', gap: 4 }}>
      <Breadcrumbs aria-label="Хлебные крошки">
        <MuiLink component={Link} to="/" underline="hover" color="inherit">
          Главная
        </MuiLink>
        <Typography color="text.primary">Обратная связь</Typography>
      </Breadcrumbs>

      <Box>
        <Typography variant="h4" component="h1" className="section-title" sx={{ fontWeight: 700, mb: 1.5 }}>
          Обратная связь с отделом заботы
        </Typography>
        <Typography color="text.secondary">
          Заполните форму ниже, чтобы отправить вопрос, отзыв или предложение администрации FootballShop.
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 }, maxWidth: 720 }}>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 2 }}>
          <FormField
            label="Ваше имя"
            name="name"
            value={formData.name}
            error={isSubmitted ? errors.name : ''}
            onChange={handleChange}
            placeholder="Иван"
            autoComplete="name"
            required
            inputRef={nameRef}
          />

          <FormField
            label="Ваш E-mail"
            name="email"
            type="email"
            value={formData.email}
            error={isSubmitted ? errors.email : ''}
            onChange={handleChange}
            placeholder="example@mail.ru"
            autoComplete="email"
            required
            inputRef={emailRef}
          />

          <FormField
            label="Текст обращения"
            name="message"
            value={formData.message}
            error={isSubmitted ? errors.message : ''}
            onChange={handleChange}
            placeholder="Напишите ваш вопрос, отзыв или предложение..."
            as="textarea"
            required
            inputRef={messageRef}
          />

          <Stack direction="row" spacing={2}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isSending}
              startIcon={isSending ? <CircularProgress size={18} color="inherit" /> : null}
            >
              {isSending ? 'Отправка...' : 'Отправить сообщение'}
            </Button>
          </Stack>

          {successMessage && (
            <Alert severity="success" aria-live="polite">
              {successMessage}
            </Alert>
          )}
        </Box>
      </Paper>

      <Box component="section" aria-labelledby="team-heading">
        <Typography id="team-heading" variant="h5" component="h2" className="section-title" sx={{ fontWeight: 700, mb: 1.5 }}>
          Команда поддержки
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2.5 }}>
          Наши специалисты всегда готовы оказать квалифицированную помощь в подборе инвентаря.
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2.5
          }}
        >
          {SUPPORT_TEAM.map((member) => (
            <Card key={member.title} variant="outlined">
              <Box sx={{ p: 1.5, pb: 0 }}>
                <ProductPicture
                  image={member.image}
                  imageResponsive={member.imageResponsive}
                  alt={member.alt}
                  height={280}
                />
              </Box>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {member.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {member.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default FeedbackPage;
