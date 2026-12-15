import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6110 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceDemandIntake = defineObject({
  apiName: "ServiceDemandIntake",
  displayName: "Service Demand Intake",
  pluralDisplayName: "Service Demand Intakes",
  description: "A customer-facing request for wired telecommunications capacity, capturing origin/destination endpoints, required bandwidth, and service-class tier.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    originEndpoint: str(),
    destinationEndpoint: str(),
    requiredBandwidthGbps: dbl(),
    serviceClassTier: str(),
    submittedAt: ts(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarrierLicenseRecord = defineObject({
  apiName: "CarrierLicenseRecord",
  displayName: "Carrier License Record",
  pluralDisplayName: "Carrier License Records",
  description: "A regulatory authorization (right-of-way, carrier license, or dark-fibre lease) required before route provisioning can proceed.",
  primaryKeyPropertyApiName: "licenseId",
  titlePropertyApiName: "licenseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    licenseId: str(),
    issuingAuthority: str(),
    licenseType: str(),
    validFrom: ts(),
    validUntil: ts(),
    isActive: bool(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteCapacityScreen = defineObject({
  apiName: "RouteCapacityScreen",
  displayName: "Route Capacity Screen",
  pluralDisplayName: "Route Capacity Screens",
  description: "An evaluation of physical route feasibility against available fibre capacity, produced by the APN routing-and-wavelength-assignment engine.",
  primaryKeyPropertyApiName: "screenId",
  titlePropertyApiName: "screenId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screenId: str(),
    candidateRoutes: int(),
    feasibleRoutes: int(),
    totalAvailableCapacityGbps: dbl(),
    screenedAt: ts(),
    isScreenPassed: bool(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLightpathProvisioning = defineObject({
  apiName: "LightpathProvisioning",
  displayName: "Lightpath Provisioning",
  pluralDisplayName: "Lightpath Provisionings",
  description: "An active lightpath assignment connecting two endpoints, governed by the network-provisioning governor and tracked through BPMN lifecycle.",
  primaryKeyPropertyApiName: "lightpathId",
  titlePropertyApiName: "lightpathId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lightpathId: str(),
    assignedWavelength: int(),
    provisionedBandwidthGbps: dbl(),
    provisionedAt: ts(),
    governorApproved: bool(),
    currentPhase: str(),
    screenId: str(),
    incidentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkIncident = defineObject({
  apiName: "NetworkIncident",
  displayName: "Network Incident",
  pluralDisplayName: "Network Incidents",
  description: "A detected fault or degradation event on the wired network, classified by severity via the DMN incident-severity decision table.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    severityLevel: str(),
    affectedEndpoints: str(),
    detectedAt: ts(),
    isResolved: bool(),
    meanTimeToResolveMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditEntry = defineObject({
  apiName: "GovernanceAuditEntry",
  displayName: "Governance Audit Entry",
  pluralDisplayName: "Governance Audit Entrys",
  description: "An immutable ledger entry recording a governance decision, governor actuation, or policy override for traceability.",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    actorIdentity: str(),
    decisionOutcome: str(),
    policyReference: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    lightpathId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeRequiresLicense = defineLink({
  apiName: "intakeRequiresLicense",
  one: {
    object: objServiceDemandIntake,
    metadata: {
      apiName: "requiredLicenses",
      displayName: "requiredLicenses",
      pluralDisplayName: "requiredLicenses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarrierLicenseRecord,
    metadata: {
      apiName: "intakesRequiringLicense",
      displayName: "intakesRequiringLicense",
      pluralDisplayName: "intakesRequiringLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkIntakeTriggersScreen = defineLink({
  apiName: "intakeTriggersScreen",
  one: {
    object: objServiceDemandIntake,
    metadata: {
      apiName: "capacityScreens",
      displayName: "capacityScreens",
      pluralDisplayName: "capacityScreens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteCapacityScreen,
    metadata: {
      apiName: "intakesScreened",
      displayName: "intakesScreened",
      pluralDisplayName: "intakesScreened",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkScreenEnablesProvisioning = defineLink({
  apiName: "screenEnablesProvisioning",
  one: {
    object: objRouteCapacityScreen,
    metadata: {
      apiName: "provisionedLightpaths",
      displayName: "provisionedLightpaths",
      pluralDisplayName: "provisionedLightpaths",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLightpathProvisioning,
    metadata: {
      apiName: "enablingScreen",
      displayName: "enablingScreen",
      pluralDisplayName: "enablingScreen",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "screenId",
});

export const linkIncidentAffectsLightpath = defineLink({
  apiName: "incidentAffectsLightpath",
  one: {
    object: objNetworkIncident,
    metadata: {
      apiName: "affectedLightpaths",
      displayName: "affectedLightpaths",
      pluralDisplayName: "affectedLightpaths",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLightpathProvisioning,
    metadata: {
      apiName: "incidentAffecting",
      displayName: "incidentAffecting",
      pluralDisplayName: "incidentAffecting",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "incidentId",
});

export const linkProvisioningAuditedBy = defineLink({
  apiName: "provisioningAuditedBy",
  one: {
    object: objLightpathProvisioning,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "auditedProvisioning",
      displayName: "auditedProvisioning",
      pluralDisplayName: "auditedProvisioning",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lightpathId",
});

export const actionSubmitDemandIntake = defineCreateObjectAction({
  objectType: objServiceDemandIntake,
  apiName: "submit-demand-intake",
  displayName: "Submit Demand Intake",
  description: "Creates a new service demand intake record from operator console or API submission.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    originEndpoint: reqStr(),
    destinationEndpoint: reqStr(),
    requiredBandwidthGbps: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCarrierLicense = defineCreateObjectAction({
  objectType: objCarrierLicenseRecord,
  apiName: "verify-carrier-license",
  displayName: "Verify Carrier License",
  description: "Validates a carrier license against issuing-authority records and updates active status.",
  status: "active",
  parameterConfiguration: {
    licenseId: reqStr(),
    issuingAuthority: reqStr(),
    licenseType: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteCapacityScreen = defineCreateObjectAction({
  objectType: objRouteCapacityScreen,
  apiName: "execute-capacity-screen",
  displayName: "Execute Capacity Screen",
  description: "Runs the APN routing-and-wavelength-assignment engine to evaluate route feasibility for a demand.",
  status: "active",
  parameterConfiguration: {
    screenId: reqStr(),
    candidateRoutes: reqInt(),
    feasibleRoutes: reqInt(),
    totalAvailableCapacityGbps: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionLightpath = defineCreateObjectAction({
  objectType: objLightpathProvisioning,
  apiName: "provision-lightpath",
  displayName: "Provision Lightpath",
  description: "Assigns a wavelength and activates a lightpath after governor approval of the provisioning proposal.",
  status: "active",
  parameterConfiguration: {
    lightpathId: reqStr(),
    assignedWavelength: reqInt(),
    provisionedBandwidthGbps: reqDbl(),
    provisionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTeardownLightpath = defineCreateObjectAction({
  objectType: objLightpathProvisioning,
  apiName: "teardown-lightpath",
  displayName: "Teardown Lightpath",
  description: "Deactivates and releases a lightpath, returning capacity to the pool and logging the teardown.",
  status: "active",
  parameterConfiguration: {
    lightpathId: reqStr(),
    assignedWavelength: reqInt(),
    provisionedBandwidthGbps: reqDbl(),
    provisionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyIncidentSeverity = defineCreateObjectAction({
  objectType: objNetworkIncident,
  apiName: "classify-incident-severity",
  displayName: "Classify Incident Severity",
  description: "Applies the DMN incident-severity decision table to classify a detected network fault.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    severityLevel: reqStr(),
    affectedEndpoints: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
