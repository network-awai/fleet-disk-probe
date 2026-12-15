import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestDiskReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    freeBytes: {
      displayName: 'FreeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    probeScriptVersion: {
      displayName: 'ProbeScriptVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportedAt: {
      displayName: 'ReportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalBytes: {
      displayName: 'TotalBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    usedPercent: {
      displayName: 'UsedPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a new disk report received from a probe machine's POST to the collector.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly freeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly probeScriptVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usedPercent: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new disk report received from a probe machine's POST to the collector.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestDiskReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestDiskReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new disk report received from a probe machine's POST to the collector.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} freeBytes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [probeScriptVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportedAt]
 * @param {ActionParam.PrimitiveType<"integer">} totalBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} usedPercent
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestDiskReport extends ActionDefinition<ingestDiskReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestDiskReport';
    description: "Record a new disk report received from a probe machine's POST to the collector.";
    displayName: 'Ingest Disk Report';
    modifiedEntities: {
      DiskReport: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestDiskReport.ParamsDefinition;
    rid: 'ri.action.ingest-disk-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-disk-report';

    signatures: ingestDiskReport.Signatures;
  };
  apiName: 'ingestDiskReport';
  type: 'action';
  unsanitizedApiName: 'ingest-disk-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestDiskReport: ingestDiskReport = {
  apiName: 'ingestDiskReport',
  type: 'action',
  unsanitizedApiName: 'ingest-disk-report',
  osdkMetadata: $osdkMetadata,
};
