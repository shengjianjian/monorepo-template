export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "body-leading-blank": [2, "always"],
    "footer-leading-blank": [1, "always"],
    "header-max-length": [2, "always", 108],
    "subject-empty": [2, "never"],
    "type-empty": [2, "never"],
    "subject-case": [0],
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
        "wip",
        "workflow",
        "types",
        "release"
      ]
    ]
  },
  prompt: {
    types: [
      { value: "feat", name: "✨ feat:     新增功能" },
      { value: "fix", name: "🐛 fix:      修复缺陷" },
      { value: "docs", name: "📝 docs:     文档更新" },
      { value: "style", name: "💄 style:    代码格式" },
      { value: "refactor", name: "♻️ refactor: 代码重构" },
      { value: "perf", name: "⚡ perf:     性能优化" },
      { value: "test", name: "✅ test:     测试相关" },
      { value: "build", name: "📦 build:    构建相关" },
      { value: "ci", name: "🎡 ci:       持续集成" },
      { value: "chore", name: "🔧 chore:    其他修改" },
      { value: "revert", name: "⏪ revert:   回退代码" },
      { value: "wip", name: "🚧 wip:      开发中" },
      { value: "workflow", name: "🔀 workflow: 工作流程" },
      { value: "types", name: "🏷️ types:    类型定义" },
      { value: "release", name: "🚀 release:  发布版本" }
    ],
    scopes: ["root", "docs", "apps", "packages", "backend", "frontend", "components", "utils", "cli", "config"],
    allowCustomScopes: true,
    skipQuestions: ["body", "footer", "footerPrefix", "breaking"],
    messages: {
      type: "📋 请选择提交类型:",
      scope: "📦 请选择提交范围(可选):",
      customScope: "✏️ 请输入自定义范围:",
      subject: "✍️ 请输入简短的提交描述:",
      body: '📝 请输入详细描述，使用 "|" 换行(可选):',
      breaking: "💥 列出 BREAKING CHANGES(可选):",
      footer: "🔗 关联已关闭的 issue，例如: #31, #34(可选):",
      confirmCommit: "✅ 确认提交以上信息？"
    }
  }
};
