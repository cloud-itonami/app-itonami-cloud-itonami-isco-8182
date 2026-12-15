import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace raiseSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernDescription: {
      displayName: 'ConcernDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    flagId: {
      displayName: 'FlagId';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a new safety concern flag and triggers governor review if severity exceeds the policy threshold.
   */
  export interface Params {
    readonly concernDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved: ActionParam.PrimitiveType<'boolean'>;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly raisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new safety concern flag and triggers governor review if severity exceeds the policy threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: raiseSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<raiseSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new safety concern flag and triggers governor review if severity exceeds the policy threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [concernDescription]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResolved
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} raisedAt
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface raiseSafetyConcern extends ActionDefinition<raiseSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'raiseSafetyConcern';
    description: 'Creates a new safety concern flag and triggers governor review if severity exceeds the policy threshold.';
    displayName: 'Raise Safety Concern';
    modifiedEntities: {
      SafetyConcernFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: raiseSafetyConcern.ParamsDefinition;
    rid: 'ri.action.raise-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'raise-safety-concern';

    signatures: raiseSafetyConcern.Signatures;
  };
  apiName: 'raiseSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'raise-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const raiseSafetyConcern: raiseSafetyConcern = {
  apiName: 'raiseSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'raise-safety-concern',
  osdkMetadata: $osdkMetadata,
};
