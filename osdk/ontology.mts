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
  description: "Common governed interface for network-awai/fleet-disk-probe under ADR-2608130100 and ADR-0093.",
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

export const objProbeMachine = defineObject({
  apiName: "ProbeMachine",
  displayName: "Probe Machine",
  pluralDisplayName: "Probe Machines",
  description: "A macOS host running the fleet-disk-probe LaunchAgent that reports disk usage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    lanAddress: str(),
    orcaEnvironmentId: str(),
    lastReportedAt: ts(),
    agentActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiskReport = defineObject({
  apiName: "DiskReport",
  displayName: "Disk Report",
  pluralDisplayName: "Disk Reports",
  description: "A single 4-field JSON payload pushed by disk_probe.sh to the collector.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalBytes: int(),
    freeBytes: int(),
    usedPercent: dbl(),
    reportedAt: ts(),
    probeScriptVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectorEndpoint = defineObject({
  apiName: "CollectorEndpoint",
  displayName: "Collector Endpoint",
  pluralDisplayName: "Collector Endpoints",
  description: "A LAN-reachable HTTP endpoint that receives disk probe POST requests.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    port: int(),
    isReachable: bool(),
    lastSeenAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLaunchAgentDefinition = defineObject({
  apiName: "LaunchAgentDefinition",
  displayName: "Launch Agent Definition",
  pluralDisplayName: "Launch Agent Definitions",
  description: "The plist configuration that schedules disk_probe.sh via macOS launchd.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plistLabel: str(),
    startIntervalSeconds: int(),
    runAtLoad: bool(),
    scriptPath: str(),
    installedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiskPolicy = defineObject({
  apiName: "DiskPolicy",
  displayName: "Disk Policy",
  pluralDisplayName: "Disk Policys",
  description: "A fleet-wide rule enforcing minimum free disk space.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    minFreePercent: dbl(),
    enforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyViolation = defineObject({
  apiName: "PolicyViolation",
  displayName: "Policy Violation",
  pluralDisplayName: "Policy Violations",
  description: "A record indicating a machine breached the minimum free disk policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    detectedAt: ts(),
    freePercentAtDetection: dbl(),
    resolved: bool(),
    severity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProbeMachineReports = defineLink({
  apiName: "probeMachineReports",
  one: {
    object: objProbeMachine,
    metadata: {
      apiName: "diskReports",
      displayName: "diskReports",
      pluralDisplayName: "diskReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiskReport,
    metadata: {
      apiName: "probeMachine",
      displayName: "probeMachine",
      pluralDisplayName: "probeMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProbeMachineUsesAgent = defineLink({
  apiName: "probeMachineUsesAgent",
  one: {
    object: objProbeMachine,
    metadata: {
      apiName: "launchAgents",
      displayName: "launchAgents",
      pluralDisplayName: "launchAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaunchAgentDefinition,
    metadata: {
      apiName: "probeMachines",
      displayName: "probeMachines",
      pluralDisplayName: "probeMachines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProbeMachinePostsTo = defineLink({
  apiName: "probeMachinePostsTo",
  one: {
    object: objProbeMachine,
    metadata: {
      apiName: "collectorEndpoints",
      displayName: "collectorEndpoints",
      pluralDisplayName: "collectorEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectorEndpoint,
    metadata: {
      apiName: "probeMachines",
      displayName: "probeMachines",
      pluralDisplayName: "probeMachines",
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
      apiName: "policyViolations",
      displayName: "policyViolations",
      pluralDisplayName: "policyViolations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyViolation,
    metadata: {
      apiName: "diskReport",
      displayName: "diskReport",
      pluralDisplayName: "diskReport",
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
      apiName: "probeMachines",
      displayName: "probeMachines",
      pluralDisplayName: "probeMachines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbeMachine,
    metadata: {
      apiName: "policyViolations",
      displayName: "policyViolations",
      pluralDisplayName: "policyViolations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterProbeMachine = defineCreateObjectAction({
  objectType: objProbeMachine,
  apiName: "register-probe-machine",
  displayName: "Register Probe Machine",
  description: "Register a new macOS machine into the fleet disk probe ontology after install.sh completes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostname: reqStr(),
    lanAddress: reqStr(),
    orcaEnvironmentId: reqStr(),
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
  description: "Record a new disk report received from a probe machine's POST to the collector.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalBytes: reqInt(),
    freeBytes: reqInt(),
    usedPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateDiskPolicy = defineCreateObjectAction({
  objectType: objPolicyViolation,
  apiName: "evaluate-disk-policy",
  displayName: "Evaluate Disk Policy",
  description: "Check a disk report against the active disk policy and create a violation if the free threshold is breached.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    detectedAt: reqTs(),
    freePercentAtDetection: reqDbl(),
    resolved: reqBool(),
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
  description: "Mark a policy violation as resolved after disk space has been reclaimed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    detectedAt: reqTs(),
    freePercentAtDetection: reqDbl(),
    resolved: reqBool(),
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
  description: "Uninstall the LaunchAgent from a machine via uninstall.sh and mark the agent definition as inactive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plistLabel: reqStr(),
    startIntervalSeconds: reqInt(),
    runAtLoad: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
