import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPressureReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boilerUnitId: {
      displayName: 'BoilerUnitId';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWithinSafeRange: {
      displayName: 'IsWithinSafeRange';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measuredPressureKpa: {
      displayName: 'MeasuredPressureKpa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readingTimestamp: {
      displayName: 'ReadingTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Creates a new pressure log entry from an operator or probe reading, validating against the governor policy threshold.
   */
  export interface Params {
    readonly boilerUnitId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinSafeRange: ActionParam.PrimitiveType<'boolean'>;

    readonly measuredPressureKpa: ActionParam.PrimitiveType<'double'>;

    readonly readingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new pressure log entry from an operator or probe reading, validating against the governor policy threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPressureReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPressureReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new pressure log entry from an operator or probe reading, validating against the governor policy threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [boilerUnitId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flagId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isWithinSafeRange
 * @param {ActionParam.PrimitiveType<"double">} measuredPressureKpa
 * @param {ActionParam.PrimitiveType<"timestamp">} readingTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPressureReading extends ActionDefinition<recordPressureReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPressureReading';
    description: 'Creates a new pressure log entry from an operator or probe reading, validating against the governor policy threshold.';
    displayName: 'Record Pressure Reading';
    modifiedEntities: {
      PressureLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPressureReading.ParamsDefinition;
    rid: 'ri.action.record-pressure-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-pressure-reading';

    signatures: recordPressureReading.Signatures;
  };
  apiName: 'recordPressureReading';
  type: 'action';
  unsanitizedApiName: 'record-pressure-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPressureReading: recordPressureReading = {
  apiName: 'recordPressureReading',
  type: 'action',
  unsanitizedApiName: 'record-pressure-reading',
  osdkMetadata: $osdkMetadata,
};
