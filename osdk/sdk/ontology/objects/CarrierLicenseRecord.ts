import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceDemandIntake } from './ServiceDemandIntake.js';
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

export namespace CarrierLicenseRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'isActive'
    | 'issuingAuthority'
    | 'licenseId'
    | 'licenseType'
    | 'updatedAt'
    | 'validationDigest'
    | 'validFrom'
    | 'validUntil';

  export interface Links {
    readonly intakesRequiringLicense: $SingleLinkAccessor<ServiceDemandIntake>;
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
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseId'
     */
    readonly licenseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LicenseType'
     */
    readonly licenseType: $PropType['string'] | undefined;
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
     *   display name: 'ValidFrom'
     */
    readonly validFrom: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidUntil'
     */
    readonly validUntil: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CarrierLicenseRecord, CarrierLicenseRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CarrierLicenseRecord.Props = keyof CarrierLicenseRecord.Props,
  > = $Osdk.Instance<CarrierLicenseRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CarrierLicenseRecord.Props = keyof CarrierLicenseRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CarrierLicenseRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CarrierLicenseRecord';
  primaryKeyApiName: 'licenseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CarrierLicenseRecord.ObjectSet;
    props: CarrierLicenseRecord.Props;
    linksType: CarrierLicenseRecord.Links;
    strictProps: CarrierLicenseRecord.StrictProps;
    requiredProps: 'licenseId';
    apiName: 'CarrierLicenseRecord';
    description: 'A regulatory authorization (right-of-way, carrier license, or dark-fibre lease) required before route provisioning can proceed.';
    displayName: 'Carrier License Record';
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
      intakesRequiringLicense: $ObjectMetadata.Link<ServiceDemandIntake, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'licenseId';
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
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseId'
       */
      licenseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseType'
       */
      licenseType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ValidFrom'
       */
      validFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidUntil'
       */
      validUntil: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.CarrierLicenseRecord';
    status: 'ACTIVE';
    titleProperty: 'licenseId';
    type: 'object';
    visibility: undefined;
  };
}

export const CarrierLicenseRecord = {
  type: 'object',
  apiName: 'CarrierLicenseRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'licenseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CarrierLicenseRecord',
  },
} satisfies CarrierLicenseRecord & { internalDoNotUseMetadata: { rid: string } } as CarrierLicenseRecord;
