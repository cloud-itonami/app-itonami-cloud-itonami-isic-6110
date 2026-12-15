import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LightpathProvisioning } from './LightpathProvisioning.js';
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

export namespace NetworkIncident {
  export type PropertyKeys =
    | 'affectedEndpoints'
    | 'createdAt'
    | 'detectedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'incidentId'
    | 'isResolved'
    | 'meanTimeToResolveMinutes'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectedLightpaths: LightpathProvisioning.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedEndpoints'
     */
    readonly affectedEndpoints: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IncidentId'
     */
    readonly incidentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeanTimeToResolveMinutes'
     */
    readonly meanTimeToResolveMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<NetworkIncident, NetworkIncident.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NetworkIncident.Props = keyof NetworkIncident.Props,
  > = $Osdk.Instance<NetworkIncident, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NetworkIncident.Props = keyof NetworkIncident.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NetworkIncident extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NetworkIncident';
  primaryKeyApiName: 'incidentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NetworkIncident.ObjectSet;
    props: NetworkIncident.Props;
    linksType: NetworkIncident.Links;
    strictProps: NetworkIncident.StrictProps;
    requiredProps: 'incidentId';
    apiName: 'NetworkIncident';
    description: 'A detected fault or degradation event on the wired network, classified by severity via the DMN incident-severity decision table.';
    displayName: 'Network Incident';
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
      affectedLightpaths: $ObjectMetadata.Link<LightpathProvisioning, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'incidentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedEndpoints'
       */
      affectedEndpoints: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IncidentId'
       */
      incidentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeanTimeToResolveMinutes'
       */
      meanTimeToResolveMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.NetworkIncident';
    status: 'ACTIVE';
    titleProperty: 'incidentId';
    type: 'object';
    visibility: undefined;
  };
}

export const NetworkIncident = {
  type: 'object',
  apiName: 'NetworkIncident',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'incidentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NetworkIncident',
  },
} satisfies NetworkIncident & { internalDoNotUseMetadata: { rid: string } } as NetworkIncident;
