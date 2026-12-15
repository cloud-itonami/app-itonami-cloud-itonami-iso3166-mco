import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyFiscalDeclaration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declarationType: {
      displayName: 'DeclarationType';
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
    fiscalYear: {
      displayName: 'FiscalYear';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportedRevenue: {
      displayName: 'ReportedRevenue';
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
   * Marks a fiscal declaration as verified by the Direction des Services Fiscaux, satisfying the fiscal-declaration-unverified HARD gate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalYear: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportedRevenue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a fiscal declaration as verified by the Direction des Services Fiscaux, satisfying the fiscal-declaration-unverified HARD gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyFiscalDeclaration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyFiscalDeclaration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a fiscal declaration as verified by the Direction des Services Fiscaux, satisfying the fiscal-declaration-unverified HARD gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declarationType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fiscalYear
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} reportedRevenue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyFiscalDeclaration extends ActionDefinition<verifyFiscalDeclaration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFiscalDeclaration';
    description: 'Marks a fiscal declaration as verified by the Direction des Services Fiscaux, satisfying the fiscal-declaration-unverified HARD gate.';
    displayName: 'Verify Fiscal Declaration';
    modifiedEntities: {
      FiscalDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyFiscalDeclaration.ParamsDefinition;
    rid: 'ri.action.verify-fiscal-declaration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-fiscal-declaration';

    signatures: verifyFiscalDeclaration.Signatures;
  };
  apiName: 'verifyFiscalDeclaration';
  type: 'action';
  unsanitizedApiName: 'verify-fiscal-declaration';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyFiscalDeclaration: verifyFiscalDeclaration = {
  apiName: 'verifyFiscalDeclaration',
  type: 'action',
  unsanitizedApiName: 'verify-fiscal-declaration',
  osdkMetadata: $osdkMetadata,
};
