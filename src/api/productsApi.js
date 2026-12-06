const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`;

// Базовый запрос к JSON с проверкой HTTP-статуса
async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }
  return response.json();
}

// Загрузка всего каталога товаров
export async function getProducts(options = {}) {
  return requestJson(PRODUCTS_URL, options);
}

// Загрузка одного товара по числовому ID
export async function getProductById(productId, options = {}) {
  const numericId = Number(productId);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  const products = await getProducts(options);
  return products.find((product) => product.id === numericId) || null;
}

// Имитация асинхронной отправки заявки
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
