import tsParser from "@typescript-eslint/parser"
import tsPlugin from "@typescript-eslint/eslint-plugin"

export default [
  {
    ignores: ["dist/**", "node_modules/**"],
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      "quotes": ["error", "double", { avoidEscape: true }],
      "jsx-quotes": ["error", "prefer-double"],

      "no-multi-spaces": ["error"],
      "object-curly-spacing": ["error", "always"],
      "object-curly-newline": ["error", { ImportDeclaration: "never", ExportDeclaration: "never" }],
      "quote-props": ["error", "consistent-as-needed"],

      "comma-dangle": ["error", "always-multiline"],
      "semi": ["error", "never"],

      "no-unused-vars": ["error", { varsIgnorePattern: "^_", args: "none", ignoreRestSiblings: true, vars: "all" }],

      "@typescript-eslint/consistent-type-imports": ["error", { prefer: "type-imports", disallowTypeAnnotations: true }],
    },
  },
]
