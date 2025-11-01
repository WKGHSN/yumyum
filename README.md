# 🍽️ YumYum - Доставка готових страв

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

## 🛠️ Технологічний стек

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Storage**: LocalStorage (кошик, замовлення, користувач)

## Автори
Коростельова Наталія, Березова Євгенія, Дика Тетяна

Створено з ❤️ для гурманів


**Смачного! 🍽️✨**
