export const STORAGE_KEYS = {
  CART: 'football_shop_cart',
  FAVORITES: 'football_shop_favorites',
  THEME: 'football_shop_theme',
  ORDER_DRAFT: 'kr5-react-shop-order-draft',
  FEEDBACK_DRAFT: 'kr5-react-shop-feedback-draft',
  PROMO: 'applied_promo'
};

export const CATEGORY_LABELS = {
  all: 'Все товары',
  shoes: 'Обувь (бутсы)',
  balls: 'Мячи',
  equipment: 'Экипировка',
  popular: 'Популярные',
  new: 'Новинки',
  favorites: 'Избранное'
};

/**
 * Преобразует относительный путь ресурса с учётом BASE_URL Vite.
 */
export function resolveAssetPath(path = '') {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

/**
 * Форматирует число в строку цены вида "12 000 руб.".
 */
export function formatPrice(price) {
  if (typeof price !== 'number' || Number.isNaN(price)) {
    return '0 руб.';
  }
  return `${price.toLocaleString('ru-RU')} руб.`;
}

/**
 * Вычисляет размер скидки в рублях.
 */
export function calculateDiscount(price, discountPercent) {
  if (!price || !discountPercent) return 0;
  return Math.round((price * discountPercent) / 100);
}

/**
 * Вычисляет итоговую цену товара с учётом скидки.
 */
export function calculateFinalPrice(price, discountPercent) {
  return price - calculateDiscount(price, discountPercent);
}

/**
 * Возвращает текстовый статус наличия товара.
 */
export function getProductStatus(product) {
  if (!product) return 'Неизвестно';
  return product.isAvailable ? 'В наличии' : 'Нет в наличии';
}

/**
 * Регистронезависимый поиск по названию и описанию товара.
 */
export function searchProducts(products, query = '') {
  const cleanQuery = String(query).trim().toLowerCase();
  if (!cleanQuery) {
    return products;
  }

  return products.filter((product) => {
    const title = (product.title || product.name || '').toLowerCase();
    const description = (product.description || '').toLowerCase();
    return title.includes(cleanQuery) || description.includes(cleanQuery);
  });
}

/**
 * Фильтрация товаров по категории или специальным группам (popular, new, favorites).
 */
export function filterProductsByCategory(products, category = 'all', favorites = []) {
  if (!category || category === 'all') {
    return products;
  }
  if (category === 'popular') {
    return products.filter((product) => product.isPopular);
  }
  if (category === 'new') {
    return products.filter((product) => product.isNew);
  }
  if (category === 'favorites') {
    return products.filter((product) => favorites.includes(product.id));
  }
  return products.filter((product) => product.category === category);
}

/**
 * Фильтрация товаров по диапазону цен (От / До).
 */
export function filterProductsByPrice(products, minPrice = '', maxPrice = '') {
  const min = minPrice === '' ? 0 : Number(minPrice);
  const max = maxPrice === '' ? Infinity : Number(maxPrice);

  return products.filter((product) => {
    if (!Number.isNaN(min) && product.price < min) return false;
    if (!Number.isNaN(max) && product.price > max) return false;
    return true;
  });
}

/**
 * Сортировка копии массива товаров без мутации исходного списка.
 */
export function sortProducts(products, sortType = 'popular') {
  const copy = [...products];

  if (sortType === 'price-asc') {
    return copy.sort((a, b) => a.price - b.price);
  }
  if (sortType === 'price-desc') {
    return copy.sort((a, b) => b.price - a.price);
  }
  if (sortType === 'name-asc' || sortType === 'title-asc') {
    return copy.sort((a, b) => {
      const nameA = a.title || a.name || '';
      const nameB = b.title || b.name || '';
      return nameA.localeCompare(nameB, 'ru');
    });
  }

  // По умолчанию — сначала популярные товары
  return copy.sort((a, b) => Number(Boolean(b.isPopular)) - Number(Boolean(a.isPopular)));
}

/**
 * Комплексная подготовка видимого списка товаров для каталога.
 */
export function getPreparedProducts(products, options = {}) {
  const {
    search = '',
    category = 'all',
    minPrice = '',
    maxPrice = '',
    sort = 'popular',
    favorites = []
  } = options;

  let result = [...products];
  result = searchProducts(result, search);
  result = filterProductsByCategory(result, category, favorites);
  result = filterProductsByPrice(result, minPrice, maxPrice);
  result = sortProducts(result, sort);
  return result;
}

/**
 * Подсчёт количества товаров, суммы, скидки по промокоду FOOTBALL10 и итога корзины.
 */
export function calculateCartSummary(cartItems, promoCode = '') {
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const normalizedPromo = promoCode.trim().toUpperCase();
  const discount = normalizedPromo === 'FOOTBALL10' ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  return { count, subtotal, discount, total, promoCode: normalizedPromo };
}

/**
 * Количество доступных к покупке товаров в каталоге.
 */
export function countAvailableProducts(products) {
  return products.filter((product) => product.isAvailable).length;
}

/**
 * Средняя цена товара в каталоге.
 */
export function calculateAveragePrice(products) {
  if (!products.length) return 0;
  const sum = products.reduce((acc, product) => acc + product.price, 0);
  return Math.round(sum / products.length);
}
