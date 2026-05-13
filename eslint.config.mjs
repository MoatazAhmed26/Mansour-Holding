import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // We serve static assets from public/ locally — next/image optimization not needed
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
