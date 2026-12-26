// source=src\features\inspection-capability\InspectionCapabilityFormModal.tsx（冻结 tag v0.3.86-20260926）
// @entry M06.F02.I14 — 项目与参数关联维护（必备标记与资质等级两档）
        {editing && tab === "assocParameter" && resource === "objects" && (
          // @entry M06.F02.I14 关联检测参数（项目↔参数多对多，含资质级别）
          // prefilter 设计：项目上下文天然按 inspectionObjectCode 过滤参数列表，与"先选检测项目→过滤参数"等效；
          // 故未启用组件层 prefilter。详见 REQ-2026-011 §「没把握的地方」#5。
          <AssociationManager
            ariaLabel="关联检测参数"
            endpoint="/inspection-object-parameters"
            parentParam="inspectionObjectCode"
            parentCode={String((editing as Record<string, unknown>).code ?? "")}
            targetLabel="检测参数"
            targetEndpoint="/inspection-parameters"
            targetParam="inspectionParameterCode"
            targetValueKey="code"
            targetTextKey="name"
            targetExtraTextKey="unit" // 显示 name · unit（「凝结时间 · min」）
            extraFields={[
              {
                name: "qualificationLevel",
                label: "资质级别",
                type: "select",
                options: ["QUALIFIED", "RESTRICTED"],
                valueLabels: { QUALIFIED: "必备", RESTRICTED: "可选" },
                rowPrefix: { QUALIFIED: "*", RESTRICTED: "" },
              },
            ]}
            fnId="M06.F02.I14"
          />
        )}