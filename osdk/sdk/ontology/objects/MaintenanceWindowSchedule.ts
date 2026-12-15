import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EquipmentAnomalyFlag } from './EquipmentAnomalyFlag.js';
import type { GovernorAuditLedgerEntry } from './GovernorAuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MaintenanceWindowSchedule {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'facilityZoneCode'
    | 'governanceStatus'
    | 'governorApprovalStatus'
    | 'isOperationalImpact'
    | 'proposedEndTime'
    | 'proposedStartTime'
    | 'updatedAt'
    | 'validationDigest'
    | 'windowIdentifier';

  export interface Links {
    readonly anomalyFlags: $SingleLinkAccessor<EquipmentAnomalyFlag>;
    readonly ledgerEntries: GovernorAuditLedgerEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityZoneCode'
     */
    readonly facilityZoneCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApprovalStatus'
     */
    readonly governorApprovalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperationalImpact'
     */
    readonly isOperationalImpact: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedEndTime'
     */
    readonly proposedEndTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedStartTime'
     */
    readonly proposedStartTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WindowIdentifier'
     */
    readonly windowIdentifier: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MaintenanceWindowSchedule, MaintenanceWindowSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceWindowSchedule.Props = keyof MaintenanceWindowSchedule.Props,
  > = $Osdk.Instance<MaintenanceWindowSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceWindowSchedule.Props = keyof MaintenanceWindowSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaintenanceWindowSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaintenanceWindowSchedule';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaintenanceWindowSchedule.ObjectSet;
    props: MaintenanceWindowSchedule.Props;
    linksType: MaintenanceWindowSchedule.Links;
    strictProps: MaintenanceWindowSchedule.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MaintenanceWindowSchedule';
    description: 'A proposed scheduling window for administrative documentation support activities, reviewed and gated by the Electronics Maintenance Governor.';
    displayName: 'Maintenance Window Schedule';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      anomalyFlags: $ObjectMetadata.Link<EquipmentAnomalyFlag, false>;
      ledgerEntries: $ObjectMetadata.Link<GovernorAuditLedgerEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityZoneCode'
       */
      facilityZoneCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApprovalStatus'
       */
      governorApprovalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperationalImpact'
       */
      isOperationalImpact: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedEndTime'
       */
      proposedEndTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedStartTime'
       */
      proposedStartTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WindowIdentifier'
       */
      windowIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MaintenanceWindowSchedule';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaintenanceWindowSchedule = {
  type: 'object',
  apiName: 'MaintenanceWindowSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaintenanceWindowSchedule',
  },
} satisfies MaintenanceWindowSchedule & { internalDoNotUseMetadata: { rid: string } } as MaintenanceWindowSchedule;
