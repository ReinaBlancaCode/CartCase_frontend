import js from '@eslint/js';
import pluginQuery from '@tanstack/eslint-plugin-query';
import eslintConfigPrettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import featureSliced from '@conarti/eslint-plugin-feature-sliced';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      '@conarti/feature-sliced': featureSliced,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      // Запрещаем импорт CSS файлов (кроме модулей)
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['*.css', '!*.module.css'],
              message:
                'Используйте SCSS модули (.module.scss) вместо CSS файлов. Импортируйте через import styles from "./Component.module.scss"',
            },
            {
              group: ['*.scss', '!*.module.scss', '!@/app/styles/**', '!./styles/**'],
              message:
                'Используйте SCSS модули (.module.scss) с префиксом "module". Обычные .scss файлы только для глобальных стилей в src/app/styles/',
            },
          ],
        },
      ],
      // Предупреждаем о возможных проблемах с путями
      'import/no-unresolved': 'off', // отключаем, так как у нас алиасы
      '@conarti/feature-sliced/layers-slices': 'error',
      '@conarti/feature-sliced/absolute-relative': ['error', { alias: '@' }],
      '@conarti/feature-sliced/public-api': 'error',

      // 1. Максимальный размер всего файла
      // 300 строк — это индустриальный предел для фронтенда.
      // Если файл больше, значит компонент или виджет берет на себя слишком много (God Object).
      'max-lines': [
        'error',
        {
          max: 300,
          skipBlankLines: true,
          skipComments: true,
        },
      ],

      // 2. Максимальный размер функции (самого React-компонента или кастомного хука)
      // 100 строк (без учета пустых) — идеальный лимит.
      // Если верстки больше 100 строк, ее пора дробить на микро-компоненты.
      // Если логики больше 100 строк, ее нужно выносить в кастомный хук.
      'max-lines-per-function': [
        'error',
        {
          max: 100,
          skipBlankLines: true,
          skipComments: true,
          IIFEs: true,
        },
      ],

      // 3. Цикломатическая сложность
      // Максимум 10 ветвлений (if, else, ||, &&, тернарников) на одну функцию.
      // Запрещает писать нечитаемое спагетти из условных рендеров.
      complexity: ['error', 10],

      // 4. Максимальная вложенность
      // Запрещает "матрешки": например, if внутри map внутри if внутри компонента.
      'max-depth': ['error', 3],
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
      },
    },
  },
  {
    files: ['src/main.tsx', 'src/app/main.tsx', 'src/app/App.tsx', 'src/App.tsx'],
    rules: {
      'no-restricted-imports': 'off', // Отключаем правило для корня приложения
    },
  },
  ...pluginQuery.configs['flat/recommended'],
  eslintConfigPrettier,
]);
