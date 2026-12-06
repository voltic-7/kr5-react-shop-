import {
  Box,
  Breadcrumbs,
  Button,
  Link as MuiLink,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';

function ContactsPage() {
  return (
    <Box component="main" id="main" className="app-main" sx={{ display: 'grid', gap: 3 }}>
      <Breadcrumbs aria-label="Хлебные крошки">
        <MuiLink component={Link} to="/" underline="hover" color="inherit">
          Главная
        </MuiLink>
        <Typography color="text.primary">Контакты</Typography>
      </Breadcrumbs>

      <Box>
        <Typography variant="h4" component="h1" className="section-title" sx={{ fontWeight: 700, mb: 1.5 }}>
          Контактная информация
        </Typography>
        <Typography color="text.secondary">
          Мы всегда рады ответить на вопросы о футбольной экипировке, инвентаре, оптовых поставках и доставке.
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 } }}>
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            p: 0,
            m: 0,
            display: 'grid',
            gap: 1.75,
            fontSize: '16px'
          }}
        >
          <li>
            <strong>Телефон горячей линии:</strong>{' '}
            <MuiLink href="tel:+78005553535" sx={{ fontWeight: 700 }}>
              8 (800) 555-35-35
            </MuiLink>{' '}
            (звонок бесплатный по России)
          </li>
          <li>
            <strong>Электронная почта:</strong>{' '}
            <MuiLink href="mailto:footballstore@gmail.com">
              footballstore@gmail.com
            </MuiLink>
          </li>
          <li>
            <strong>Адрес шоурума:</strong> г. Москва, ул. Спортивная, д. 10, стр. 2
          </li>
          <li>
            <strong>Режим работы:</strong> Пн–Вс с 09:00 до 21:00 (без выходных и перерывов)
          </li>
        </Box>
      </Paper>

      <Box component="section" sx={{ display: 'grid', gap: 1.5 }}>
        <Typography variant="h5" component="h2" className="section-title" sx={{ fontWeight: 700, width: 'fit-content' }}>
          Способы связи с нами
        </Typography>
        <Typography color="text.secondary">
          Вы можете оформить заявку на экипировку через онлайн-форму или направить обращение нашей службе заботы о клиентах.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button component={Link} to="/order" variant="contained">
            Оформить заявку онлайн
          </Button>
          <Button component={Link} to="/feedback" variant="outlined" color="secondary">
            Написать обращение
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}

export default ContactsPage;
