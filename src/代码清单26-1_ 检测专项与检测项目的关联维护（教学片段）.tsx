// source=src\features\inspection-capability\InspectionCapabilityFormModal.tsx（冻结 tag v0.3.86-20260926）
// @entry M06.F02.I13 — 专项与项目关联维护（InspectionSpecialtyObject 中间表，多对多）
        {editing && tab === "assocObject" && resource === "specialties" && (
          // @entry M06.F02.I13 关联检测专项（专项↔项目多对多）
          <AssociationManager
            ariaLabel="关联检测项目"
            endpoint="/inspection-specialty-objects"
            parentParam="inspectionSpecialtyCode"
            parentCode={String((editing as Record<string, unknown>).code ?? "")}
            targetLabel="检测项目"
            targetEndpoint="/inspection-objects"
            targetParam="inspectionObjectCode"
            targetValueKey="code"
            targetTextKey="name"
            fnId="M06.F02.I13"
          />
        )}