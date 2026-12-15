import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeInspectionReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deficiencyCount: {
      displayName: 'DeficiencyCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentAssetTag: {
      displayName: 'EquipmentAssetTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionFindings: {
      displayName: 'InspectionFindings';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportIdentifier: {
      displayName: 'ReportIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportStatus: {
      displayName: 'ReportStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transitions an equipment inspection report from draft to submitted status, triggering governor review of deficiency counts and anomaly flag associations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deficiencyCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentAssetTag: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionFindings: ActionParam.PrimitiveType<'string'>;

    readonly reportIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly reportStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions an equipment inspection report from draft to submitted status, triggering governor review of deficiency counts and anomaly flag associations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeInspectionReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeInspectionReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions an equipment inspection report from draft to submitted status, triggering governor review of deficiency counts and anomaly flag associations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [deficiencyCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentAssetTag
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} inspectionFindings
 * @param {ActionParam.PrimitiveType<"string">} reportIdentifier
 * @param {ActionParam.PrimitiveType<"string">} [reportStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeInspectionReport extends ActionDefinition<finalizeInspectionReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeInspectionReport';
    description: 'Transitions an equipment inspection report from draft to submitted status, triggering governor review of deficiency counts and anomaly flag associations.';
    displayName: 'Finalize Inspection Report';
    modifiedEntities: {
      EquipmentInspectionReport: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeInspectionReport.ParamsDefinition;
    rid: 'ri.action.finalize-inspection-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-inspection-report';

    signatures: finalizeInspectionReport.Signatures;
  };
  apiName: 'finalizeInspectionReport';
  type: 'action';
  unsanitizedApiName: 'finalize-inspection-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeInspectionReport: finalizeInspectionReport = {
  apiName: 'finalizeInspectionReport',
  type: 'action',
  unsanitizedApiName: 'finalize-inspection-report',
  osdkMetadata: $osdkMetadata,
};
