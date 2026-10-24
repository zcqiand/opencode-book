// source=src\features\flow-pipeline\FlowStagePage.tsx（冻结 tag v0.3.86-20260926，L71-L100 段）
/** v2.0：流程阶段通用页面——
 * 接样管理 → 任务安排 → 数据录入 → 报告审核 → 报告批准 → 报告发放 → 报告归档
 * 单一流程线；前进=提交（支持批量），后退=退回（支持批量）；
 * 「我提交的（可撤回）」区块列出本人已提交至下一环节且未被处理的单据，支持批量撤回。
 */
// @entry M03.F05.I02 报告审核 查看详情按钮
// @entry M03.F05.I07 报告审核 审核通过/退回按钮
// @entry M03.F06.I02 报告批准 查看详情按钮
// @entry M03.F06.I05 报告批准 批准/退回按钮
// @entry M03.F07.I02 报告发放 查看详情按钮
// @entry M03.F07.I05 报告发放 发放/退回按钮
// @entry M03.F08.I02 报告归档 查看详情按钮
// @entry M03.F08.I05 报告归档 归档/退回按钮
export function FlowStagePage({
  title,
  stage,
  defaultFilter,
  subtitle,
  toolbar,
  rowActions,
  extraColumns = [],
  submitLabel,
  canSubmit,
  canReturn,
  dataFn,
  filterDataFn,
  viewDataFn,
  actionDataFn,
  nextStageLabel,
}: FlowStagePageProps) {