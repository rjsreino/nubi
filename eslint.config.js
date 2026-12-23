import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['**/node_modules/**', '**/dist/**', '**/coverage/**'] },
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: { allowDefaultProject: ['*.ts'] },
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // CLAUDE.md: "No `any`."
      '@typescript-eslint/no-explicit-any': 'error',
      // CLAUDE.md: "Handle every status explicitly, so a new one causes a type error."
      '@typescript-eslint/switch-exhaustiveness-check': [
        'error',
        { considerDefaultExhaustiveForUnions: false, requireDefaultForNonUnion: true },
      ],
    },
  },
  // Plain JS config files are not part of any tsconfig, so skip the type-aware rules there.
  { files: ['**/*.js'], extends: [tseslint.configs.disableTypeChecked] },
);
