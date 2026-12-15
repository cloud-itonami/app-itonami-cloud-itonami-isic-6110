import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeCapacityScreen {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateRoutes: {
      displayName: 'CandidateRoutes';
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
    feasibleRoutes: {
      displayName: 'FeasibleRoutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
      nullable: true;
      type: 'string';
    };
    isScreenPassed: {
      displayName: 'IsScreenPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screenedAt: {
      displayName: 'ScreenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    screenId: {
      displayName: 'ScreenId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAvailableCapacityGbps: {
      displayName: 'TotalAvailableCapacityGbps';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Runs the APN routing-and-wavelength-assignment engine to evaluate route feasibility for a demand.
   */
  export interface Params {
    readonly candidateRoutes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feasibleRoutes: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isScreenPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly screenId: ActionParam.PrimitiveType<'string'>;

    readonly totalAvailableCapacityGbps: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the APN routing-and-wavelength-assignment engine to evaluate route feasibility for a demand.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeCapacityScreen.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeCapacityScreen.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the APN routing-and-wavelength-assignment engine to evaluate route feasibility for a demand.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} candidateRoutes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} feasibleRoutes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isScreenPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screenedAt]
 * @param {ActionParam.PrimitiveType<"string">} screenId
 * @param {ActionParam.PrimitiveType<"double">} totalAvailableCapacityGbps
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeCapacityScreen extends ActionDefinition<executeCapacityScreen.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeCapacityScreen';
    description: 'Runs the APN routing-and-wavelength-assignment engine to evaluate route feasibility for a demand.';
    displayName: 'Execute Capacity Screen';
    modifiedEntities: {
      RouteCapacityScreen: {
        created: true;
        modified: false;
      };
    };
    parameters: executeCapacityScreen.ParamsDefinition;
    rid: 'ri.action.execute-capacity-screen';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-capacity-screen';

    signatures: executeCapacityScreen.Signatures;
  };
  apiName: 'executeCapacityScreen';
  type: 'action';
  unsanitizedApiName: 'execute-capacity-screen';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeCapacityScreen: executeCapacityScreen = {
  apiName: 'executeCapacityScreen',
  type: 'action',
  unsanitizedApiName: 'execute-capacity-screen',
  osdkMetadata: $osdkMetadata,
};
