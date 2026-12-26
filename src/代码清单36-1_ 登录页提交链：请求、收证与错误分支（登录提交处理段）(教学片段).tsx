// source=src\app\login\page.tsx（冻结 tag v0.7.69-20260926，L103-L199 段）
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!loginClientId) {
      toast.error("缺少 clientId：请通过 OAuth 跳转访问，或配置 NEXT_PUBLIC_LOGIN_CLIENT_ID");
      return;
    }
    setSubmitting(true);
    try {
      const res = await loginMut.mutateAsync({
        data: { username, password, clientId: loginClientId },
      });
      // Phase C5：响应类型直用生成 LoginResponse（契约 required：user/
      // availableTenants/userId/clientId；accessToken/refreshToken optional），
      // 不再手写结构 shim。运行时字段缺失按「缺 token」分支拒绝。
      const data: LoginResponse | undefined = res.data;
      if (!data?.accessToken || !data.refreshToken) {
        toast.error("登录响应缺少 token，请联系管理员");
        return;
      }
      login({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        userId: data.user?.id ?? "",
        username,
        email: data.user?.email,
        currentTenantId: data.availableTenants?.[0]?.tenantId ?? "",
        tenantCode: null,
      });
      // OAuth 2.0 code 回跳：把 code+state 原样透传给 RP 的 redirect_uri。
      // 用 setTimeout(0) 让 React 先把 setSession 的 re-render 跑完、RequireAuth
      // 的 useEffect 决定「不抢着跳 /tenants」之后，再做导航，避免 race。
      // 旧 ?token= 捷径已删 — 不再有 LAB_BASE 回跳逻辑。
      setTimeout(() => {
        if (oauthReturn) {
          try {
            const target = new URL(oauthReturn.redirectUri);
            target.searchParams.set("code", oauthReturn.code);
            if (oauthReturn.state) target.searchParams.set("state", oauthReturn.state);
            const url = target.toString();
            console.log("[SSO/login] oauth code redirect ->", url);
            window.location.href = url;
          } catch (err) {
            console.error("[SSO/login] oauth redirect build failed:", err);
            toast.error("OAuth 回跳 URL 构造失败");
          }
          return;
        }
        // OAuth 2.0 跳板（RFC 6749 §4.1.1）：?redirect_uri=&state=&client_id= 且无 ?code=——
        // 登录成功后调 /oauth/authorize 领 code 跳回 RP（不落 /tenants）。镜像 react/vue。
        const sp = new URLSearchParams(window.location.search);
        const redirectUri = sp.get("redirect_uri");
        const state = sp.get("state") ?? "";
        const clientId = sp.get("client_id") ?? "";
        if (redirectUri && clientId) {
          void (async () => {
            try {
              const authRes = await authorizeMut.mutateAsync({
                data: {
                  clientId,
                  redirectUri,
                  responseType: "code",
                  scope: "lab.read lab.write",
                  state,
                },
              });
              const target = new URL(redirectUri);
              target.searchParams.set("code", authRes.data.code);
              if (state) target.searchParams.set("state", state);
              window.location.href = target.toString();
            } catch (err) {
              console.error("[SSO/login] oauth authorize (after submit) failed:", err);
              toast.error("OAuth 授权失败，请重试");
              // 留在登录页让用户重试
            }
          })();
          return;
        }
        router.push("/tenants");
      }, 0);
    } catch (err) {
      const apiErr = toApiError(err);
      // M01.F04.I02 - 423 (aspnetcore) / 429 (nextjs Route Handler) =
      // 失败 5 次锁定（后端 15min 自动解锁）
      const msg =
        apiErr.status === 423 || apiErr.status === 429
          ? "账号已被锁定，请 15 分钟后再试"
          : apiErr.status === 401
            ? "用户名或密码错误"
            : apiErr.status === 0
              ? // 显示实际请求目标（选择器可切，env 标签会误导）：未选择 = env 默认
                `后端不可达（${getSelectedBackend() || `${apiMode}·env 默认`}）：${apiErr.message}`
              : apiErr.message;
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }