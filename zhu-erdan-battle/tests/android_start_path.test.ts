import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Android MainActivity startPath safety', () => {
  it('uses a leading slash in setStartPath so Capacitor builds https://localhost/index.html?appv=...', () => {
    const javaPath = path.resolve(
      __dirname,
      '../android/app/src/main/java/com/zhuerdan/battle/MainActivity.java',
    );
    const src = fs.readFileSync(javaPath, 'utf8');
    expect(src).toContain('"/index.html?appv=" + versionCode');
    expect(src).toContain('normalizeStartPath');
    expect(src).not.toMatch(/setStartPath\(\s*"index\.html/);
  });
});
