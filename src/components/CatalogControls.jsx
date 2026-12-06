import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from '@mui/material';

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'Все товары' },
  { value: 'shoes', label: 'Обувь (бутсы)' },
  { value: 'balls', label: 'Мячи' },
  { value: 'equipment', label: 'Экипировка' },
  { value: 'popular', label: 'Популярные' },
  { value: 'new', label: 'Новинки' },
  { value: 'favorites', label: 'Избранное' }
];

function CatalogControls({
  selectedCategory,
  minPrice,
  maxPrice,
  hasActiveFilters,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
  onResetFilters
}) {
  return (
    <Paper
      component="aside"
      aria-label="Фильтры товаров"
      variant="outlined"
      sx={{ position: { md: 'sticky' }, top: { md: 20 } }}
    >
      <Accordion defaultExpanded disableGutters elevation={0}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Фильтры товаров
          </Typography>
        </AccordionSummary>

        <AccordionDetails sx={{ pt: 0, display: 'grid', gap: 2 }}>
          <FormControl component="fieldset">
            <FormLabel component="legend" sx={{ fontWeight: 600, fontSize: 14, mb: 0.5 }}>
              Категория экипировки
            </FormLabel>
            <RadioGroup
              name="category"
              value={selectedCategory}
              onChange={(event) => onCategoryChange(event.target.value)}
            >
              {CATEGORY_OPTIONS.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  control={<Radio size="small" />}
                  label={option.label}
                  sx={{ '& .MuiFormControlLabel-label': { fontSize: 14 } }}
                />
              ))}
            </RadioGroup>
          </FormControl>

          <Divider />

          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
              Диапазон цены (руб.)
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TextField
                id="price-from"
                label="От"
                type="number"
                size="small"
                value={minPrice}
                onChange={(event) => onMinPriceChange(event.target.value)}
                placeholder="0"
                slotProps={{ htmlInput: { min: 0 } }}
                fullWidth
              />
              <Typography color="text.secondary">—</Typography>
              <TextField
                id="price-to"
                label="До"
                type="number"
                size="small"
                value={maxPrice}
                onChange={(event) => onMaxPriceChange(event.target.value)}
                placeholder="25000"
                slotProps={{ htmlInput: { min: 0 } }}
                fullWidth
              />
            </Box>
          </Box>

          <Button
            variant="outlined"
            color="secondary"
            disabled={!hasActiveFilters}
            onClick={onResetFilters}
            fullWidth
          >
            Сбросить фильтры
          </Button>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}

export default CatalogControls;
