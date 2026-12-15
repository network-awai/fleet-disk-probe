export const REPO_FULL_NAME = "network-awai/fleet-disk-probe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-fleet-disk-probe-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.fleetdiskprobe" as const;
export const ONTOLOGY_API_NAME = "networkAwaiFleetDiskProbe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fleet Disk Probe" as const;
export const ONTOLOGY_SUMMARY = "Ontology for local disk-space telemetry agents that report free space on macOS machines to a LAN collector every 30 minutes." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fleet-disk-probe-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProbeMachine": "entityId",
  "DiskReport": "entityId",
  "CollectorEndpoint": "entityId",
  "LaunchAgentDefinition": "entityId",
  "DiskPolicy": "entityId",
  "PolicyViolation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-probe-machine": {
    "objectType": "ProbeMachine",
    "primaryKey": "entityId"
  },
  "ingest-disk-report": {
    "objectType": "DiskReport",
    "primaryKey": "entityId"
  },
  "evaluate-disk-policy": {
    "objectType": "PolicyViolation",
    "primaryKey": "entityId"
  },
  "resolve-policy-violation": {
    "objectType": "PolicyViolation",
    "primaryKey": "entityId"
  },
  "deactivate-launch-agent": {
    "objectType": "LaunchAgentDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
