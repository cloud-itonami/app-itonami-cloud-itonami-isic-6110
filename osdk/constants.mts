export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6110" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-611-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wirednetworkoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6110" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wired Telecommunications Network Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6110 wired-network operator lifecycle: demand intake, right-of-way verification, route-capacity screening, lightpath provisioning, and teardown." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wired-network-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceDemandIntake": "intakeId",
  "CarrierLicenseRecord": "licenseId",
  "RouteCapacityScreen": "screenId",
  "LightpathProvisioning": "lightpathId",
  "NetworkIncident": "incidentId",
  "GovernanceAuditEntry": "auditEntryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-demand-intake": {
    "objectType": "ServiceDemandIntake",
    "primaryKey": "intakeId"
  },
  "verify-carrier-license": {
    "objectType": "CarrierLicenseRecord",
    "primaryKey": "licenseId"
  },
  "execute-capacity-screen": {
    "objectType": "RouteCapacityScreen",
    "primaryKey": "screenId"
  },
  "provision-lightpath": {
    "objectType": "LightpathProvisioning",
    "primaryKey": "lightpathId"
  },
  "teardown-lightpath": {
    "objectType": "LightpathProvisioning",
    "primaryKey": "lightpathId"
  },
  "classify-incident-severity": {
    "objectType": "NetworkIncident",
    "primaryKey": "incidentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
