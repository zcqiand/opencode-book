// source=src\features\task-assignment\TaskAssignmentPage.tsx（冻结 tag v0.3.86-20260926，L107-L129 段）
  return (
    // @entry M03.F02.I01
    // @entry M03.F02.I04
    <>
      <FlowStagePage
        title="任务安排"
        stage="task_assignment"
        subtitle="指定检测人员后提交进入数据录入"
        dataFn="M03.F02.I01"
        filterDataFn="M03.F02.I04"
        extraColumns={[
          {
            header: "检测人员",
            render: (r) =>
              r.assigneeName ?? <span className="text-gray-400">待安排</span>,
          },
          {
            header: "计划检测日期",
            render: (r) => r.plannedTestDate ?? <span className="text-gray-400">—</span>,
          },
        ]}
        rowActions={rowAction}
      />