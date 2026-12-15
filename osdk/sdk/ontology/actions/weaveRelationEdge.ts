import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace weaveRelationEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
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
    edgeType: {
      displayName: 'EdgeType';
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
    firstObservedDate: {
      displayName: 'FirstObservedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceDocumentId: {
      displayName: 'SourceDocumentId';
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
   * Create or update a relation edge connecting two public roles based on sourced evidence, recording confidence level and verification status.
   */
  export interface Params {
    readonly confidenceLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstObservedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceDocumentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a relation edge connecting two public roles based on sourced evidence, recording confidence level and verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: weaveRelationEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<weaveRelationEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a relation edge connecting two public roles based on sourced evidence, recording confidence level and verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} edgeType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} firstObservedDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [sourceDocumentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface weaveRelationEdge extends ActionDefinition<weaveRelationEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'weaveRelationEdge';
    description: 'Create or update a relation edge connecting two public roles based on sourced evidence, recording confidence level and verification status.';
    displayName: 'Weave Relation Edge';
    modifiedEntities: {
      RelationEdge: {
        created: true;
        modified: false;
      };
    };
    parameters: weaveRelationEdge.ParamsDefinition;
    rid: 'ri.action.weave-relation-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'weave-relation-edge';

    signatures: weaveRelationEdge.Signatures;
  };
  apiName: 'weaveRelationEdge';
  type: 'action';
  unsanitizedApiName: 'weave-relation-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const weaveRelationEdge: weaveRelationEdge = {
  apiName: 'weaveRelationEdge',
  type: 'action',
  unsanitizedApiName: 'weave-relation-edge',
  osdkMetadata: $osdkMetadata,
};
