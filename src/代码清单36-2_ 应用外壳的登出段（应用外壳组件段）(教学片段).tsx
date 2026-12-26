// source=src\components\app\app-shell.tsx（冻结 tag v0.7.69-20260926，L84-L113 段）
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentTenantId, logout } = useTenant();
  const { selectedTenant } = useSelection();
  const tenantForNav =
    selectedTenant.id ?? currentTenantId ?? "00000000-0000-0000-0000-000000000001";
  const crumbs = useBreadcrumbs(pathname, tenantForNav);

  const navItems = useMemo(() => buildNavItems(tenantForNav), [tenantForNav]);

  async function onLogout() {
    await logout();
    router.push("/login");
  }

  // 登出按钮（用户裁定 2026-09-11：移到右上角，切换租户旁）
  const logoutButton = (
    <Button
      variant="ghost"
      size="sm"
      onClick={onLogout}
      className="gap-2 text-slate-600 hover:text-slate-900"
      data-testid="logout-btn"
      data-fn="M01.F04.I06"
    >
      <LogOut className="h-4 w-4" />
      登出
    </Button>
  );