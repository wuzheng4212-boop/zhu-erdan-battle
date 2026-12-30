declare const __APP_VERSION__: string | undefined;
declare const __APP_EDITION__: string | undefined;
declare const __APP_CHANNEL__: string | undefined;

export const APP_VERSION =
  typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.0.11';

export const APP_EDITION =
  typeof __APP_EDITION__ !== 'undefined' ? __APP_EDITION__ : '离线完整版';

export const APP_CHANNEL =
  typeof __APP_CHANNEL__ !== 'undefined' ? __APP_CHANNEL__ : 'test';

export function getAppVersionBadgeText(): string {
  const channelTag = APP_CHANNEL === 'test' ? '测试包 .test' : '正式包';
  return `v${APP_VERSION} · ${APP_EDITION} · ${channelTag}`;
}
