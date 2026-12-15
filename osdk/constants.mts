export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mco" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.monacomarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mco" as const;
export const ONTOLOGY_DISPLAY_NAME = "Monaco Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Monaco's RCI-based market-entry regime, covering clearance, fiscal verification, statute compliance, and regional-culture catalog governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/monaco-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryApplication": "entityId",
  "RciClearanceRecord": "entityId",
  "FiscalDeclaration": "entityId",
  "StatuteProvision": "entityId",
  "RegionalCultureEntry": "entityId",
  "CompliancePhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "issue-rci-clearance": {
    "objectType": "RciClearanceRecord",
    "primaryKey": "entityId"
  },
  "verify-fiscal-declaration": {
    "objectType": "FiscalDeclaration",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "entityId"
  },
  "catalog-regional-culture": {
    "objectType": "RegionalCultureEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
