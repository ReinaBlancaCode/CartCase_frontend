# CartCase - Сервис корзины для e-commerce платформы

## 📋 О проекте

**CartCase Frontend** - это пользовательский интерфейс для сервиса корзины e-commerce платформы. Приложение предоставляет интуитивно понятный интерфейс для управления корзиной: добавления товаров, применения промокодов, оформления заказов и просмотра каталога товаров.

### Ключевые особенности
-  Полное управление корзиной покупок
-  Современный адаптивный дизайн
-  Быстрая загрузка и отзывчивый интерфейс
-  Реальное время обновления данных
-  Полная поддержка мобильных устройств

## 🚀 Быстрый старт

### Предварительные требования
- Node.js 18+ 
- npm 9+

### Установка и запуск
```bash
# Клонирование репозитория
git clone <repository-url>
cd cartcase-frontend

# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Приложение будет доступно по адресу:
# http://localhost:3000
```

### Сборка для production
```bash
# Сборка проекта
npm run build
# или
yarn build
# или
pnpm build

# Просмотр сборки
npm run preview
# или
yarn preview
# или
pnpm preview
```

## 🛠 Технологический стек

### Основные технологии
- **React 18** - Библиотека для построения пользовательских интерфейсов
- **TypeScript 5** - Статическая типизация
- **Vite 5** - Сборщик и dev-сервер

### Роутинг
- **React Router v7** - Маршрутизация


### Управление состоянием
- **React Query** / **Redux Toolkit** / **Context API**  - Клиентское состояние (опционально)


### HTTP клиент
- **Axios**

### Тестирование
- **Vitest** / **Jest** - Unit тестирование
- **Cypress**  - E2E тестирование

### Инструменты разработки
- **ESLint** - Линтинг кода
- **Prettier** - Форматирование кода
- **Husky** - Git hooks
- **Commitlint** - Валидация коммитов

## 📁 Структура проекта (примерная)

```
src/
├── components/                 # React компоненты
│   ├── ui/                   # Базовые UI компоненты
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Card/
│   │   ├── Dialog/
│   │   ├── Badge/
│   │   └── index.ts
│   ├── layout/              # Компоненты макетов
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Sidebar/
│   │   └── Container/
│   ├── cart/                # Компоненты корзины
│   │   ├── CartItem/
│   │   ├── CartSummary/
│   │   ├── CartEmptyState/
│   │   └── CartActions/
│   ├── products/            # Компоненты товаров
│   │   ├── ProductCard/
│   │   ├── ProductGrid/
│   │   ├── ProductImage/
│   │   └── ProductActions/
│   └── promocodes/          # Компоненты промокодов
│       ├── PromoInput/
│       └── PromoBadge/
├── pages/                    # Страницы приложения
│   ├── CartPage/           # Страница корзины
│   ├── CatalogPage/        # Страница каталога
│   ├── ProductPage/        # Детальная страница товара
│   └── NotFoundPage/       # 404 страница
├── hooks/                   # Кастомные React хуки
│   ├── useCart.ts
│   ├── useProducts.ts
│   ├── usePromocode.ts
│   └── useToast.ts
├── services/                # Сервисы для работы с API
│   ├── api/
│   │   ├── client.ts      # HTTP клиент
│   │   ├── cart.ts        # Методы работы с корзиной
│   │   ├── products.ts    # Методы работы с товарами
│   │   ├── orders.ts      # Методы оформления заказов
│   │   └── promocodes.ts  # Методы работы с промокодами
│   └── cache/
│       └── redis.ts       # Работа с кэшем (симуляция)
├── stores/                  # Хранилища состояния
│   ├── cart.store.ts
│   ├── ui.store.ts
│   └── index.ts
├── types/                   # TypeScript типы
│   ├── cart.types.ts
│   ├── product.types.ts
│   ├── api.types.ts
│   └── index.ts
├── utils/                   # Вспомогательные функции
│   ├── format.ts          # Форматирование данных
│   ├── validation.ts      # Валидация
│   ├── constants.ts       # Константы
│   └── helpers.ts
├── styles/                  # Глобальные стили
│   ├── globals.css
│   ├── tailwind.css
│   └── animations.css
├── assets/                  # Статические ресурсы
│   ├── images/
│   ├── fonts/
│   └── icons/
├── App.tsx                  # Главный компонент
├── main.tsx                 # Точка входа
└── routes.tsx               # Конфигурация маршрутов
```

## 🎨 UI/UX Особенности

### Адаптивный дизайн
- **Десктоп**: 1280px - 1920px
- **Планшеты**: 768px - 1279px
- **Мобильные**: до 767px

### Состояния интерфейса
1. **Корзина пуста**
   - Сообщение "Ваша корзина пуста"
   - Кнопка "Перейти в каталог"
   - Иллюстрация пустой корзины

2. **Корзина с товарами**
   - Список товаров с карточками
   - Интерактивные счетчики количества
   - Блок промокода
   - Итоговый расчет
   - Кнопка "Оформить заказ"

3. **Загрузка данных**
   - Skeleton-экраны
   - Индикаторы загрузки
   - Состояние кнопок (disabled)

4. **Ошибки**
   - Валидация промокодов
   - Ошибки сети
   - Недостаточное количество товаров

### Интерактивные элементы
- **Кнопки**: Все состояния (default, hover, active, disabled)
- **Инпуты**: Валидация в реальном времени
- **Счетчики**: Ограничение по остаткам
- **Уведомления**: Toast-уведомления о действиях

##  Интеграция с Backend API

### Базовый URL
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
```

### Основные эндпоинты
```typescript
// Корзина
GET    /cart              // Получить корзину
POST   /cart/items        // Добавить товар
PUT    /cart/items/{id}   // Изменить количество
DELETE /cart/items/{id}   // Удалить товар
DELETE /cart              // Очистить корзину

// Промокоды
POST   /cart/promo        // Применить промокод
DELETE /cart/promo        // Удалить промокод

// Товары
GET    /products          // Получить каталог
GET    /products/{id}     // Получить товар

// Заказы
POST   /orders            // Оформить заказ
```

### Примеры использования
```typescript
// Работа с корзиной
import { cartApi } from '@/services/api/cart';

// Добавить товар
await cartApi.addItem({ productId: 1, quantity: 1 });

// Получить корзину
const cart = await cartApi.getCart();

// Применить промокод
await cartApi.applyPromoCode('PROMO10');
```

## ⚙️ Конфигурация

### Переменные окружения
Создайте файл `.env` в корне проекта:

```env
# Базовый URL API
VITE_API_URL=http://localhost:8000/api
```

##  Тестирование

### Unit тесты
```bash
# Запуск тестов
npm run test
# или
npm run test:watch

# Покрытие кода
npm run test:coverage
```

### E2E тестирование
```bash
# Запуск Cypress
npm run cypress:open

# Запуск Playwright
npm run test:e2e
```

## 📱 Поддержка браузеров

Приложение поддерживает современные браузеры:
- **Google Chrome** 129+
- **Mozilla Firefox** 118+
- **Safari** 16+
- **Microsoft Edge** 129+
- **Yandex.Browser** 22+

## 🚀 Производительность

### Оптимизации
- **Code splitting**: Разделение кода по маршрутам
- **Lazy loading**: Ленивая загрузка компонентов
- **Image optimization**: Оптимизация изображений

## 🔒 Безопасность

### Валидация данных
- Валидация промокодов (10 символов, латиница/цифры)
- Проверка диапазона количеств товаров
- Защита от XSS-инъекций

### Защита API
- Обработка ошибок сети

### Code style
```bash
# Проверка линтером
npm run lint

# Автоисправление ошибок
npm run lint:fix

# Форматирование кода
npm run format
```

### Коммиты
Используйте Conventional Commits:
- `feat:` Новая функциональность
- `fix:` Исправление бага
- `docs:` Изменение документации
- `style:` Форматирование кода
- `refactor:` Рефакторинг кода
- `test:` Добавление тестов
- `chore:` Обновление зависимостей


## 🔗 Полезные ссылки

- [Figma макеты](https://www.figma.com/design/FvE9egbcz28iAdtthmQjIZ/CartCase?node-id=7-4&p=f&t=yczOgu6jf8Hl9uDi-0)

### Планируется
- [ ] Темная тема
- [ ] История заказов
- [ ] Система рекомендаций
- [ ] Интеграция с платежными системами