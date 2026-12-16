import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPublicRole {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentDate: {
      displayName: 'AppointmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    roleTitle: {
      displayName: 'RoleTitle';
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
    termEndDate: {
      displayName: 'TermEndDate';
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
   * Registers a new public role node into the accountability map with mandatory source provenance.
   */
  export interface Params {
    readonly appointmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly roleTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourceRegistryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly termEndDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new public role node into the accountability map with mandatory source provenance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPublicRole.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPublicRole.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new public role node into the accountability map with mandatory source provenance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appointmentDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrent]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} roleTitle
 * @param {ActionParam.PrimitiveType<"string">} [sourceRegistryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} termEndDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPublicRole extends ActionDefinition<registerPublicRole.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPublicRole';
    description: 'Registers a new public role node into the accountability map with mandatory source provenance.';
    displayName: 'Register Public Role';
    modifiedEntities: {
      PublicRole: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPublicRole.ParamsDefinition;
    rid: 'ri.action.register-public-role';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-public-role';

    signatures: registerPublicRole.Signatures;
  };
  apiName: 'registerPublicRole';
  type: 'action';
  unsanitizedApiName: 'register-public-role';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPublicRole: registerPublicRole = {
  apiName: 'registerPublicRole',
  type: 'action',
  unsanitizedApiName: 'register-public-role',
  osdkMetadata: $osdkMetadata,
};
