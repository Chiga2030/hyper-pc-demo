import { defineConfig } from "eslint/config";
import next from "eslint-config-next";
import tsparser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";

export default defineConfig([
  next,
  {
    files: ["**/*.ts", "**/*.tsx"], // <- обязательно!
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: "./tsconfig.json",
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },
  {
    files: ["**/*.tsx", "**/*.ts"],
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },


    'no-console': 'warn',
    'no-debugger': 'error',
    'spaced-comment': [ 'error', 'always', ],
    'block-spacing': 'error',
    'brace-style': [
      'error',
      '1tbs',
      {
        'allowSingleLine': false,
      },
    ],
    'comma-dangle': [ 'error', {
      'arrays': 'always',
      'objects': 'always',
      'imports': 'always',
      'exports': 'never',
      'functions': 'never',
    }, ],
    'comma-spacing': [ 'error', {
      'before': false,
      'after': true,
    }, ],
    'comma-style': [ 'error', 'last', ],
    'array-callback-return': 'error',
    'no-case-declarations': 'error',
    'no-confusing-arrow': 'error',
    'import/no-duplicates': [ 'error', {
      'considerQueryString': true,
    }, ],
    'no-useless-constructor': 'error',
    'prefer-rest-params': 'error',
    'template-curly-spacing': 'off',
    'no-var': 'error',
    'curly': [ 'error', 'all', ],
    'prefer-arrow-callback': 'error',
    'generator-star-spacing': [ 'error', 'before', ],
    'prefer-template': 'error',
    'prefer-const': 'error',
    'func-call-spacing': [ 'error', 'never', ],
    'func-style': [
      'error',
      'declaration',
      {
        'allowArrowFunctions': true,
      },
    ],
    'id-length': 'error',
    'implicit-arrow-linebreak': [ 'error', 'beside', ],
    'import/extensions': [
      'error',
      'never',
      {
        'svg': 'always',
        'jpg': 'always',
      },
    ],
    'import/first': 'error',
    'import/no-mutable-exports': 'error',
    'indent': [
      'error',
      2,
      {
        'SwitchCase': 1,
      },
    ],
    'key-spacing': 'error',
    'keyword-spacing': [ 'error', {
      'before': true,
      'after': true,
    }, ],
    'new-cap': 'error',
    'no-array-constructor': 'error',
    'no-cond-assign': 'error',
    'no-constant-condition': 'error',
    'no-control-regex': 'error',
    'no-dupe-args': 'error',
    'no-dupe-keys': 'error',
    'no-duplicate-case': 'error',
    'no-empty': 'error',
    'no-empty-character-class': 'error',
    'no-extra-boolean-cast': 'error',
    'no-mixed-operators': [ 'error', {
      'allowSamePrecedence': true,
    }, ],
    'no-multi-assign': 'error',
    'no-multiple-empty-lines': 'error',
    'no-nested-ternary': 'error',
    'no-new-object': 'error',
    'no-prototype-builtins': 'error',
    'no-sparse-arrays': 'error',
    'no-template-curly-in-string': 'error',
    'no-trailing-spaces': 'error',
    'no-undef': 'error',
    'no-underscore-dangle': [ 'error', {
      'allowAfterThis': true,
    }, ],
    'no-unneeded-ternary': 'error',
    'nonblock-statement-body-position': [ 'error', 'beside', ],
    'object-curly-newline': [ 'error', {
      'consistent': true,
    }, ],
    'object-curly-spacing': [ 'error', 'always', ],
    'object-property-newline': 'error',
    'one-var': [ 'error', 'never', ],
    'padded-blocks': [ 'error', 'never', ],
    'no-new-func': 'error',
    'no-loop-func': 'error',
    'no-new-wrappers': 'error',
    'no-param-reassign': 'error',
    'no-dupe-class-members': 'error',
    'no-eval': 'error',
    'no-const-assign': 'error',
    'no-else-return': 'error',
    'dot-notation': 'error',
    'quotes': [
      'error',
      'single',
      {
        'allowTemplateLiterals': true,
        'avoidEscape': true,
      },
    ],
    'wrap-iife': [ 'error', 'outside', ],
    'arrow-parens': [ 'error', 'as-needed', ],
    'arrow-spacing': 'error',
    'semi': [ 'error', 'never', ],
    'space-before-blocks': 'error',
    'space-before-function-paren': 'error',
    'space-in-parens': [ 'error', 'never', ],
    'space-infix-ops': [ 'error', {
      'int32Hint': false,
    }, ],
    'array-element-newline': [ 'error', {
      'minItems': 3,
    }, ],
    'array-bracket-newline': [ 'error', {
      'minItems': 3,
    }, ],
    'array-bracket-spacing': [
      'error',
      'always',
      {
        'singleValue': true,
      },
    ],
  },
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
]);
