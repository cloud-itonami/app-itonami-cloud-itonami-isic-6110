import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitDemandIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationEndpoint: {
      displayName: 'DestinationEndpoint';
      multiplicity: false;
      nullable: false;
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originEndpoint: {
      displayName: 'OriginEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiredBandwidthGbps: {
      displayName: 'RequiredBandwidthGbps';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    serviceClassTier: {
      displayName: 'ServiceClassTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Creates a new service demand intake record from operator console or API submission.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly requiredBandwidthGbps: ActionParam.PrimitiveType<'double'>;

    readonly serviceClassTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new service demand intake record from operator console or API submission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitDemandIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitDemandIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new service demand intake record from operator console or API submission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationEndpoint
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} originEndpoint
 * @param {ActionParam.PrimitiveType<"double">} requiredBandwidthGbps
 * @param {ActionParam.PrimitiveType<"string">} [serviceClassTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitDemandIntake extends ActionDefinition<submitDemandIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitDemandIntake';
    description: 'Creates a new service demand intake record from operator console or API submission.';
    displayName: 'Submit Demand Intake';
    modifiedEntities: {
      ServiceDemandIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: submitDemandIntake.ParamsDefinition;
    rid: 'ri.action.submit-demand-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-demand-intake';

    signatures: submitDemandIntake.Signatures;
  };
  apiName: 'submitDemandIntake';
  type: 'action';
  unsanitizedApiName: 'submit-demand-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitDemandIntake: submitDemandIntake = {
  apiName: 'submitDemandIntake',
  type: 'action',
  unsanitizedApiName: 'submit-demand-intake',
  osdkMetadata: $osdkMetadata,
};
