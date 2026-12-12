// 正式版发布后运行 node scripts/check-registries.mjs。只读检查，不需要 npm 登录。
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import pkg from '../package.json' with { type: 'json' }

// 和 DSH 预检一样走 pnpm view，不能只看同步任务状态或用带版本号的 URL 绕过旧缓存。
function checkLatest(registry) {
  const manifest = JSON.parse(execFileSync('pnpm', [
    'view', pkg.name, 'name', 'version', 'dsh', 'dist', '--json', `--registry=${registry}`, '--fetch-retries=0',
  ], { encoding: 'utf8', timeout: 20000 }))
  assert.equal(manifest.name, pkg.name)
  assert.equal(manifest.version, pkg.version, `${registry} 按包名解析到 ${manifest.version}，预期 ${pkg.version}`)
  assert.equal(manifest.dsh?.bundle?.patch, pkg.dsh.bundle.patch, `${registry} 缺少正确的 dsh.bundle.patch`)
  assert.match(manifest.dist?.integrity, /^sha512-\S+$/)
  return manifest.dist.integrity
}

test(`顾问 ${pkg.version}：npm 官方源和中国大陆镜像源均可按包名解析同一组合包`, () => {
  const official = checkLatest('https://registry.npmjs.org/')
  const mirror = checkLatest('https://registry.npmmirror.com/')
  assert.equal(mirror, official, '两个源声明的安装包完整性校验值不一致')
})
