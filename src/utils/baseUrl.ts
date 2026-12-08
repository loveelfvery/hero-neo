/** GitHub Pages 子路径部署时 BASE_URL 可能缺尾斜杠，统一后再拼接资源与路由。 */
export function baseUrl(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === '/') return '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function withBase(path: string): string {
  const normalized = path.startsWith('/') ? path.slice(1) : path;
  return `${baseUrl()}${normalized}`;
}