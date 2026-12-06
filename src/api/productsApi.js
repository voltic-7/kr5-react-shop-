const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;

/**
 * Выполняет HTTP-запрос и возвращает распарсенный JSON.
 * Выбрасывает ошибку при неуспешном HTTP-статусе.
 */
async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }
  return response.json();
}

/**
 * Загружает весь каталог товаров из mock JSON (подготовка к GET /api/products).
 */
export async function getProducts(options = {}) {
  return requestJson(PRODUCTS_URL, options);
}

/**
 * Загружает один товар по числовому ID (подготовка к GET /api/products/:id).
 * Возвращает null, если товар не найден.
 */
export async function getProductById(productId, options = {}) {
  const numericId = Number(productId);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  const products = await getProducts(options);
  return products.find((product) => product.id === numericId) || null;
}

/**
 * Имитация асинхронной отправки заявки на сервер (подготовка к POST /api/orders).
 */
export async function submitOrder(orderPayload) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  const year = new Date().getFullYear();
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  return {
    orderNumber: `FS-${year}-${randomCode}`,
    createdAt: new Date().toISOString(),
    data: orderPayload
  };
}
