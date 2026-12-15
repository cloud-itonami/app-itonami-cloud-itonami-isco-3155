import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateEquipmentAnomalyFlag {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedSystemCategory: {
      displayName: 'AffectedSystemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    anomalyCode: {
      displayName: 'AnomalyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flaggedByBadgeId: {
      displayName: 'FlaggedByBadgeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    flaggedTimestamp: {
      displayName: 'FlaggedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Escalates an equipment anomaly flag to the governor for administrative review. Triggers a governor gate evaluation to determine whether a maintenance window schedule review is requ
   */
  export interface Params {
    readonly affectedSystemCategory: ActionParam.PrimitiveType<'string'>;

    readonly anomalyCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedByBadgeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly flaggedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates an equipment anomaly flag to the governor for administrative review. Triggers a governor gate evaluation to determine whether a maintenance window schedule review is requ
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateEquipmentAnomalyFlag.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateEquipmentAnomalyFlag.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates an equipment anomaly flag to the governor for administrative review. Triggers a governor gate evaluation to determine whether a maintenance window schedule review is requ
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedSystemCategory
 * @param {ActionParam.PrimitiveType<"string">} anomalyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flaggedByBadgeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [flaggedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateEquipmentAnomalyFlag extends ActionDefinition<escalateEquipmentAnomalyFlag.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateEquipmentAnomalyFlag';
    description: 'Escalates an equipment anomaly flag to the governor for administrative review. Triggers a governor gate evaluation to determine whether a maintenance window schedule review is requ';
    displayName: 'Escalate Equipment Anomaly Flag';
    modifiedEntities: {
      EquipmentAnomalyFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateEquipmentAnomalyFlag.ParamsDefinition;
    rid: 'ri.action.escalate-equipment-anomaly-flag';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-equipment-anomaly-flag';

    signatures: escalateEquipmentAnomalyFlag.Signatures;
  };
  apiName: 'escalateEquipmentAnomalyFlag';
  type: 'action';
  unsanitizedApiName: 'escalate-equipment-anomaly-flag';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateEquipmentAnomalyFlag: escalateEquipmentAnomalyFlag = {
  apiName: 'escalateEquipmentAnomalyFlag',
  type: 'action',
  unsanitizedApiName: 'escalate-equipment-anomaly-flag',
  osdkMetadata: $osdkMetadata,
};
