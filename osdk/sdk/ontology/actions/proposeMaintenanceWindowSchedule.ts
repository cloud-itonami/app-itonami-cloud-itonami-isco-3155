import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeMaintenanceWindowSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    facilityZoneCode: {
      displayName: 'FacilityZoneCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApprovalStatus: {
      displayName: 'GovernorApprovalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isOperationalImpact: {
      displayName: 'IsOperationalImpact';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedEndTime: {
      displayName: 'ProposedEndTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedStartTime: {
      displayName: 'ProposedStartTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    windowIdentifier: {
      displayName: 'WindowIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Proposes a new maintenance window schedule for governor approval. The governor evaluates operational impact, facility zone conflicts, and policy compliance before granting approval
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityZoneCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly isOperationalImpact?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedEndTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedStartTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windowIdentifier: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes a new maintenance window schedule for governor approval. The governor evaluates operational impact, facility zone conflicts, and policy compliance before granting approval
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeMaintenanceWindowSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeMaintenanceWindowSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes a new maintenance window schedule for governor approval. The governor evaluates operational impact, facility zone conflicts, and policy compliance before granting approval
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityZoneCode]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperationalImpact]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedEndTime
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedStartTime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} windowIdentifier
 */
export interface proposeMaintenanceWindowSchedule extends ActionDefinition<proposeMaintenanceWindowSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeMaintenanceWindowSchedule';
    description: 'Proposes a new maintenance window schedule for governor approval. The governor evaluates operational impact, facility zone conflicts, and policy compliance before granting approval';
    displayName: 'Propose Maintenance Window Schedule';
    modifiedEntities: {
      MaintenanceWindowSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeMaintenanceWindowSchedule.ParamsDefinition;
    rid: 'ri.action.propose-maintenance-window-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-maintenance-window-schedule';

    signatures: proposeMaintenanceWindowSchedule.Signatures;
  };
  apiName: 'proposeMaintenanceWindowSchedule';
  type: 'action';
  unsanitizedApiName: 'propose-maintenance-window-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeMaintenanceWindowSchedule: proposeMaintenanceWindowSchedule = {
  apiName: 'proposeMaintenanceWindowSchedule',
  type: 'action',
  unsanitizedApiName: 'propose-maintenance-window-schedule',
  osdkMetadata: $osdkMetadata,
};
