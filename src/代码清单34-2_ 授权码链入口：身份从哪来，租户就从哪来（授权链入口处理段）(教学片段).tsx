// source=src\app\api\v1\oauth\authorize\route.ts（冻结 tag v0.7.69-20260926，L63-L102 段）
export async function POST(req: NextRequest): Promise<NextResponse> {
  // 1. 认证前置（2026-09-15 收敛）：无 Bearer / 验签失败 → 401，禁匿名签 code。
  //    claimsFromAuthHeader 对缺失 header 返回 null、坏 token throw JwtParseError。
  let claims;
  try {
    claims = await claimsFromAuthHeader(req.headers.get("authorization"));
  } catch {
    claims = null;
  }
  if (!claims?.sub) {
    return unauthorized("saas session or Bearer token required");
  }
  const userId = String(claims.sub);
  // tenant 必须来自认证身份（JWT tenant_id claim = 登录时确定的 currentTenantId），
  // 不信 body、不兜底字面量（ADR-0019）。
  const tenantId = typeof claims.tenant_id === "string" ? claims.tenant_id : null;
  if (!tenantId) {
    return unauthorized("JWT tenant_id claim required for authorize");
  }

  const parsed = AuthorizeCodeRequest.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      {
        code: "INVALID_REQUEST",
        message:
          "OAuth 2.0 authorize: 缺必填字段或字段非法（clientId/redirectUri/responseType/scope/state）",
        details: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }
  const body = parsed.data;

  if (body.responseType !== "code") {
    return NextResponse.json(
      { code: "UNSUPPORTED_RESPONSE_TYPE", message: "仅支持 responseType=code" },
      { status: 400 },
    );
  }