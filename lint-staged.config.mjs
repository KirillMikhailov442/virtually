export default {
  "apps/landing/**/*.{ts,tsx,js,jsx,mjs,cjs}": [
    "pnpm --filter @virtually/landing exec prettier --write",
    () => "pnpm --filter @virtually/landing exec next typegen",
    "pnpm --filter @virtually/landing exec eslint --fix",
  ],
  "apps/landing/**/*.{css,scss,json,html,md}":
    "pnpm --filter @virtually/landing exec prettier --write",
  "apps/web/**/*.{ts,tsx,js,jsx,mjs,cjs,css,scss,json,html,md}":
    "prettier --write",
  "{.github/workflows/*.{yml,yaml},scripts/*.{js,mjs},README.md,package.json,lint-staged.config.mjs}":
    "prettier --write",
};
