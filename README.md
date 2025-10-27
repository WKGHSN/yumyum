# 🍽️ YumYum - Доставка готових страв

Сучасний односторінковий сайт доставки їжі з функціями інтернет-магазину, побудований на Next.js 15 + TypeScript + Redux Toolkit + Tailwind CSS.

## ✨ Основні можливості

- 🎨 **Рожево-білий пікмі-дизайн** - мінімалістичний, сучасний і приємний
- 📱 **Повна адаптивність** - ідеально виглядає на ПК, планшетах і телефонах
- 🛒 **Кошик замовлень** - додавання, видалення, зміна кількості
- 👤 **Профіль користувача** - реєстрація, вхід, історія замовлень
- 📦 **Оформлення замовлень** - форма з адресою доставки
- 💳 **Платіжні системи** - Google Pay, Apple Pay, готівка (з готовими шаблонами)
- 🤖 **ШІ-Асистент** - рекомендації страв за настроєм і смаком
- 📱 **Інтеграція Telegram** - кнопка для замовлень через бот
- 💾 **LocalStorage** - збереження кошика та замовлень
- 🎯 **7 категорій страв** - Гриль, Бургери, Піца, Паста, Салати, Десерти, Напої

## 🚀 Швидкий старт

### Встановлення

```bash
# Встановити залежності
npm install

# Запустити в режимі розробки
npm run dev

# Відкрити http://localhost:3000
```

### Збірка для продакшену

```bash
# Створити production build
npm run build

# Запустити production сервер
npm start
```

## 📁 Структура проєкту

```
yumyum-app/
├── app/                    # Next.js App Router
│   ├── globals.css        # Глобальні стилі
│   ├── layout.tsx         # Головний layout
│   └── page.tsx           # Головна сторінка
├── components/
│   ├── layout/            # Layout компоненти
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Footer.tsx
│   │   └── Providers.tsx  # Redux Provider
│   └── ui/                # UI компоненти
│       ├── CategoryList.tsx
│       ├── DishCard.tsx
│       ├── DishDetails.tsx
│       ├── Cart.tsx
│       ├── CheckoutForm.tsx
│       ├── UserProfile.tsx
│       └── ChatAssistant.tsx
├── lib/
│   ├── redux/             # Redux store
│   │   ├── store.ts
│   │   ├── cartSlice.ts
│   │   ├── authSlice.ts
│   │   └── hooks.ts
│   ├── data/              # Дані
│   │   ├── dishes.json
│   │   └── categories.ts
│   └── utils/             # Утиліти
│       └── dishUtils.ts
├── types/                 # TypeScript типи
│   └── index.ts
├── public/
│   └── images/           # Зображення страв (prod1.svg - prod21.svg)
└── package.json
```

## 🎨 Дизайн і стилі

### Кольорова палітра

- **Primary (Рожевий)**: `#f43f5e` → `#be123c`
- **Pink**: `#FFE5EC` → `#FF8FA3`
- **Акценти**: Градієнти від primary до pink

### Шрифти

- **Основний**: Poppins (Google Fonts)
- **Розміри**: від 300 до 800 weight

### Ключові класи Tailwind

- `rounded-xl/2xl/3xl` - заокруглення
- `shadow-soft/card` - м'які тіні
- `from-primary-500 to-pink-500` - градієнти

## 🛠️ Технологічний стек

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Storage**: LocalStorage (кошик, замовлення, користувач)

## 🔧 Конфігурація

### Redux Store

Store налаштований з двома slice:
- `cartSlice` - управління кошиком
- `authSlice` - автентифікація та історія замовлень

### Tailwind

Розширена конфігурація з кастомними кольорами, тінями та радіусами у `tailwind.config.ts`.

## 💡 Додаткові можливості

### ШІ-Асистент

Асистент надає рекомендації на основі:
- Настрою користувача (веселий, сумний, голодний)
- Поєднання з напоями
- Типу страв (легкі, ситні)

**Підключення реального API:**

Відкрийте `components/ui/ChatAssistant.tsx` і знайдіть коментар з інструкціями для інтеграції з OpenAI API.

```typescript
// Приклад інтеграції OpenAI
import OpenAI from 'openai';

const openai = new OpenAI({ 
  apiKey: process.env.NEXT_PUBLIC_OPENAI_KEY 
});

// Використання у handleSend
const response = await openai.chat.completions.create({...});
```

### Платіжні системи

**Google Pay та Apple Pay** - готові UI та коментарі в `components/ui/CheckoutForm.tsx`.

Для підключення:
1. Зареєструйте Merchant ID
2. Додайте відповідні скрипти
3. Налаштуйте обробники платежів

## 📱 Інтеграція Telegram

Кнопка Telegram Bot у хедері веде на: `https://t.me/Smachnooo_bot`

Змініть посилання на ваш бот у:
- `components/layout/Header.tsx`
- `components/layout/Hero.tsx`

## 🎯 Категорії та страви

### 21 страва у 7 категоріях:

1. **Гриль** (3 страви)
2. **Бургери** (3 страви)
3. **Піца** (3 страви)
4. **Напої** (3: Секрет Чіміна, Пікмі, Сігма бой)
5. **Салати** (3 страви)
6. **Паста** (3 страви)
7. **Десерти** (3 страви)

Дані зберігаються у `lib/data/dishes.json`.

## 📊 Управління даними

### LocalStorage ключі:

- `yum_cart` - кошик
- `yum_auth` - дані користувача
- `yum_orders` - історія замовлень

## 🚀 Деплой

### Vercel (рекомендовано)

```bash
# Встановіть Vercel CLI
npm i -g vercel

# Задеплойте проєкт
vercel
```

### Інші платформи

- **Netlify**: підтримка Next.js
- **Railway**: Docker deploy
- **DigitalOcean**: App Platform

## 📝 Ліцензія

MIT License - використовуйте вільно для своїх проєктів!

## 🙏 Автор

Створено з ❤️ для гурманів України

---

**Смачного! 🍽️✨**
