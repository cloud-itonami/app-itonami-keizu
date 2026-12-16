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

export const objPublicRole = defineObject({
  apiName: "PublicRole",
  displayName: "Public Role",
  pluralDisplayName: "Public Roles",
  description: "A disclosed public office or appointment held by a government actor, serving as the anchor node for the accountability map.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleTitle: str(),
    appointmentDate: ts(),
    termEndDate: ts(),
    isCurrent: bool(),
    sourceRegistryId: str(),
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

export const objCommitteeMembership = defineObject({
  apiName: "CommitteeMembership",
  displayName: "Committee Membership",
  pluralDisplayName: "Committee Memberships",
  description: "A record of a public role's membership in a specific government committee or commission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    committeeName: str(),
    membershipRole: str(),
    joinedDate: ts(),
    leftDate: ts(),
    isChairperson: bool(),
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

export const objMoneyFlowObservation = defineObject({
  apiName: "MoneyFlowObservation",
  displayName: "Money Flow Observation",
  pluralDisplayName: "Money Flow Observations",
  description: "A sourced observation of a monetary transaction or financial disclosure connected to a public role.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowAmount: dbl(),
    flowDirection: str(),
    observationDate: ts(),
    sourceRegistryId: str(),
    isVerified: bool(),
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

export const objRelationEdge = defineObject({
  apiName: "RelationEdge",
  displayName: "Relation Edge",
  pluralDisplayName: "Relation Edges",
  description: "A directed edge in the relation graph connecting two public-role nodes, sourced from disclosed documents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeType: str(),
    confidenceLevel: dbl(),
    weaveTimestamp: ts(),
    sourceRegistryId: str(),
    isArchived: bool(),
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

export const objSourceRegistryEntry = defineObject({
  apiName: "SourceRegistryEntry",
  displayName: "Source Registry Entry",
  pluralDisplayName: "Source Registry Entrys",
  description: "A registered and verified source document or disclosure used as provenance for keizu records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    sourceType: str(),
    registrationDate: ts(),
    isVerified: bool(),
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

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A publicly posted statement or social media post ingested as a potential signal for relation weaving.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    postTimestamp: ts(),
    platform: str(),
    isArchived: bool(),
    sourceRegistryId: str(),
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

export const linkPublicRoleHasCommitteeMembership = defineLink({
  apiName: "publicRoleHasCommitteeMembership",
  one: {
    object: objPublicRole,
    metadata: {
      apiName: "committeeMemberships",
      displayName: "committeeMemberships",
      pluralDisplayName: "committeeMemberships",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitteeMembership,
    metadata: {
      apiName: "publicRole",
      displayName: "publicRole",
      pluralDisplayName: "publicRole",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicRoleHasMoneyFlow = defineLink({
  apiName: "publicRoleHasMoneyFlow",
  one: {
    object: objPublicRole,
    metadata: {
      apiName: "moneyFlowObservations",
      displayName: "moneyFlowObservations",
      pluralDisplayName: "moneyFlowObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMoneyFlowObservation,
    metadata: {
      apiName: "publicRole",
      displayName: "publicRole",
      pluralDisplayName: "publicRole",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRelationEdgeConnectsPublicRole = defineLink({
  apiName: "relationEdgeConnectsPublicRole",
  one: {
    object: objRelationEdge,
    metadata: {
      apiName: "connectedPublicRoles",
      displayName: "connectedPublicRoles",
      pluralDisplayName: "connectedPublicRoles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicRole,
    metadata: {
      apiName: "relationEdge",
      displayName: "relationEdge",
      pluralDisplayName: "relationEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceRegistryEntryProvenances = defineLink({
  apiName: "sourceRegistryEntryProvenances",
  one: {
    object: objSourceRegistryEntry,
    metadata: {
      apiName: "provenancedObservations",
      displayName: "provenancedObservations",
      pluralDisplayName: "provenancedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMoneyFlowObservation,
    metadata: {
      apiName: "sourceRegistryEntry",
      displayName: "sourceRegistryEntry",
      pluralDisplayName: "sourceRegistryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceRegistryEntryProvenancesSocialPost = defineLink({
  apiName: "sourceRegistryEntryProvenancesSocialPost",
  one: {
    object: objSourceRegistryEntry,
    metadata: {
      apiName: "provenancedSocialPosts",
      displayName: "provenancedSocialPosts",
      pluralDisplayName: "provenancedSocialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "sourceRegistryEntry",
      displayName: "sourceRegistryEntry",
      pluralDisplayName: "sourceRegistryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "keizuPowerRelationsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "keizuPowerRelationsGovernedRecords",
      displayName: "keizuPowerRelationsGovernedRecords",
      pluralDisplayName: "keizuPowerRelationsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicRole,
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
  apiName: "keizuPowerRelationsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "keizuPowerRelationsDomainItems",
      displayName: "keizuPowerRelationsDomainItems",
      pluralDisplayName: "keizuPowerRelationsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicRole,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPublicRole = defineCreateObjectAction({
  objectType: objPublicRole,
  apiName: "register-public-role",
  displayName: "Register Public Role",
  description: "Registers a new public role node into the accountability map with mandatory source provenance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roleTitle: reqStr(),
    appointmentDate: reqTs(),
    termEndDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMoneyFlow = defineCreateObjectAction({
  objectType: objMoneyFlowObservation,
  apiName: "record-money-flow",
  displayName: "Record Money Flow",
  description: "Records a sourced monetary observation linked to a public role and its source registry entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowAmount: reqDbl(),
    flowDirection: reqStr(),
    observationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionWeaveRelationEdge = defineCreateObjectAction({
  objectType: objRelationEdge,
  apiName: "weave-relation-edge",
  displayName: "Weave Relation Edge",
  description: "Creates a directed edge between two public-role nodes based on corroborated source evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    edgeType: reqStr(),
    confidenceLevel: reqDbl(),
    weaveTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySourceRegistry = defineCreateObjectAction({
  objectType: objSourceRegistryEntry,
  apiName: "verify-source-registry",
  displayName: "Verify Source Registry",
  description: "Marks a source registry entry as verified after passing integrity and provenance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    sourceType: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "archive-social-post",
  displayName: "Archive Social Post",
  description: "Archives a social post record that has been fully ingested and no longer requires active processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    postTimestamp: reqTs(),
    platform: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
