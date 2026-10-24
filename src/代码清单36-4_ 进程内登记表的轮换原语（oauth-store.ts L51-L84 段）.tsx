// source=src\lib\oauth-store.ts（冻结 tag v0.7.69-20260926，L51-L84 段）
class OAuthStore {
  private codes = new Map<string, CodeEntry>();
  private refreshTokens = new Map<string, RefreshEntry>();

  putCode(code: string, e: Omit<CodeEntry, "createdAt">): void {
    this.codes.set(code, { ...e, createdAt: Date.now() });
  }

  consumeCode(code: string): CodeEntry | undefined {
    this.evictCodes();
    const e = this.codes.get(code);
    if (e) this.codes.delete(code);
    return e;
  }

  putRefresh(token: string, e: Omit<RefreshEntry, "createdAt">): void {
    this.refreshTokens.set(token, { ...e, createdAt: Date.now() });
  }

  rotateRefresh(token: string): RefreshEntry | undefined {
    this.evictRefreshes();
    const e = this.refreshTokens.get(token);
    if (e) this.refreshTokens.delete(token);
    return e;
  }

  private evictCodes(): void {
    evictExpired(this.codes, readCodeTtl(), Math.floor(Date.now() / 1000));
  }

  private evictRefreshes(): void {
    evictExpired(this.refreshTokens, readRefreshTtl(), Math.floor(Date.now() / 1000));
  }
}