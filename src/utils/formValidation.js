export const VALIDATION_PATTERNS = {
  name: /^[A-Za-zА-Яа-яЁё\s-]{2,50}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  phone: /^\+7\s\(\d{3}\)\s\d{3}-\d{2}-\d{2}$/
};

/**
 * Форматирует телефонный номер стандарта РФ: +7 (XXX) XXX-XX-XX.
 */
export function formatPhoneMask(rawValue = '') {
  if (!rawValue || rawValue === '+') {
    return '';
  }

  let digits = rawValue.replace(/\D/g, '');
  if (!digits) {
    return '';
  }

  // Позволяем пользователю стереть префикс "+7" клавишей Backspace
  if (digits === '7' && rawValue.startsWith('+7') && rawValue.length <= 3) {
    return '';
  }

  if (digits.startsWith('8')) {
    digits = `7${digits.slice(1)}`;
  }
  if (!digits.startsWith('7')) {
    digits = `7${digits}`;
  }

  let formatted = '+7';
  if (digits.length > 1) formatted += ` (${digits.substring(1, 4)}`;
  if (digits.length >= 5) formatted += `) ${digits.substring(4, 7)}`;
  if (digits.length >= 8) formatted += `-${digits.substring(7, 9)}`;
  if (digits.length >= 10) formatted += `-${digits.substring(9, 11)}`;

  return formatted;
}

function validateCommonContactFields(formData, errors) {
  const name = (formData.name || '').trim();
  const email = (formData.email || '').trim();
  const phone = (formData.phone || '').trim();

  if (!name) {
    errors.name = 'Введите ваше имя.';
  } else if (!VALIDATION_PATTERNS.name.test(name)) {
    errors.name = 'Имя должно содержать от 2 до 50 букв.';
  }

  if (!email) {
    errors.email = 'Введите e-mail адрес.';
  } else if (!VALIDATION_PATTERNS.email.test(email)) {
    errors.email = 'Введите корректный e-mail (например, name@mail.ru).';
  }

  if (!phone) {
    errors.phone = 'Введите номер телефона.';
  } else if (!VALIDATION_PATTERNS.phone.test(phone)) {
    errors.phone = 'Формат телефона: +7 (900) 000-00-00.';
  }
}

/**
 * Валидация основной формы заявки (/order).
 */
export function validateOrderForm(formData) {
  const errors = {};
  validateCommonContactFields(formData, errors);

  if (!(formData.topic || '').trim()) {
    errors.topic = 'Выберите тему заявки или товар.';
  }

  const comment = (formData.comment || '').trim();
  if (comment.length > 0 && comment.length < 10) {
    errors.comment = 'Комментарий должен содержать не менее 10 символов или быть пустым.';
  }

  if (!formData.agreement) {
    errors.agreement = 'Необходимо подтвердить согласие на обработку данных.';
  }

  return errors;
}

/**
 * Валидация формы быстрого заказа в модальном окне.
 */
export function validateQuickOrderForm(formData) {
  const errors = {};
  validateCommonContactFields(formData, errors);

  if (!(formData.topic || '').trim()) {
    errors.topic = 'Выберите тему заявки.';
  }

  if (!formData.agreement) {
    errors.agreement = 'Необходимо подтвердить согласие на обработку данных.';
  }

  return errors;
}

/**
 * Валидация формы обратной связи (/feedback).
 */
export function validateFeedbackForm(formData) {
  const errors = {};
  const name = (formData.name || '').trim();
  const email = (formData.email || '').trim();
  const message = (formData.message || '').trim();

  if (!name) {
    errors.name = 'Введите ваше имя.';
  } else if (!VALIDATION_PATTERNS.name.test(name)) {
    errors.name = 'Имя должно содержать от 2 до 50 букв.';
  }

  if (!email) {
    errors.email = 'Введите e-mail адрес.';
  } else if (!VALIDATION_PATTERNS.email.test(email)) {
    errors.email = 'Введите корректный e-mail (например, name@mail.ru).';
  }

  if (!message) {
    errors.message = 'Введите текст обращения.';
  } else if (message.length < 10) {
    errors.message = 'Сообщение должно содержать не менее 10 символов.';
  }

  return errors;
}
