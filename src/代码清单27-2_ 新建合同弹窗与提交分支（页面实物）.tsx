// source=src\app\(console)\contracts\page.tsx（冻结 tag v0.3.86-20260926，L80-106 新建 Dialog 段）
      {/* 新建 Dialog */}
      <Dialog
        open={mode.kind === "create"}
        onOpenChange={(open) => {
          if (!open) setMode({ kind: "idle" });
        }}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>新建合同</DialogTitle>
            <DialogDescription>创建一条合同记录（带 * 字段必填）。</DialogDescription>
          </DialogHeader>
          <ContractFormBody
            submitting={create.isPending}
            error={create.error?.message}
            onSubmit={(body) =>
              create.mutate(body, {
                onSuccess: () => {
                  toast.success("合同已创建");
                  setMode({ kind: "idle" });
                },
                onError: (err) => toast.error(err.message),
              })
            }
          />
        </DialogContent>
      </Dialog>