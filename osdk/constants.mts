export const REPO_FULL_NAME = "network-awai/fleet-disk-probe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-fleet-disk-probe-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.fleetdiskprobe" as const;
export const ONTOLOGY_API_NAME = "networkAwaiFleetDiskProbe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fleet Disk Probe" as const;
export const ONTOLOGY_SUMMARY = "Ontology for LAN-local disk-space telemetry collection, policy enforcement, and violation resolution across a fleet of macOS machines managed via Orca environments." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "fleetDiskProbeToRepositoryAnchor",
    "fromObject": "ProbeMachine",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "fleetDiskProbeToCanonicalParent",
    "fromObject": "ProbeMachine",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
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
  "DiskPolicy": "entityId",
  "PolicyViolation": "entityId",
  "LaunchAgentDefinition": "entityId",
  "CollectorEndpoint": "entityId"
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
    "objectType": "DiskPolicy",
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
