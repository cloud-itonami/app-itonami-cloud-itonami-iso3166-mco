import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RciClearanceRecord } from './RciClearanceRecord.js';
import type { FiscalDeclaration } from './FiscalDeclaration.js';
import type { StatuteProvision } from './StatuteProvision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MarketEntryApplication {
  export type PropertyKeys =
    | 'applicantName'
    | 'createdAt'
    | 'declaredActivityCategory'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filingTimestamp'
    | 'governanceStatus'
    | 'isResidentEntity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly clearanceRecords: RciClearanceRecord.ObjectSet;
    readonly fiscalDeclarations: FiscalDeclaration.ObjectSet;
    readonly statuteProvision: $SingleLinkAccessor<StatuteProvision>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicantName'
     */
    readonly applicantName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaredActivityCategory'
     */
    readonly declaredActivityCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingTimestamp'
     */
    readonly filingTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResidentEntity'
     */
    readonly isResidentEntity: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MarketEntryApplication, MarketEntryApplication.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryApplication.Props = keyof MarketEntryApplication.Props,
  > = $Osdk.Instance<MarketEntryApplication, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryApplication.Props = keyof MarketEntryApplication.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryApplication extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryApplication';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryApplication.ObjectSet;
    props: MarketEntryApplication.Props;
    linksType: MarketEntryApplication.Links;
    strictProps: MarketEntryApplication.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MarketEntryApplication';
    description: "A formal application filed with Monaco's Répertoire du Commerce et de l'Industrie (RCI) for market entry under a declared activity category.";
    displayName: 'Market-Entry Application';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      clearanceRecords: $ObjectMetadata.Link<RciClearanceRecord, true>;
      fiscalDeclarations: $ObjectMetadata.Link<FiscalDeclaration, true>;
      statuteProvision: $ObjectMetadata.Link<StatuteProvision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicantName'
       */
      applicantName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredActivityCategory'
       */
      declaredActivityCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingTimestamp'
       */
      filingTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResidentEntity'
       */
      isResidentEntity: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MarketEntryApplication';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryApplication = {
  type: 'object',
  apiName: 'MarketEntryApplication',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryApplication',
  },
} satisfies MarketEntryApplication & { internalDoNotUseMetadata: { rid: string } } as MarketEntryApplication;
