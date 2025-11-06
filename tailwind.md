### Самые популярные утилиты Tailwind (кратко)

- **Отступы**
  - **margin**: `m-0 m-2 mx-4 my-6 mt-10`
  - **padding**: `p-0 p-2 px-4 py-6 pt-10`
- **Размеры**
  - **ширина/высота**: `w-full w-screen w-64 max-w-7xl h-10 min-h-screen`
- **Цвета и фон**
  - **текст**: `text-black text-white text-zinc-700`
  - **фон**: `bg-white bg-zinc-50 bg-gradient-to-r from-indigo-500 to-purple-500`
  - **непрозрачность**: `opacity-0 opacity-50`
- **Типографика**
  - **размер**: `text-xs sm:text-sm md:text-base lg:text-xl`
  - **начертание**: `font-light font-medium font-bold`
  - **межстрочный**: `leading-none leading-tight`
  - **треккинг**: `tracking-tight tracking-wide`
- **Flex и Grid**
  - `flex inline-flex flex-col flex-row`
  - выравнивание: `items-center justify-between gap-4`
  - grid: `grid grid-cols-1 md:grid-cols-2 gap-6`
- **Бордеры и радиусы**
  - `border border-zinc-200 border-t`
  - `rounded rounded-md rounded-xl rounded-full`
- **Позиционирование**
  - `relative absolute fixed inset-0 top-0 left-1/2 -translate-x-1/2 z-50`
- **Тени и эффекты**
  - `shadow-sm shadow-lg shadow-none`
  - `ring-1 ring-zinc-200 focus:ring-2 focus:ring-indigo-500`
- **Трансформации и анимации**
  - `transform translate-x-2 rotate-3 scale-95`
  - `transition transition-colors duration-200 ease-out`
- **Скролл/переполнение**
  - `overflow-hidden overflow-x-auto`
- **Курсор/выделение/клики**
  - `cursor-pointer select-none pointer-events-none`
- **Вспомогательные**
  - видимость: `hidden block inline-flex`
  - обрезка текста: `truncate line-clamp-2`
  - аспект: `aspect-square aspect-video`
  - контейнер: `container mx-auto px-4`

### Варианты (breakpoints, состояния, тема)
- **Брейкпоинты**: `sm: md: lg: xl: 2xl:` — пример: `md:flex lg:grid`
- **Состояния**: `hover: focus: active: disabled: aria-...` — `hover:bg-zinc-100 focus:outline-none`
- **Темная тема**: `dark:` — `dark:bg-black dark:text-white`

### Произвольные значения (очень полезно)
- Любое значение в скобках:
  - `mt-[18px] w-[42rem] bg-[var(--card)] shadow-[0_10px_20px_rgba(0,0,0,0.06)]`
