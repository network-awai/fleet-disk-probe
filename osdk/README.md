<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/fleet-disk-probe — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-fleet-disk-probe-v1`
- **Display Name**: Fleet Disk Probe
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `fleetDiskProbeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `fleetDiskProbeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProbeMachine` (PK: `entityId`) — A macOS machine registered with the fleet disk probe collector, running the LaunchAgent that reports disk usage every 30 minutes.
- `DiskReport` (PK: `entityId`) — A single disk-space telemetry payload ingested from a probe machine, containing free-space metrics for /System/Volumes/Data.
- `DiskPolicy` (PK: `entityId`) — A governance policy defining the minimum acceptable free-space threshold and enforcement mode for the fleet.
- `PolicyViolation` (PK: `entityId`) — A recorded violation event when a probe machine's disk report falls below the configured policy threshold.
- `LaunchAgentDefinition` (PK: `entityId`) — The macOS LaunchAgent plist definition that schedules periodic disk probe execution on a probe machine.
- `CollectorEndpoint` (PK: `entityId`) — A LAN collector endpoint that receives disk report POST requests from probe machines.
