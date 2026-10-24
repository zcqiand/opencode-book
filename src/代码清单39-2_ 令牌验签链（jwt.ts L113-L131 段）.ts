// source=src\lib\jwt.ts（冻结 tag v0.7.69-20260926，L113-L131 段）
// ============================================================
// 验签（HS256）
// ============================================================

/** 验签 + 解码；token 无效 / 过期 / iss/aud 不匹配 → throw JwtParseError */
export async function verifyToken(token: string): Promise<JwtClaims> {
  const key = readSigningKey();
  try {
    const { payload } = await jwtVerify(token, key, {
      issuer: readIssuer(),
      audience: readAudience(),
    });
    return payload as JwtClaims;
  } catch (e) {
    // 所有验签失败一律包装为 JwtParseError（含 TypeError：jose 对 alg=none token 配 HS256 key 时抛 TypeError）
    const msg = e instanceof Error ? e.message : String(e);
    throw new JwtParseError(msg);
  }
}