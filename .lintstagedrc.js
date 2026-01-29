export default {
  "*.{js,ts,mjs,cjs,json,tsx,css,less,scss,vue,html}": filenames =>
    `cspell --no-progress --no-must-find-files ${filenames.join(" ")}`,
  "*.{js,ts,vue}": ["prettier --write", "eslint"],
  "*.{json,css,less,scss,html,md}": ["prettier --write"]
};
