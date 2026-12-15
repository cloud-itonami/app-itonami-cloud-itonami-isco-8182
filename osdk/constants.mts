export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8182" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-818-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.boilerplantschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8182" as const;
export const ONTOLOGY_DISPLAY_NAME = "Boiler-Plant Scheduling & Logistics Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 8182 (Steam Engine and Boiler Operators) covering pressure-log recording, crew/shift scheduling, safety-concern flagging, and spare-parts supply-order coordination" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/boiler-plant-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PressureLogEntry": "entryId",
  "CrewShiftAssignment": "assignmentId",
  "SafetyConcernFlag": "flagId",
  "SparePartsOrder": "orderId",
  "MaintenanceRecord": "recordId",
  "GovernorPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "record-pressure-reading": {
    "objectType": "PressureLogEntry",
    "primaryKey": "entryId"
  },
  "assign-crew-to-shift": {
    "objectType": "CrewShiftAssignment",
    "primaryKey": "assignmentId"
  },
  "raise-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "place-spare-parts-order": {
    "objectType": "SparePartsOrder",
    "primaryKey": "orderId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "complete-maintenance-record": {
    "objectType": "MaintenanceRecord",
    "primaryKey": "recordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
