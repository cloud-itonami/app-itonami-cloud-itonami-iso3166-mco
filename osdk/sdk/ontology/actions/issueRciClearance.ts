import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueRciClearance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clearanceType: {
      displayName: 'ClearanceType';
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
    isExpired: {
      displayName: 'IsExpired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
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
   * Issues a declaration-receipt or administrative-authorization clearance against an existing market-entry application.
   */
  export interface Params {
    readonly clearanceType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExpired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a declaration-receipt or administrative-authorization clearance against an existing market-entry application.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueRciClearance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueRciClearance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a declaration-receipt or administrative-authorization clearance against an existing market-entry application.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clearanceType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isExpired]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueRciClearance extends ActionDefinition<issueRciClearance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueRciClearance';
    description: 'Issues a declaration-receipt or administrative-authorization clearance against an existing market-entry application.';
    displayName: 'Issue RCI Clearance';
    modifiedEntities: {
      RciClearanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueRciClearance.ParamsDefinition;
    rid: 'ri.action.issue-rci-clearance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-rci-clearance';

    signatures: issueRciClearance.Signatures;
  };
  apiName: 'issueRciClearance';
  type: 'action';
  unsanitizedApiName: 'issue-rci-clearance';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueRciClearance: issueRciClearance = {
  apiName: 'issueRciClearance',
  type: 'action',
  unsanitizedApiName: 'issue-rci-clearance',
  osdkMetadata: $osdkMetadata,
};
