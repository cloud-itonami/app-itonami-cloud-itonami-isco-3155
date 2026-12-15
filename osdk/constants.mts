export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3155" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-315-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.atcelectronicsmaintenancesupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3155" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Traffic Safety Electronics Maintenance Administrative Support" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for administrative documentation workflows supporting ISCO-08 3155 Air Traffic Safety Electronics Technicians, covering maintenance logs, inspection reports, anomaly flags, and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/atc-electronics-maintenance-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MaintenanceLogEntry": "entityId",
  "EquipmentInspectionReport": "entityId",
  "EquipmentAnomalyFlag": "entityId",
  "MaintenanceWindowSchedule": "entityId",
  "TechnicianCredentialRecord": "entityId",
  "GovernorAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-maintenance-log-entry": {
    "objectType": "MaintenanceLogEntry",
    "primaryKey": "entityId"
  },
  "escalate-equipment-anomaly-flag": {
    "objectType": "EquipmentAnomalyFlag",
    "primaryKey": "entityId"
  },
  "propose-maintenance-window-schedule": {
    "objectType": "MaintenanceWindowSchedule",
    "primaryKey": "entityId"
  },
  "finalize-inspection-report": {
    "objectType": "EquipmentInspectionReport",
    "primaryKey": "entityId"
  },
  "revoke-technician-credential": {
    "objectType": "TechnicianCredentialRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
