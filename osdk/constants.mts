export const REPO_FULL_NAME = "cloud-itonami/app-itonami-keizu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-keizu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.keizupowerrelations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKeizu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Keizu Government Power-Relations Accountability Map" as const;
export const ONTOLOGY_SUMMARY = "Ontology for weaving sourced public-role, committee, money-flow, and relation-edge records into an aggregate-first accountability map that discloses facts without producing guilt or influence scores." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "keizuPowerRelationsToRepositoryAnchor",
    "fromObject": "PublicRole",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "keizuPowerRelationsToCanonicalParent",
    "fromObject": "PublicRole",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/keizu-power-relations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PublicRole": "entityId",
  "CommitteeMembership": "entityId",
  "MoneyFlowObservation": "entityId",
  "RelationEdge": "entityId",
  "SourceRegistryEntry": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-public-role": {
    "objectType": "PublicRole",
    "primaryKey": "entityId"
  },
  "record-money-flow": {
    "objectType": "MoneyFlowObservation",
    "primaryKey": "entityId"
  },
  "weave-relation-edge": {
    "objectType": "RelationEdge",
    "primaryKey": "entityId"
  },
  "verify-source-registry": {
    "objectType": "SourceRegistryEntry",
    "primaryKey": "entityId"
  },
  "archive-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
