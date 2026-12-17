import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market-Entry Application",
  pluralDisplayName: "Market-Entry Applications",
  description: "A formal application filed with Monaco's Répertoire du Commerce et de l'Industrie (RCI) for market entry under a declared activity category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    declaredActivityCategory: str(),
    filingTimestamp: ts(),
    isResidentEntity: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRciClearanceRecord = defineObject({
  apiName: "RciClearanceRecord",
  displayName: "RCI Clearance Record",
  pluralDisplayName: "RCI Clearance Records",
  description: "A clearance artifact (declaration-receipt or administrative-authorization) issued by the RCI for a market-entry application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clearanceType: str(),
    issuingAuthority: str(),
    issuedTimestamp: ts(),
    isExpired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFiscalDeclaration = defineObject({
  apiName: "FiscalDeclaration",
  displayName: "Fiscal Declaration",
  pluralDisplayName: "Fiscal Declarations",
  description: "A tax declaration filed with Monaco's Direction des Services Fiscaux for Impôt sur les Bénéfices verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declarationType: str(),
    fiscalYear: int(),
    reportedRevenue: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A single statutory provision from Monaco's legal code relevant to market-entry compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionCode: str(),
    chapterTitle: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureEntry = defineObject({
  apiName: "RegionalCultureEntry",
  displayName: "Regional Culture Entry",
  pluralDisplayName: "Regional Culture Entrys",
  description: "A catalog entry for Monaco's regional cultural heritage (dishes, protected products, crafts, festivals, heritage sites).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    category: str(),
    nameLocal: str(),
    isProtected: bool(),
    catalogedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A named phase in the market-entry compliance lifecycle, tracked through the governor state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    enteredTimestamp: ts(),
    exitedTimestamp: ts(),
    isTerminal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasClearance = defineLink({
  apiName: "applicationHasClearance",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "clearanceRecords",
      displayName: "clearanceRecords",
      pluralDisplayName: "clearanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRciClearanceRecord,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationHasFiscalDeclaration = defineLink({
  apiName: "applicationHasFiscalDeclaration",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "fiscalDeclarations",
      displayName: "fiscalDeclarations",
      pluralDisplayName: "fiscalDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFiscalDeclaration,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClearanceGovernsPhase = defineLink({
  apiName: "clearanceGovernsPhase",
  one: {
    object: objRciClearanceRecord,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "clearanceRecord",
      displayName: "clearanceRecord",
      pluralDisplayName: "clearanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteProvisionInformsApplication = defineLink({
  apiName: "statuteProvisionInformsApplication",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "informedApplications",
      displayName: "informedApplications",
      pluralDisplayName: "informedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "statuteProvision",
      displayName: "statuteProvision",
      pluralDisplayName: "statuteProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureEntryCatalogedUnder = defineLink({
  apiName: "cultureEntryCatalogedUnder",
  one: {
    object: objRegionalCultureEntry,
    metadata: {
      apiName: "catalogedPhases",
      displayName: "catalogedPhases",
      pluralDisplayName: "catalogedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "cultureEntry",
      displayName: "cultureEntry",
      pluralDisplayName: "cultureEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "file-market-entry-application",
  displayName: "File Market-Entry Application",
  description: "Creates a new market-entry application record and transitions the associated compliance phase to 'intake'.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    declaredActivityCategory: reqStr(),
    filingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueRciClearance = defineCreateObjectAction({
  objectType: objRciClearanceRecord,
  apiName: "issue-rci-clearance",
  displayName: "Issue RCI Clearance",
  description: "Issues a declaration-receipt or administrative-authorization clearance against an existing market-entry application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clearanceType: reqStr(),
    issuingAuthority: reqStr(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyFiscalDeclaration = defineCreateObjectAction({
  objectType: objFiscalDeclaration,
  apiName: "verify-fiscal-declaration",
  displayName: "Verify Fiscal Declaration",
  description: "Marks a fiscal declaration as verified by the Direction des Services Fiscaux, satisfying the fiscal-declaration-unverified HARD gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declarationType: reqStr(),
    fiscalYear: reqInt(),
    reportedRevenue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions a compliance phase from its current state to the next phase in the market-entry lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    enteredTimestamp: reqTs(),
    exitedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogRegionalCulture = defineCreateObjectAction({
  objectType: objRegionalCultureEntry,
  apiName: "catalog-regional-culture",
  displayName: "Catalog Regional Culture",
  description: "Adds a new regional-culture entry (dish, craft, festival, etc.) to the Monaco culture catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    category: reqStr(),
    nameLocal: reqStr(),
    isProtected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
