<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-keizu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-keizu-v1`
- **Display Name**: Keizu Government Power-Relations Accountability Map
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `keizuPowerRelationsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `keizuPowerRelationsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PublicRole` (PK: `entityId`) — A disclosed public office or appointment held by a government actor, serving as the anchor node for the accountability map.
- `CommitteeMembership` (PK: `entityId`) — A record of a public role's membership in a specific government committee or commission.
- `MoneyFlowObservation` (PK: `entityId`) — A sourced observation of a monetary transaction or financial disclosure connected to a public role.
- `RelationEdge` (PK: `entityId`) — A directed edge in the relation graph connecting two public-role nodes, sourced from disclosed documents.
- `SourceRegistryEntry` (PK: `entityId`) — A registered and verified source document or disclosure used as provenance for keizu records.
- `SocialPost` (PK: `entityId`) — A publicly posted statement or social media post ingested as a potential signal for relation weaving.
