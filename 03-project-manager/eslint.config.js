import globals from "globals";
import eslintReact from "@eslint-react/eslint-plugin";

export default [
  { ignores: ["dist/**", "node_modules/**"] },
  { files: ["**/*.{js,mjs,cjs,jsx}"], languageOptions: { globals: globals.browser } },
  eslintReact.configs.recommended,
  {
    rules: {
      "@eslint-react/no-use-context": "off",
      "@eslint-react/naming-convention-ref-name": "off",
      indent: ["error", 2],
    },
  },
];
