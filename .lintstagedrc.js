export default {
  "*.{js,ts,mjs,cjs,json,tsx,css,less,scss,vue,html}": ["cspell lint --no-progress"],
  "*.{js,ts,vue}": ["prettier --write", "eslint"],
  "*.{json,css,less,scss,html,md}": ["prettier --write"]
};
