import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintPluginPrettier from "eslint-plugin-prettier";
import eslintPluginVue from "eslint-plugin-vue";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier";

const ignores = [
  "**/node_modules/**",
  "**/dist/**",
  "**/.*/**", // 忽略隐藏目录
  "scripts/**",
  "**/*.d.ts" // 修正：忽略类型声明文件
];

export default defineConfig(
  // 通用配置
  {
    ignores,
    extends: [js.configs.recommended, ...tseslint.configs.recommended, eslintConfigPrettier],
    plugins: {
      prettier: eslintPluginPrettier
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: tseslint.parser
    },
    rules: {
      // "prettier/prettier": "error",
      "no-var": "error"
    }
  },
  // 前端配置（浏览器环境）
  {
    ignores,
    files: ["apps/frontend/**/*.{js,ts,vue,jsx,tsx}", "packages/components/**/*.{js,ts,vue,jsx,tsx}"],
    extends: [...eslintPluginVue.configs["flat/recommended"], eslintConfigPrettier],
    languageOptions: {
      globals: {
        ...globals.browser
      },
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: "latest",
        sourceType: "module"
      }
    }
  },
  // 后端配置（Node.js 环境）
  {
    ignores,
    files: ["apps/backend/**/*.{js,ts}"],
    languageOptions: {
      globals: {
        ...globals.node
      }
    }
  },
  // CLI 和工具包配置（Node.js 环境）
  {
    ignores,
    // files: ["packages/cli/**/*.{js,ts}", "packages/utils/**/*.{js,ts}"],
    languageOptions: {
      globals: {
        ...globals.node
      }
    }
  },
  // 文档配置
  {
    ignores,
    files: ["docs/**/*.{js,ts}"],
    languageOptions: {
      globals: {
        ...globals.node // 或者 browser，取决于 docs 的用途
      }
    }
  }
);
