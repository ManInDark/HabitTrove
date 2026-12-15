import unusedImports from "eslint-plugin-unused-imports";
import eslintConfigNext from "eslint-config-next";

const customEslintRules = {
  plugins: {
    "unused-imports": unusedImports,
  },
  rules: {
    "unused-imports/no-unused-imports": "warn",
    "@typescript-eslint/no-unused-vars": "off",
    "react/no-unescaped-entities": 0,
  },
};

const eslintConfig = [...eslintConfigNext, customEslintRules];

export default eslintConfig;
