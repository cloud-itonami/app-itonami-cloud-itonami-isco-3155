import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeTechnicianCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedFacilityCode: {
      displayName: 'AssignedFacilityCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    badgeIdentifier: {
      displayName: 'BadgeIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationExpiryDate: {
      displayName: 'CertificationExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialLevel: {
      displayName: 'CredentialLevel';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Revokes an active technician credential, preventing further maintenance log submissions or anomaly flagging by the associated technician. Generates a governor audit ledger entry fo
   */
  export interface Params {
    readonly assignedFacilityCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly badgeIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly certificationExpiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialLevel: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active technician credential, preventing further maintenance log submissions or anomaly flagging by the associated technician. Generates a governor audit ledger entry fo
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeTechnicianCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeTechnicianCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active technician credential, preventing further maintenance log submissions or anomaly flagging by the associated technician. Generates a governor audit ledger entry fo
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedFacilityCode]
 * @param {ActionParam.PrimitiveType<"string">} badgeIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationExpiryDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} credentialLevel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeTechnicianCredential extends ActionDefinition<revokeTechnicianCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeTechnicianCredential';
    description: 'Revokes an active technician credential, preventing further maintenance log submissions or anomaly flagging by the associated technician. Generates a governor audit ledger entry fo';
    displayName: 'Revoke Technician Credential';
    modifiedEntities: {
      TechnicianCredentialRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeTechnicianCredential.ParamsDefinition;
    rid: 'ri.action.revoke-technician-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-technician-credential';

    signatures: revokeTechnicianCredential.Signatures;
  };
  apiName: 'revokeTechnicianCredential';
  type: 'action';
  unsanitizedApiName: 'revoke-technician-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeTechnicianCredential: revokeTechnicianCredential = {
  apiName: 'revokeTechnicianCredential',
  type: 'action',
  unsanitizedApiName: 'revoke-technician-credential',
  osdkMetadata: $osdkMetadata,
};
