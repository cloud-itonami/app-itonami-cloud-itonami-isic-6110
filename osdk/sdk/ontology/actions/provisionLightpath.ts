import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionLightpath {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedWavelength: {
      displayName: 'AssignedWavelength';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    incidentId: {
      displayName: 'IncidentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lightpathId: {
      displayName: 'LightpathId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionedAt: {
      displayName: 'ProvisionedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    provisionedBandwidthGbps: {
      displayName: 'ProvisionedBandwidthGbps';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    screenId: {
      displayName: 'ScreenId';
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
   * Assigns a wavelength and activates a lightpath after governor approval of the provisioning proposal.
   */
  export interface Params {
    readonly assignedWavelength: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly incidentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lightpathId: ActionParam.PrimitiveType<'string'>;

    readonly provisionedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly provisionedBandwidthGbps: ActionParam.PrimitiveType<'double'>;

    readonly screenId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a wavelength and activates a lightpath after governor approval of the provisioning proposal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionLightpath.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionLightpath.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a wavelength and activates a lightpath after governor approval of the provisioning proposal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} assignedWavelength
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} [incidentId]
 * @param {ActionParam.PrimitiveType<"string">} lightpathId
 * @param {ActionParam.PrimitiveType<"timestamp">} provisionedAt
 * @param {ActionParam.PrimitiveType<"double">} provisionedBandwidthGbps
 * @param {ActionParam.PrimitiveType<"string">} [screenId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionLightpath extends ActionDefinition<provisionLightpath.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionLightpath';
    description: 'Assigns a wavelength and activates a lightpath after governor approval of the provisioning proposal.';
    displayName: 'Provision Lightpath';
    modifiedEntities: {
      LightpathProvisioning: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionLightpath.ParamsDefinition;
    rid: 'ri.action.provision-lightpath';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-lightpath';

    signatures: provisionLightpath.Signatures;
  };
  apiName: 'provisionLightpath';
  type: 'action';
  unsanitizedApiName: 'provision-lightpath';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionLightpath: provisionLightpath = {
  apiName: 'provisionLightpath',
  type: 'action',
  unsanitizedApiName: 'provision-lightpath',
  osdkMetadata: $osdkMetadata,
};
