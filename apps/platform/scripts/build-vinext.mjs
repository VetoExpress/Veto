import { spawnSync } from "node:child_process"
import { createRequire } from "node:module"
import { homedir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

if (process.env.WORKERS_CI === "1") {
  process.env.SWC_NATIVE_BINDING_CACHE ??= join(homedir(), ".cache", "swc")
  process.env.SWC_NATIVE_BINDING_CACHE_SKIP_SECURITY_CHECK = "1"
}

const require = createRequire(import.meta.url)
const vitePackagePath = require.resolve("vite/package.json")
const vitePackage = require(vitePackagePath)
const viteBin = join(dirname(vitePackagePath), vitePackage.bin.vite)
const appRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const result = spawnSync(process.execPath, [viteBin, "build"], {
  cwd: appRoot,
  env: process.env,
  stdio: "inherit",
})

if (result.error) {
  console.error(result.error)
  process.exit(1)
}

process.exit(result.status ?? 1)
