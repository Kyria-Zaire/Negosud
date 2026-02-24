// ESLint flat config - étendre selon besoins (NestJS / TypeScript)
export default [
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: { ecmaVersion: 2022, sourceType: 'module' },
      globals: { process: 'readonly', __dirname: 'readonly', module: 'readonly', require: 'readonly' },
    },
    rules: { 'no-unused-vars': 'warn' },
  },
];
