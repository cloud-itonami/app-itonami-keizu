import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMoneyFlow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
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
    flowAmount: {
      displayName: 'FlowAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    flowCurrency: {
      displayName: 'FlowCurrency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowDate: {
      displayName: 'FlowDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    flowDirection: {
      displayName: 'FlowDirection';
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
    sourceRegistryId: {
      displayName: 'SourceRegistryId';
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
   * Log a disclosed financial flow observation and associate it with the relevant public roles and source registry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowAmount: ActionParam.PrimitiveType<'double'>;

    readonly flowCurrency: ActionParam.PrimitiveType<'string'>;

    readonly flowDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly flowDirection?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceRegistryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a disclosed financial flow observation and associate it with the relevant public roles and source registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMoneyFlow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMoneyFlow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a disclosed financial flow observation and associate it with the relevant public roles and source registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} flowAmount
 * @param {ActionParam.PrimitiveType<"string">} flowCurrency
 * @param {ActionParam.PrimitiveType<"timestamp">} flowDate
 * @param {ActionParam.PrimitiveType<"string">} [flowDirection]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [sourceRegistryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMoneyFlow extends ActionDefinition<recordMoneyFlow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMoneyFlow';
    description: 'Log a disclosed financial flow observation and associate it with the relevant public roles and source registry.';
    displayName: 'Record Money Flow';
    modifiedEntities: {
      MoneyFlowObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMoneyFlow.ParamsDefinition;
    rid: 'ri.action.record-money-flow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-money-flow';

    signatures: recordMoneyFlow.Signatures;
  };
  apiName: 'recordMoneyFlow';
  type: 'action';
  unsanitizedApiName: 'record-money-flow';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMoneyFlow: recordMoneyFlow = {
  apiName: 'recordMoneyFlow',
  type: 'action',
  unsanitizedApiName: 'record-money-flow',
  osdkMetadata: $osdkMetadata,
};
