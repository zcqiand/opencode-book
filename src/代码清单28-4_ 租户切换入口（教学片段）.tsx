// source=src\components\app\tenant-switcher.tsx（冻结 tag v0.3.86-20260926，L21-L52 段）
export function TenantSwitcher() {
  const { tenants, currentTenantId, switchTenant } = useAuth();
  const current = tenants.find((t) => t.tenantId === currentTenantId);

  async function onSwitch(tenantId: string) {
    try {
      await switchTenant(tenantId);
    } catch (err) {
      const apiErr = toApiError(err);
      toast.error(
        apiErr.status === 404
          ? "该租户不存在或你不是其成员"
          : `切换失败：${apiErr.message}`,
      );
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          data-testid="tenant-switcher"
          data-fn="M00.F02.I01"
        >
          <Building2 className="h-4 w-4 text-slate-500" />
          <span className="font-medium">{current ? current.name : "选择租户"}</span>
          <ChevronsUpDown className="h-3.5 w-3.5 text-slate-400" />
        </Button>
      </DropdownMenuTrigger>