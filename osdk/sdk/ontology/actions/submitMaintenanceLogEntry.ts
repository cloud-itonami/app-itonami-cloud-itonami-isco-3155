import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMaintenanceLogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityDescription: {
      displayName: 'ActivityDescription';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSafetyCritical: {
      displayName: 'IsSafetyCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logReference: {
      displayName: 'LogReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftEndTimestamp: {
      displayName: 'ShiftEndTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shiftStartTimestamp: {
      displayName: 'ShiftStartTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    technicianBadgeId: {
      displayName: 'TechnicianBadgeId';
      multiplicity: false;
      nullable: false;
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
   * Submits a new maintenance log entry for administrative review by the Electronics Maintenance Governor. Validates technician credential status and ensures no live equipment repair a
   */
  export interface Params {
    readonly activityDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logReference: ActionParam.PrimitiveType<'string'>;

    readonly shiftEndTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shiftStartTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly technicianBadgeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new maintenance log entry for administrative review by the Electronics Maintenance Governor. Validates technician credential status and ensures no live equipment repair a
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMaintenanceLogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMaintenanceLogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new maintenance log entry for administrative review by the Electronics Maintenance Governor. Validates technician credential status and ensures no live equipment repair a
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activityDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyCritical]
 * @param {ActionParam.PrimitiveType<"string">} logReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [shiftEndTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [shiftStartTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} technicianBadgeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMaintenanceLogEntry extends ActionDefinition<submitMaintenanceLogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMaintenanceLogEntry';
    description: 'Submits a new maintenance log entry for administrative review by the Electronics Maintenance Governor. Validates technician credential status and ensures no live equipment repair a';
    displayName: 'Submit Maintenance Log Entry';
    modifiedEntities: {
      MaintenanceLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMaintenanceLogEntry.ParamsDefinition;
    rid: 'ri.action.submit-maintenance-log-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-maintenance-log-entry';

    signatures: submitMaintenanceLogEntry.Signatures;
  };
  apiName: 'submitMaintenanceLogEntry';
  type: 'action';
  unsanitizedApiName: 'submit-maintenance-log-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMaintenanceLogEntry: submitMaintenanceLogEntry = {
  apiName: 'submitMaintenanceLogEntry',
  type: 'action',
  unsanitizedApiName: 'submit-maintenance-log-entry',
  osdkMetadata: $osdkMetadata,
};
