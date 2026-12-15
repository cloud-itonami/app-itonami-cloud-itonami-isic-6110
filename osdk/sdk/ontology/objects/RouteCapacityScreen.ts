import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceDemandIntake } from './ServiceDemandIntake.js';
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

export namespace RouteCapacityScreen {
  export type PropertyKeys =
    | 'candidateRoutes'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'feasibleRoutes'
    | 'governanceStatus'
    | 'intakeId'
    | 'isScreenPassed'
    | 'screenedAt'
    | 'screenId'
    | 'totalAvailableCapacityGbps'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly intakesScreened: $SingleLinkAccessor<ServiceDemandIntake>;
    readonly provisionedLightpaths: LightpathProvisioning.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CandidateRoutes'
     */
    readonly candidateRoutes: $PropType['integer'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeasibleRoutes'
     */
    readonly feasibleRoutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsScreenPassed'
     */
    readonly isScreenPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreenedAt'
     */
    readonly screenedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreenId'
     */
    readonly screenId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalAvailableCapacityGbps'
     */
    readonly totalAvailableCapacityGbps: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RouteCapacityScreen, RouteCapacityScreen.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteCapacityScreen.Props = keyof RouteCapacityScreen.Props,
  > = $Osdk.Instance<RouteCapacityScreen, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteCapacityScreen.Props = keyof RouteCapacityScreen.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RouteCapacityScreen extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RouteCapacityScreen';
  primaryKeyApiName: 'screenId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RouteCapacityScreen.ObjectSet;
    props: RouteCapacityScreen.Props;
    linksType: RouteCapacityScreen.Links;
    strictProps: RouteCapacityScreen.StrictProps;
    requiredProps: 'screenId';
    apiName: 'RouteCapacityScreen';
    description: 'An evaluation of physical route feasibility against available fibre capacity, produced by the APN routing-and-wavelength-assignment engine.';
    displayName: 'Route Capacity Screen';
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
      intakesScreened: $ObjectMetadata.Link<ServiceDemandIntake, false>;
      provisionedLightpaths: $ObjectMetadata.Link<LightpathProvisioning, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'screenId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CandidateRoutes'
       */
      candidateRoutes: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeasibleRoutes'
       */
      feasibleRoutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsScreenPassed'
       */
      isScreenPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreenedAt'
       */
      screenedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreenId'
       */
      screenId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAvailableCapacityGbps'
       */
      totalAvailableCapacityGbps: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.RouteCapacityScreen';
    status: 'ACTIVE';
    titleProperty: 'screenId';
    type: 'object';
    visibility: undefined;
  };
}

export const RouteCapacityScreen = {
  type: 'object',
  apiName: 'RouteCapacityScreen',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'screenId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RouteCapacityScreen',
  },
} satisfies RouteCapacityScreen & { internalDoNotUseMetadata: { rid: string } } as RouteCapacityScreen;
