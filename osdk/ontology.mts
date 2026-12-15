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
  description: "Common governed interface for cloud-itonami/app-itonami-keizu under ADR-2608130100 and ADR-0093.",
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

export const objPublicRole = defineObject({
  apiName: "PublicRole",
  displayName: "Public Role",
  pluralDisplayName: "Public Roles",
  description: "A disclosed public office or appointment held by a government actor, serving as the anchor node for relation weaving.",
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommitteeMembership = defineObject({
  apiName: "CommitteeMembership",
  displayName: "Committee Membership",
  pluralDisplayName: "Committee Memberships",
  description: "A sourced record linking a public role to a specific committee or commission, capturing composition facts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    committeeName: str(),
    membershipType: str(),
    joinedDate: ts(),
    leftDate: ts(),
    sourceDocumentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMoneyFlowObservation = defineObject({
  apiName: "MoneyFlowObservation",
  displayName: "Money Flow Observation",
  pluralDisplayName: "Money Flow Observations",
  description: "A disclosed financial transaction or funding observation connected to government actors, recorded as fact without inference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowAmount: dbl(),
    flowCurrency: str(),
    flowDate: ts(),
    flowDirection: str(),
    sourceRegistryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRelationEdge = defineObject({
  apiName: "RelationEdge",
  displayName: "Relation Edge",
  pluralDisplayName: "Relation Edges",
  description: "A sourced edge in the relation graph connecting two government actors or entities, typed by disclosed relationship category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeType: str(),
    confidenceLevel: str(),
    firstObservedDate: ts(),
    sourceDocumentId: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A captured social media or public statement post used as a signal source for relation weaving, stored as raw disclosed content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    postTimestamp: ts(),
    platformName: str(),
    postUrl: str(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceRegistryEntry = defineObject({
  apiName: "SourceRegistryEntry",
  displayName: "Source Registry Entry",
  pluralDisplayName: "Source Registry Entrys",
  description: "A catalog entry in the provenance registry tracking the origin, credibility, and disclosure status of each data source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    sourceUrl: str(),
    credibilityTier: str(),
    lastVerifiedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRoleHoldsCommitteeMembership = defineLink({
  apiName: "roleHoldsCommitteeMembership",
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
      apiName: "holdingRole",
      displayName: "holdingRole",
      pluralDisplayName: "holdingRole",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMoneyFlowInvolvesRole = defineLink({
  apiName: "moneyFlowInvolvesRole",
  one: {
    object: objMoneyFlowObservation,
    metadata: {
      apiName: "involvedRoles",
      displayName: "involvedRoles",
      pluralDisplayName: "involvedRoles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicRole,
    metadata: {
      apiName: "moneyFlows",
      displayName: "moneyFlows",
      pluralDisplayName: "moneyFlows",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRelationEdgeConnectsRoles = defineLink({
  apiName: "relationEdgeConnectsRoles",
  one: {
    object: objRelationEdge,
    metadata: {
      apiName: "connectedRoles",
      displayName: "connectedRoles",
      pluralDisplayName: "connectedRoles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicRole,
    metadata: {
      apiName: "relationEdges",
      displayName: "relationEdges",
      pluralDisplayName: "relationEdges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostMentionsRole = defineLink({
  apiName: "socialPostMentionsRole",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "mentionedRoles",
      displayName: "mentionedRoles",
      pluralDisplayName: "mentionedRoles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicRole,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceRegistryDocumentsObservation = defineLink({
  apiName: "sourceRegistryDocumentsObservation",
  one: {
    object: objSourceRegistryEntry,
    metadata: {
      apiName: "documentedObservations",
      displayName: "documentedObservations",
      pluralDisplayName: "documentedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMoneyFlowObservation,
    metadata: {
      apiName: "sourceRegistry",
      displayName: "sourceRegistry",
      pluralDisplayName: "sourceRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPublicRole = defineCreateObjectAction({
  objectType: objPublicRole,
  apiName: "register-public-role",
  displayName: "Register Public Role",
  description: "Create a new public role record from a disclosed source, linking it to the source registry entry.",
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

export const actionWeaveRelationEdge = defineCreateObjectAction({
  objectType: objRelationEdge,
  apiName: "weave-relation-edge",
  displayName: "Weave Relation Edge",
  description: "Create or update a relation edge connecting two public roles based on sourced evidence, recording confidence level and verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    edgeType: reqStr(),
    confidenceLevel: reqStr(),
    firstObservedDate: reqTs(),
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
  description: "Log a disclosed financial flow observation and associate it with the relevant public roles and source registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowAmount: reqDbl(),
    flowCurrency: reqStr(),
    flowDate: reqTs(),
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
  description: "Mark a social post as archived for preservation and link it to the public roles it mentions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    postTimestamp: reqTs(),
    platformName: reqStr(),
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
  description: "Update the last verified date and credibility tier for a source registry entry after independent cross-referencing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    credibilityTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
