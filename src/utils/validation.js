const NAME_REGEX = /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ0-9\s'-]{2,50}$/;
const PHONE_REGEX = /^(\+?380|0)\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(data) {
  const errors = {};
  const name = data.name.trim();
  const phone = data.phone.trim();
  const email = data.email.trim();

  if (!name) {
    errors.name = "Введіть ім'я контакту.";
  } else if (!NAME_REGEX.test(name)) {
    errors.name = "Ім'я має містити від 2 до 50 символів (літери, цифри, пробіл, дефіс).";
  }

  if (!phone) {
    errors.phone = "Введіть номер телефону.";
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = "Формат телефону: +380XXXXXXXXX або 0XXXXXXXXX.";
  }

  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = "Введіть коректну адресу email (наприклад, name@mail.com).";
  }

  return errors;
}
