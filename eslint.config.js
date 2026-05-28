import js from '@eslint/js';
import pluginQuery from '@tanstack/eslint-plugin-query';
import eslintConfigPrettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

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
