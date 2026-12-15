import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeMaintenanceRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignmentId: {
      displayName: 'AssignmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    boilerUnitId: {
      displayName: 'BoilerUnitId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    performedAt: {
      displayName: 'PerformedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recordId: {
      displayName: 'RecordId';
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
    workDescription: {
      displayName: 'WorkDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Marks a maintenance record as completed and closes any linked spare parts orders.
   */
  export interface Params {
    readonly assignmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly boilerUnitId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly orderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly performedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workDescription?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a maintenance record as completed and closes any linked spare parts orders.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeMaintenanceRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeMaintenanceRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a maintenance record as completed and closes any linked spare parts orders.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignmentId]
 * @param {ActionParam.PrimitiveType<"string">} boilerUnitId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompleted
 * @param {ActionParam.PrimitiveType<"string">} [orderId]
 * @param {ActionParam.PrimitiveType<"timestamp">} performedAt
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workDescription]
 */
export interface completeMaintenanceRecord extends ActionDefinition<completeMaintenanceRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeMaintenanceRecord';
    description: 'Marks a maintenance record as completed and closes any linked spare parts orders.';
    displayName: 'Complete Maintenance Record';
    modifiedEntities: {
      MaintenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeMaintenanceRecord.ParamsDefinition;
    rid: 'ri.action.complete-maintenance-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-maintenance-record';

    signatures: completeMaintenanceRecord.Signatures;
  };
  apiName: 'completeMaintenanceRecord';
  type: 'action';
  unsanitizedApiName: 'complete-maintenance-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeMaintenanceRecord: completeMaintenanceRecord = {
  apiName: 'completeMaintenanceRecord',
  type: 'action',
  unsanitizedApiName: 'complete-maintenance-record',
  osdkMetadata: $osdkMetadata,
};
