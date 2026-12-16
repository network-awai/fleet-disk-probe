import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProbeMachine = defineObject({
  apiName: "ProbeMachine",
  displayName: "Probe Machine",
  pluralDisplayName: "Probe Machines",
  description: "A macOS machine registered with the fleet disk probe collector, running the LaunchAgent that reports disk usage every 30 minutes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    orcaEnvironmentId: str(),
    collectorUrl: str(),
    lastReportedAt: ts(),
    agentActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiskReport = defineObject({
  apiName: "DiskReport",
  displayName: "Disk Report",
  pluralDisplayName: "Disk Reports",
  description: "A single disk-space telemetry payload ingested from a probe machine, containing free-space metrics for /System/Volumes/Data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportedAt: ts(),
    totalBytes: int(),
    freeBytes: int(),
    usedBytes: int(),
    freePercent: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiskPolicy = defineObject({
  apiName: "DiskPolicy",
  displayName: "Disk Policy",
  pluralDisplayName: "Disk Policys",
  description: "A governance policy defining the minimum acceptable free-space threshold and enforcement mode for the fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    minFreePercent: dbl(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyViolation = defineObject({
  apiName: "PolicyViolation",
  displayName: "Policy Violation",
  pluralDisplayName: "Policy Violations",
  description: "A recorded violation event when a probe machine's disk report falls below the configured policy threshold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    detectedAt: ts(),
    observedFreePercent: dbl(),
    thresholdPercent: dbl(),
    resolved: bool(),
    resolutionNotes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLaunchAgentDefinition = defineObject({
  apiName: "LaunchAgentDefinition",
  displayName: "Launch Agent Definition",
  pluralDisplayName: "Launch Agent Definitions",
  description: "The macOS LaunchAgent plist definition that schedules periodic disk probe execution on a probe machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    label: str(),
    startIntervalSeconds: int(),
    runAtLoad: bool(),
    scriptPath: str(),
    loadedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectorEndpoint = defineObject({
  apiName: "CollectorEndpoint",
  displayName: "Collector Endpoint",
  pluralDisplayName: "Collector Endpoints",
  description: "A LAN collector endpoint that receives disk report POST requests from probe machines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    ingestedCount: int(),
    lastIngestedAt: ts(),
    operational: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProbeMachineReports = defineLink({
  apiName: "probeMachineReports",
  one: {
    object: objProbeMachine,
    metadata: {
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiskReport,
    metadata: {
      apiName: "sourceMachine",
      displayName: "sourceMachine",
      pluralDisplayName: "sourceMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiskReportViolatesPolicy = defineLink({
  apiName: "diskReportViolatesPolicy",
  one: {
    object: objDiskReport,
    metadata: {
      apiName: "violations",
      displayName: "violations",
      pluralDisplayName: "violations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyViolation,
    metadata: {
      apiName: "triggeringReport",
      displayName: "triggeringReport",
      pluralDisplayName: "triggeringReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyViolationOnMachine = defineLink({
  apiName: "policyViolationOnMachine",
  one: {
    object: objPolicyViolation,
    metadata: {
      apiName: "violations",
      displayName: "violations",
      pluralDisplayName: "violations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbeMachine,
    metadata: {
      apiName: "affectedMachine",
      displayName: "affectedMachine",
      pluralDisplayName: "affectedMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProbeMachineRunsAgent = defineLink({
  apiName: "probeMachineRunsAgent",
  one: {
    object: objProbeMachine,
    metadata: {
      apiName: "agentDefinitions",
      displayName: "agentDefinitions",
      pluralDisplayName: "agentDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaunchAgentDefinition,
    metadata: {
      apiName: "hostMachine",
      displayName: "hostMachine",
      pluralDisplayName: "hostMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiskReportIngestedVia = defineLink({
  apiName: "diskReportIngestedVia",
  one: {
    object: objDiskReport,
    metadata: {
      apiName: "ingestedReports",
      displayName: "ingestedReports",
      pluralDisplayName: "ingestedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectorEndpoint,
    metadata: {
      apiName: "ingestionEndpoint",
      displayName: "ingestionEndpoint",
      pluralDisplayName: "ingestionEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "fleetDiskProbeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "fleetDiskProbeGovernedRecords",
      displayName: "fleetDiskProbeGovernedRecords",
      pluralDisplayName: "fleetDiskProbeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbeMachine,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "fleetDiskProbeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "fleetDiskProbeDomainItems",
      displayName: "fleetDiskProbeDomainItems",
      pluralDisplayName: "fleetDiskProbeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbeMachine,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterProbeMachine = defineCreateObjectAction({
  objectType: objProbeMachine,
  apiName: "register-probe-machine",
  displayName: "Register Probe Machine",
  description: "Registers a new macOS machine into the fleet disk probe ontology, associating it with an Orca environment and collector endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostname: reqStr(),
    orcaEnvironmentId: reqStr(),
    collectorUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestDiskReport = defineCreateObjectAction({
  objectType: objDiskReport,
  apiName: "ingest-disk-report",
  displayName: "Ingest Disk Report",
  description: "Ingests a 4-field JSON disk report payload from a probe machine into the ontology, linking it to the source machine and collector endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportedAt: reqTs(),
    totalBytes: reqInt(),
    freeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateDiskPolicy = defineCreateObjectAction({
  objectType: objDiskPolicy,
  apiName: "evaluate-disk-policy",
  displayName: "Evaluate Disk Policy",
  description: "Evaluates the latest disk reports against the configured policy threshold and flags any breaches as violations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    minFreePercent: reqDbl(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolvePolicyViolation = defineCreateObjectAction({
  objectType: objPolicyViolation,
  apiName: "resolve-policy-violation",
  displayName: "Resolve Policy Violation",
  description: "Marks a policy violation as resolved with optional resolution notes, recording the remediation outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    detectedAt: reqTs(),
    observedFreePercent: reqDbl(),
    thresholdPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateLaunchAgent = defineCreateObjectAction({
  objectType: objLaunchAgentDefinition,
  apiName: "deactivate-launch-agent",
  displayName: "Deactivate Launch Agent",
  description: "Deactivates the LaunchAgent definition for a probe machine, stopping periodic disk probe execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    label: reqStr(),
    startIntervalSeconds: reqInt(),
    runAtLoad: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
