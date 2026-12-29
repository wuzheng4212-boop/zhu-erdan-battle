import fs from 'node:fs';
import path from 'node:path';
import { zipSync } from 'fflate';

const srcDir = process.argv[2] || path.resolve('public', 'books');
const outFile = process.argv[3] || path.resolve('..', 'books-bundle.zip');

if (!fs.existsSync(path.join(srcDir, 'index.json'))) {
  console.error(`未找到 index.json：${srcDir}`);
  process.exit(1);
}

const files = {};
function walk(dir, relBase = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      walk(full, rel);
    } else if (entry.isFile()) {
      files[rel] = new Uint8Array(fs.readFileSync(full));
    }
  }
}

console.log(`正在打包本地课件目录：${srcDir}`);
walk(srcDir);
// JPG/MP3 已压缩，level: 0 归档打包速度极快且解压内存占用最低
const zipped = zipSync(files, { level: 0 });
fs.writeFileSync(outFile, zipped);
console.log(`已生成本地导入包：${outFile} (${(zipped.byteLength / 1024 / 1024).toFixed(2)} MB)`);
