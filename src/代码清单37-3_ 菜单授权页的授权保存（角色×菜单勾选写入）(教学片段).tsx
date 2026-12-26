// source=src\app\tenants\[tenantId]\roles\[roleId]\menus\page.tsx（冻结 tag v0.7.69-20260926，L60-L89 段）
  useEffect(() => {
    const ids = grantQ.data?.data?.menuIds ?? [];
    setGranted(new Set(ids));
  }, [grantQ.data]);

  function toggle(id: string) {
    const next = new Set(granted);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setGranted(next);
  }

  function clearAll() {
    setGranted(new Set());
  }

  async function save() {
    try {
      await saveMut.mutateAsync({
        tenantId,
        roleId,
        data: { menuIds: Array.from(granted) },
        params: { clientId: "" } as never,
      });
      grantQ.refetch();
      toast.success("菜单授权已保存");
    } catch (err) {
      toast.error(`保存失败：${toApiError(err).message}`);
    }
  }