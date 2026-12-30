import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { openSmartEduGs, SMARTEDU_GS_URL } from '../src/core/externalLink';

describe('SmartEdu GS external link security', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('uses exact https://basic.smartedu.cn/gs URL and prefers Android safe Intent bridge', () => {
    expect(SMARTEDU_GS_URL).toBe('https://basic.smartedu.cn/gs');

    const openUrl = vi.fn(() => true);
    (globalThis as any).window = {
      ZhuerdanExternalBrowser: { openUrl },
      open: vi.fn(),
    };

    const res = openSmartEduGs();
    expect(res).toEqual({ opened: true, via: 'android-intent' });
    expect(openUrl).toHaveBeenCalledTimes(1);
    expect(openUrl).toHaveBeenCalledWith('https://basic.smartedu.cn/gs');
    expect((globalThis as any).window.open).not.toHaveBeenCalled();
  });

  it('returns blocked message without loading WebView when Android has no browser', () => {
    (globalThis as any).window = {
      ZhuerdanExternalBrowser: { openUrl: () => false },
      open: vi.fn(),
    };

    const res = openSmartEduGs();
    expect(res.opened).toBe(false);
    expect(res.via).toBe('blocked');
    expect(res.message).toContain('https://basic.smartedu.cn/gs');
  });

  it('falls back to window.open with noopener,noreferrer on web', () => {
    const winOpen = vi.fn(() => ({}));
    (globalThis as any).window = { open: winOpen };

    const res = openSmartEduGs();
    expect(res).toEqual({ opened: true, via: 'window-open' });
    expect(winOpen).toHaveBeenCalledWith(
      'https://basic.smartedu.cn/gs',
      '_blank',
      'noopener,noreferrer',
    );
  });

  it('verifies MainActivity.java enforces exact URL whitelist and system browser Intent', () => {
    const javaPath = path.resolve(
      __dirname,
      '../android/app/src/main/java/com/zhuerdan/battle/MainActivity.java',
    );
    const src = fs.readFileSync(javaPath, 'utf8');
    expect(src).toContain('SMARTEDU_GS_URL = "https://basic.smartedu.cn/gs"');
    expect(src).toContain('ZhuerdanExternalBrowser');
    expect(src).toContain('Intent.ACTION_VIEW');
    expect(src).toContain('Intent.CATEGORY_BROWSABLE');
    expect(src).not.toContain('resolveActivity');
  });
});
