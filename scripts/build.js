// 统一进行打包，只针对公共库进行打包 业务代码可以自己进行打包
import { rollup } from "rollup";
import { getRollupConfigs, clearDist } from "./buildBase.js";
import terser from "@rollup/plugin-terser";

function formatTime(ms) {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

async function build() {
  const totalStart = Date.now();
  const packageNames = Object.keys(await getRollupConfigs());
  
  console.log("\n🚀 开始生产环境构建...");
  console.log(`📦 共 ${packageNames.length} 个包需要构建: ${packageNames.join(", ")}\n`);
  console.log("─".repeat(50));

  const configs = await getRollupConfigs();
  for (const name of Object.keys(configs)) {
    const pkgStart = Date.now();
    clearDist(name);
    const config = configs[name];
    
    console.log(`\n📂 [${name}] 开始构建...`);
    
    const bundle = await rollup({
      input: config.input,
      plugins: [...config.plugins, terser()],
      external: config.external
    });
    
    const tasks = [];
    for (const output of config.output) {
      tasks.push(bundle.write(output));
    }
    await Promise.all(tasks);
    
    const pkgTime = Date.now() - pkgStart;
    console.log(`✅ [${name}] 构建完成 ⏱️  ${formatTime(pkgTime)}`);
  }

  const totalTime = Date.now() - totalStart;
  console.log("\n" + "─".repeat(50));
  console.log(`\n🎉 全部构建完成!`);
  console.log(`⏱️  总耗时: ${formatTime(totalTime)}\n`);
}

build();
