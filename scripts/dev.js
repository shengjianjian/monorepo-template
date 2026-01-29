// 开发环境打包，支持文件监听和热重载
import { watch } from "rollup";
import { getRollupConfigs, clearDist } from "./buildBase.js";

function formatTime(ms) {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

function getTimestamp() {
  return new Date().toLocaleTimeString("zh-CN", { hour12: false });
}

async function dev() {
  const configs = await getRollupConfigs();
  const packageNames = Object.keys(configs);

  console.log("\n👀 启动开发模式...");
  console.log(`📦 监听 ${packageNames.length} 个包: ${packageNames.join(", ")}\n`);
  console.log("─".repeat(50));

  for (const name of Object.keys(configs)) {
    clearDist(name);
    const config = configs[name];
    const watcher = watch(
      config.output.map(o => ({
        input: config.input,
        output: o,
        plugins: config.plugins,
        external: config.external,
        watch: config.watch
      }))
    );

    watcher.on("event", event => {
      const timestamp = getTimestamp();
      
      if (event.code === "START") {
        console.log(`\n🔄 [${timestamp}] [${name}] 开始监听文件变化...`);
      } else if (event.code === "ERROR") {
        console.error(`\n❌ [${timestamp}] [${name}] 构建失败!`);
        if (event.error) {
          console.error(`   📍 位置: ${event.error.loc?.file || "未知"}`);
          console.error(`   💬 错误: ${event.error.message}`);
          if (event.error.frame) {
            console.error(`   📝 代码:\n${event.error.frame}`);
          }
        }
      } else if (event.code === "BUNDLE_START") {
        console.log(`⚡ [${timestamp}] [${name}] 正在构建...`);
      } else if (event.code === "BUNDLE_END") {
        const duration = formatTime(event.duration);
        console.log(`✅ [${timestamp}] [${name}] 构建完成 ⏱️  ${duration}`);
      } else if (event.code === "END") {
        console.log(`👀 [${timestamp}] [${name}] 等待文件变化...`);
      }
    });
  }

  console.log("\n💡 按 Ctrl+C 停止监听\n");
}

dev();
