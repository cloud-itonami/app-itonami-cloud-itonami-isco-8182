import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objPressureLogEntry = defineObject({
  apiName: "PressureLogEntry",
  displayName: "Pressure Log Entry",
  pluralDisplayName: "Pressure Log Entrys",
  description: "A single timestamped reading of boiler/steam-system pressure captured by the operator or automated probe.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    measuredPressureKpa: dbl(),
    readingTimestamp: ts(),
    isWithinSafeRange: bool(),
    boilerUnitId: str(),
    flagId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewShiftAssignment = defineObject({
  apiName: "CrewShiftAssignment",
  displayName: "Crew Shift Assignment",
  pluralDisplayName: "Crew Shift Assignments",
  description: "A scheduling record linking a crew member to a specific shift window on a boiler plant.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    crewMemberId: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flag raised by an operator or automated probe indicating a potential safety issue requiring governor review.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    severityLevel: int(),
    raisedAt: ts(),
    isResolved: bool(),
    concernDescription: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSparePartsOrder = defineObject({
  apiName: "SparePartsOrder",
  displayName: "Spare Parts Order",
  pluralDisplayName: "Spare Parts Orders",
  description: "A supply-order record for spare parts needed for boiler-plant maintenance.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    partName: str(),
    quantity: int(),
    orderedAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceRecord = defineObject({
  apiName: "MaintenanceRecord",
  displayName: "Maintenance Record",
  pluralDisplayName: "Maintenance Records",
  description: "A record of maintenance activity performed on a boiler unit, including parts used and outcomes.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    boilerUnitId: str(),
    performedAt: ts(),
    isCompleted: bool(),
    workDescription: str(),
    entryId: str(),
    assignmentId: str(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy document governing what the coordination actor is permitted to do and what it must escalate.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    isActive: bool(),
    enactedAt: ts(),
    maxPressureThresholdKpa: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPressureLogBelongsToBoilerUnit = defineLink({
  apiName: "pressureLogBelongsToBoilerUnit",
  one: {
    object: objPressureLogEntry,
    metadata: {
      apiName: "relatedRecords",
      displayName: "relatedRecords",
      pluralDisplayName: "relatedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceRecord,
    metadata: {
      apiName: "logEntries",
      displayName: "logEntries",
      pluralDisplayName: "logEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkCrewShiftAssignedToBoilerUnit = defineLink({
  apiName: "crewShiftAssignedToBoilerUnit",
  one: {
    object: objCrewShiftAssignment,
    metadata: {
      apiName: "relatedRecords",
      displayName: "relatedRecords",
      pluralDisplayName: "relatedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceRecord,
    metadata: {
      apiName: "shiftAssignments",
      displayName: "shiftAssignments",
      pluralDisplayName: "shiftAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assignmentId",
});

export const linkSafetyConcernFlaggedOnBoilerUnit = defineLink({
  apiName: "safetyConcernFlaggedOnBoilerUnit",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "relatedEntries",
      displayName: "relatedEntries",
      pluralDisplayName: "relatedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressureLogEntry,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flagId",
});

export const linkSparePartsOrderLinkedToMaintenance = defineLink({
  apiName: "sparePartsOrderLinkedToMaintenance",
  one: {
    object: objSparePartsOrder,
    metadata: {
      apiName: "relatedRecords",
      displayName: "relatedRecords",
      pluralDisplayName: "relatedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceRecord,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkGovernorPolicyGovernsSafetyFlags = defineLink({
  apiName: "governorPolicyGovernsSafetyFlags",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedFlags",
      displayName: "governedFlags",
      pluralDisplayName: "governedFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const actionRecordPressureReading = defineCreateObjectAction({
  objectType: objPressureLogEntry,
  apiName: "record-pressure-reading",
  displayName: "Record Pressure Reading",
  description: "Creates a new pressure log entry from an operator or probe reading, validating against the governor policy threshold.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    measuredPressureKpa: reqDbl(),
    readingTimestamp: reqTs(),
    isWithinSafeRange: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToShift = defineCreateObjectAction({
  objectType: objCrewShiftAssignment,
  apiName: "assign-crew-to-shift",
  displayName: "Assign Crew to Shift",
  description: "Creates or updates a crew shift assignment, enforcing that no overlapping assignments exist for the same crew member.",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    crewMemberId: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "raise-safety-concern",
  displayName: "Raise Safety Concern",
  description: "Creates a new safety concern flag and triggers governor review if severity exceeds the policy threshold.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severityLevel: reqInt(),
    raisedAt: reqTs(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSparePartsOrder = defineCreateObjectAction({
  objectType: objSparePartsOrder,
  apiName: "place-spare-parts-order",
  displayName: "Place Spare Parts Order",
  description: "Creates a new spare parts supply order linked to an open maintenance record.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    partName: reqStr(),
    quantity: reqInt(),
    orderedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks a safety concern flag as resolved after governor-approved remediation.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severityLevel: reqInt(),
    raisedAt: reqTs(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMaintenanceRecord = defineCreateObjectAction({
  objectType: objMaintenanceRecord,
  apiName: "complete-maintenance-record",
  displayName: "Complete Maintenance Record",
  description: "Marks a maintenance record as completed and closes any linked spare parts orders.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    boilerUnitId: reqStr(),
    performedAt: reqTs(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
