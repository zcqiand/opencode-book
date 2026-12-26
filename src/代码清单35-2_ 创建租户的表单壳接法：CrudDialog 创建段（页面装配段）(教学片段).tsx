// source=src\app\tenants\page.tsx（冻结 tag v0.7.69-20260926，L197-L209 段）
      <CrudDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        title="新建租户"
        description="创建一个新的租户账号。Code 与名称不可重复。"
        fields={FIELDS}
        submitText="创建"
        loading={createMut.isPending}
        onSubmit={async (values) => {
          await createMut.mutateAsync(values as unknown as CreateTenantRequest);
          setCreateOpen(false);
        }}
      />