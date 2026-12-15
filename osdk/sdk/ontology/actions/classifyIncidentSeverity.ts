import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyIncidentSeverity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedEndpoints: {
      displayName: 'AffectedEndpoints';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentId: {
      displayName: 'IncidentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meanTimeToResolveMinutes: {
      displayName: 'MeanTimeToResolveMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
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
   * Applies the DMN incident-severity decision table to classify a detected network fault.
   */
  export interface Params {
    readonly affectedEndpoints: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentId: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meanTimeToResolveMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies the DMN incident-severity decision table to classify a detected network fault.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyIncidentSeverity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyIncidentSeverity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies the DMN incident-severity decision table to classify a detected network fault.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedEndpoints
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentId
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"integer">} [meanTimeToResolveMinutes]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyIncidentSeverity extends ActionDefinition<classifyIncidentSeverity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyIncidentSeverity';
    description: 'Applies the DMN incident-severity decision table to classify a detected network fault.';
    displayName: 'Classify Incident Severity';
    modifiedEntities: {
      NetworkIncident: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyIncidentSeverity.ParamsDefinition;
    rid: 'ri.action.classify-incident-severity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-incident-severity';

    signatures: classifyIncidentSeverity.Signatures;
  };
  apiName: 'classifyIncidentSeverity';
  type: 'action';
  unsanitizedApiName: 'classify-incident-severity';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyIncidentSeverity: classifyIncidentSeverity = {
  apiName: 'classifyIncidentSeverity',
  type: 'action',
  unsanitizedApiName: 'classify-incident-severity',
  osdkMetadata: $osdkMetadata,
};
