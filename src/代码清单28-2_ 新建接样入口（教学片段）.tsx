// source=src\features\receipts\ReceiptList.tsx（冻结 tag v0.3.86-20260926，L113-L128 段）
  const toolbarAction = useCallback((refresh: () => Promise<void>) => {
    refreshRef.current = refresh;
    return (
      <button
        onClick={() => {
          setFormMode("create");
          setEditing(null);
          setFormOpen(true);
        }}
        data-fn="M03.F01.I02"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
      >
        新建接样
      </button>
    );
  }, []);