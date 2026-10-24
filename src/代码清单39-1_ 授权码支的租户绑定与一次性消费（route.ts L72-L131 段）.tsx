// source=src\app\api\v1\oauth\token\route.ts（冻结 tag v0.7.69-20260926，L72-L131 段）
  if (body.grantType === "authorization_code") {
    if (!body.code || !body.redirectUri) {
      return NextResponse.json(
        { code: "INVALID_REQUEST", message: "authorization_code: 缺 code 或 redirectUri" },
        { status: 400 },
      );
    }
    const rows = await db
      .select()
      .from(oauthCode)
      .where(and(eq(oauthCode.code, body.code), eq(oauthCode.clientId, body.clientId)))
      .limit(1);
    const row = rows[0];
    if (!row) {
      return NextResponse.json(
        { code: "INVALID_GRANT", message: "code 不存在或已被使用" },
        { status: 400 },
      );
    }
    if (new Date(row.expiresAt).getTime() <= Date.now()) {
      await db.delete(oauthCode).where(eq(oauthCode.id, row.id));
      return NextResponse.json({ code: "INVALID_GRANT", message: "code 已过期" }, { status: 400 });
    }
    if (row.redirectUri !== body.redirectUri) {
      // RFC 6749 §4.1.3：redirect_uri 必须与 authorize 时一致；不一致即撤销 code
      await db.delete(oauthCode).where(eq(oauthCode.id, row.id));
      return NextResponse.json(
        { code: "INVALID_GRANT", message: "redirectUri 与 authorize 时不一致" },
        { status: 400 },
      );
    }
    // 一次性消费：删 code 行（msw/springboot/aspnetcore 同款，重放 → 上方 not found）
    await db.delete(oauthCode).where(eq(oauthCode.id, row.id));
    const accessToken = await signToken({
      sub: row.userId,
      tenant_id: row.tenantId,
      scope: row.scope ?? undefined,
    });
    const refreshToken = generateRefreshToken(row.userId);
    oauthStore.putRefresh(refreshToken, {
      clientId: row.clientId,
      userId: row.userId,
      tenantId: row.tenantId,
      scope: row.scope ?? "",
    });

    // audit_events 在新 schema 不存在 → no-op（先前由 audit.ts lib 兜底）

    return NextResponse.json({
      accessToken,
      refreshToken,
      tokenType: "Bearer",
      expiresIn: 3600,
      scope: row.scope ?? "",
      // T11(2026-09-16) SSOT TokenResponse 必填三件回显（三方共库 UUID 逐字相等）。
      userId: row.userId,
      clientId: row.clientId,
      tenantId: row.tenantId,
    });
  }