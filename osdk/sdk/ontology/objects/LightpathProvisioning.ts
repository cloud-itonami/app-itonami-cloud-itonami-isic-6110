import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RouteCapacityScreen } from './RouteCapacityScreen.js';
import type { NetworkIncident } from './NetworkIncident.js';
import type { GovernanceAuditEntry } from './GovernanceAuditEntry.js';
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

export namespace LightpathProvisioning {
  export type PropertyKeys =
    | 'assignedWavelength'
    | 'createdAt'
    | 'currentPhase'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'incidentId'
    | 'lightpathId'
    | 'provisionedAt'
    | 'provisionedBandwidthGbps'
    | 'screenId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: GovernanceAuditEntry.ObjectSet;
    readonly enablingScreen: $SingleLinkAccessor<RouteCapacityScreen>;
    readonly incidentAffecting: $SingleLinkAccessor<NetworkIncident>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedWavelength'
     */
    readonly assignedWavelength: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncidentId'
     */
    readonly incidentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LightpathId'
     */
    readonly lightpathId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProvisionedAt'
     */
    readonly provisionedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvisionedBandwidthGbps'
     */
    readonly provisionedBandwidthGbps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreenId'
     */
    readonly screenId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LightpathProvisioning, LightpathProvisioning.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LightpathProvisioning.Props = keyof LightpathProvisioning.Props,
  > = $Osdk.Instance<LightpathProvisioning, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LightpathProvisioning.Props = keyof LightpathProvisioning.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LightpathProvisioning extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LightpathProvisioning';
  primaryKeyApiName: 'lightpathId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LightpathProvisioning.ObjectSet;
    props: LightpathProvisioning.Props;
    linksType: LightpathProvisioning.Links;
    strictProps: LightpathProvisioning.StrictProps;
    requiredProps: 'lightpathId';
    apiName: 'LightpathProvisioning';
    description: 'An active lightpath assignment connecting two endpoints, governed by the network-provisioning governor and tracked through BPMN lifecycle.';
    displayName: 'Lightpath Provisioning';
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
      auditEntries: $ObjectMetadata.Link<GovernanceAuditEntry, true>;
      enablingScreen: $ObjectMetadata.Link<RouteCapacityScreen, false>;
      incidentAffecting: $ObjectMetadata.Link<NetworkIncident, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lightpathId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedWavelength'
       */
      assignedWavelength: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncidentId'
       */
      incidentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LightpathId'
       */
      lightpathId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionedAt'
       */
      provisionedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionedBandwidthGbps'
       */
      provisionedBandwidthGbps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreenId'
       */
      screenId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.LightpathProvisioning';
    status: 'ACTIVE';
    titleProperty: 'lightpathId';
    type: 'object';
    visibility: undefined;
  };
}

export const LightpathProvisioning = {
  type: 'object',
  apiName: 'LightpathProvisioning',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lightpathId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LightpathProvisioning',
  },
} satisfies LightpathProvisioning & { internalDoNotUseMetadata: { rid: string } } as LightpathProvisioning;
