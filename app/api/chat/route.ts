// app/api/chat/route.ts
import { NextResponse } from 'next/server';

const OPENAI_KEY = process.env.OPENAI_API_KEY; // ключ перевіряємо, але не використовуємо для mock

// Меню з 21 страви
const dishes = [
  { id: 1, name: "М'ясо з овочами гриль", price: 750 },
  { id: 2, name: "Риба з овочами гриль", price: 500 },
  { id: 3, name: "Овочі гриль", price: 250 },
  { id: 4, name: "Бургер \"Чікен & Фрі\"", price: 350 },
  { id: 5, name: "Бургер \"Біф & Фрі\"", price: 350 },
  { id: 6, name: "Бургер з беконом і цибулеві кільця", price: 500 },
  { id: 7, name: "Піца три перці", price: 300 },
  { id: 8, name: "Піца пепероні", price: 300 },
  { id: 9, name: "Піца м'ясна", price: 300 },
  { id: 10, name: "Пікмі коктейль", price: 300 },
  { id: 11, name: "Секрет Чімина", price: 300 },
  { id: 12, name: "Сігма бой", price: 300 },
  { id: 13, name: "Салат 'Цезар'", price: 250 },
  { id: 14, name: "Салат 'Садовий'", price: 250 },
  { id: 15, name: "Салат 'Версаль'", price: 250 },
  { id: 16, name: "Паста з морепродуктами", price: 250 },
  { id: 17, name: "Паста 'Домашня'", price: 250 },
  { id: 18, name: "Паста з сиром чеддер", price: 250 },
  { id: 19, name: "Десерт кохання", price: 200 },
  { id: 20, name: "Десерт 'Темна ніч'", price: 200 },
  { id: 21, name: "Десерт шоколадний", price: 200 },
];

// Максимальна кількість запитів = кількість страв + кілька загальних (приблизно 25)
const MAX_REQUESTS = 25;

// Тимчасовий лічильник запитів
let requestCount = 0;

export async function POST(req: Request) {
  const body = await req.json();
  const userPrompt = body.prompt || '';

  console.log('OPENAI_KEY встановлено:', !!OPENAI_KEY);

  requestCount++;
  if (requestCount > MAX_REQUESTS) {
    return NextResponse.json({
      reply: 'Досягнуто максимальну кількість тестових запитів для цього mock. Зробіть паузу або поповніть баланс для реальних запитів.',
    });
  }

  // Логіка mock-відповіді
  const lower = userPrompt.toLowerCase();

  // Загальні фрази
  if (lower.includes('привіт') || lower.includes('hello') || lower.includes('hi')) {
    return NextResponse.json({ reply: 'Привіт! 👋 Я ваш тестовий ШІ-асистент YumYum.' });
  }

  if (lower.includes('що порадиш') || lower.includes('романтична вечеря')) {
    const pizza = dishes.find(d => d.name.toLowerCase().includes('піца'));
    const dessert = dishes.find(d => d.name.toLowerCase().includes('десерт'));
    return NextResponse.json({
      reply: `Для романтичної вечері рекомендую:\n• ${pizza?.name} - ${pizza?.price}₴\n• ${dessert?.name} - ${dessert?.price}₴\n\nСмачного! ❤️`,
    });
  }

  // Вибір конкретної страви
  const foundDish = dishes.find(d => lower.includes(d.name.toLowerCase()));
  if (foundDish) {
    return NextResponse.json({
      reply: `Чудовий вибір! ${foundDish.name} коштує ${foundDish.price}₴. Рекомендую спробувати!`,
    });
  }

  // Відповідь за замовчуванням
  return NextResponse.json({
    reply: 'Цікаве питання! 🤔 Я тут, щоб допомогти вам з меню, стравами та рекомендаціями. Напишіть конкретну страву або запит про меню.',
  });
}
