import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3155 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMaintenanceLogEntry = defineObject({
  apiName: "MaintenanceLogEntry",
  displayName: "Maintenance Log Entry",
  pluralDisplayName: "Maintenance Log Entrys",
  description: "A documentation record of maintenance activity performed by qualified electronics technicians on ATC radar, communications, or navigation equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logReference: str(),
    activityDescription: str(),
    technicianBadgeId: str(),
    shiftStartTimestamp: ts(),
    shiftEndTimestamp: ts(),
    isSafetyCritical: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentInspectionReport = defineObject({
  apiName: "EquipmentInspectionReport",
  displayName: "Equipment Inspection Report",
  pluralDisplayName: "Equipment Inspection Reports",
  description: "A structured report documenting periodic or ad-hoc inspection findings for ATC electronics equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportIdentifier: str(),
    equipmentAssetTag: str(),
    inspectionFindings: str(),
    deficiencyCount: int(),
    inspectionDate: ts(),
    reportStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentAnomalyFlag = defineObject({
  apiName: "EquipmentAnomalyFlag",
  displayName: "Equipment Anomaly Flag",
  pluralDisplayName: "Equipment Anomaly Flags",
  description: "A flag raised by maintenance personnel to indicate an observed anomaly or irregularity in ATC electronics equipment requiring further administrative review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    anomalyCode: str(),
    severityLevel: int(),
    affectedSystemCategory: str(),
    flaggedByBadgeId: str(),
    flaggedTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceWindowSchedule = defineObject({
  apiName: "MaintenanceWindowSchedule",
  displayName: "Maintenance Window Schedule",
  pluralDisplayName: "Maintenance Window Schedules",
  description: "A proposed scheduling window for administrative documentation support activities, reviewed and gated by the Electronics Maintenance Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    windowIdentifier: str(),
    proposedStartTime: ts(),
    proposedEndTime: ts(),
    facilityZoneCode: str(),
    governorApprovalStatus: str(),
    isOperationalImpact: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnicianCredentialRecord = defineObject({
  apiName: "TechnicianCredentialRecord",
  displayName: "Technician Credential Record",
  pluralDisplayName: "Technician Credential Records",
  description: "A record of a technician's credentials, certifications, and badge information used to validate authorization for administrative documentation tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    badgeIdentifier: str(),
    credentialLevel: int(),
    certificationExpiryDate: ts(),
    assignedFacilityCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditLedgerEntry = defineObject({
  apiName: "GovernorAuditLedgerEntry",
  displayName: "Governor Audit Ledger Entry",
  pluralDisplayName: "Governor Audit Ledger Entrys",
  description: "An immutable audit record capturing each governor decision, gate evaluation, or policy enforcement action within the maintenance support workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerSequenceNumber: int(),
    decisionOutcome: str(),
    policyRuleApplied: str(),
    evaluatedTimestamp: ts(),
    relatedEntityReference: str(),
    isTamperEvident: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLogEntryBelongsToTechnician = defineLink({
  apiName: "logEntryBelongsToTechnician",
  one: {
    object: objMaintenanceLogEntry,
    metadata: {
      apiName: "technicianRecords",
      displayName: "technicianRecords",
      pluralDisplayName: "technicianRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnicianCredentialRecord,
    metadata: {
      apiName: "logEntries",
      displayName: "logEntries",
      pluralDisplayName: "logEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionReportFlagsAnomaly = defineLink({
  apiName: "inspectionReportFlagsAnomaly",
  one: {
    object: objEquipmentInspectionReport,
    metadata: {
      apiName: "anomalyFlags",
      displayName: "anomalyFlags",
      pluralDisplayName: "anomalyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentAnomalyFlag,
    metadata: {
      apiName: "inspectionReports",
      displayName: "inspectionReports",
      pluralDisplayName: "inspectionReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnomalyFlagTriggersWindowReview = defineLink({
  apiName: "anomalyFlagTriggersWindowReview",
  one: {
    object: objEquipmentAnomalyFlag,
    metadata: {
      apiName: "windowSchedules",
      displayName: "windowSchedules",
      pluralDisplayName: "windowSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceWindowSchedule,
    metadata: {
      apiName: "anomalyFlags",
      displayName: "anomalyFlags",
      pluralDisplayName: "anomalyFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWindowScheduleAuditedByLedger = defineLink({
  apiName: "windowScheduleAuditedByLedger",
  one: {
    object: objMaintenanceWindowSchedule,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorAuditLedgerEntry,
    metadata: {
      apiName: "windowSchedules",
      displayName: "windowSchedules",
      pluralDisplayName: "windowSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTechnicianCredentialAuthorizesLogEntry = defineLink({
  apiName: "technicianCredentialAuthorizesLogEntry",
  one: {
    object: objTechnicianCredentialRecord,
    metadata: {
      apiName: "logEntries",
      displayName: "logEntries",
      pluralDisplayName: "logEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceLogEntry,
    metadata: {
      apiName: "technicianRecords",
      displayName: "technicianRecords",
      pluralDisplayName: "technicianRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMaintenanceLogEntry = defineCreateObjectAction({
  objectType: objMaintenanceLogEntry,
  apiName: "submit-maintenance-log-entry",
  displayName: "Submit Maintenance Log Entry",
  description: "Submits a new maintenance log entry for administrative review by the Electronics Maintenance Governor. Validates technician credential status and ensures no live equipment repair a",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logReference: reqStr(),
    activityDescription: reqStr(),
    technicianBadgeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateEquipmentAnomalyFlag = defineCreateObjectAction({
  objectType: objEquipmentAnomalyFlag,
  apiName: "escalate-equipment-anomaly-flag",
  displayName: "Escalate Equipment Anomaly Flag",
  description: "Escalates an equipment anomaly flag to the governor for administrative review. Triggers a governor gate evaluation to determine whether a maintenance window schedule review is requ",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    anomalyCode: reqStr(),
    severityLevel: reqInt(),
    affectedSystemCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeMaintenanceWindowSchedule = defineCreateObjectAction({
  objectType: objMaintenanceWindowSchedule,
  apiName: "propose-maintenance-window-schedule",
  displayName: "Propose Maintenance Window Schedule",
  description: "Proposes a new maintenance window schedule for governor approval. The governor evaluates operational impact, facility zone conflicts, and policy compliance before granting approval",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    windowIdentifier: reqStr(),
    proposedStartTime: reqTs(),
    proposedEndTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeInspectionReport = defineCreateObjectAction({
  objectType: objEquipmentInspectionReport,
  apiName: "finalize-inspection-report",
  displayName: "Finalize Inspection Report",
  description: "Transitions an equipment inspection report from draft to submitted status, triggering governor review of deficiency counts and anomaly flag associations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportIdentifier: reqStr(),
    equipmentAssetTag: reqStr(),
    inspectionFindings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeTechnicianCredential = defineCreateObjectAction({
  objectType: objTechnicianCredentialRecord,
  apiName: "revoke-technician-credential",
  displayName: "Revoke Technician Credential",
  description: "Revokes an active technician credential, preventing further maintenance log submissions or anomaly flagging by the associated technician. Generates a governor audit ledger entry fo",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    badgeIdentifier: reqStr(),
    credentialLevel: reqInt(),
    certificationExpiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
