import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogRegionalCulture {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogedTimestamp: {
      displayName: 'CatalogedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    category: {
      displayName: 'Category';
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
    isProtected: {
      displayName: 'IsProtected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    nameLocal: {
      displayName: 'NameLocal';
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
   * Adds a new regional-culture entry (dish, craft, festival, etc.) to the Monaco culture catalog.
   */
  export interface Params {
    readonly catalogedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProtected: ActionParam.PrimitiveType<'boolean'>;

    readonly nameLocal: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new regional-culture entry (dish, craft, festival, etc.) to the Monaco culture catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogRegionalCulture.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogRegionalCulture.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new regional-culture entry (dish, craft, festival, etc.) to the Monaco culture catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isProtected
 * @param {ActionParam.PrimitiveType<"string">} nameLocal
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogRegionalCulture extends ActionDefinition<catalogRegionalCulture.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogRegionalCulture';
    description: 'Adds a new regional-culture entry (dish, craft, festival, etc.) to the Monaco culture catalog.';
    displayName: 'Catalog Regional Culture';
    modifiedEntities: {
      RegionalCultureEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogRegionalCulture.ParamsDefinition;
    rid: 'ri.action.catalog-regional-culture';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-regional-culture';

    signatures: catalogRegionalCulture.Signatures;
  };
  apiName: 'catalogRegionalCulture';
  type: 'action';
  unsanitizedApiName: 'catalog-regional-culture';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogRegionalCulture: catalogRegionalCulture = {
  apiName: 'catalogRegionalCulture',
  type: 'action',
  unsanitizedApiName: 'catalog-regional-culture',
  osdkMetadata: $osdkMetadata,
};
