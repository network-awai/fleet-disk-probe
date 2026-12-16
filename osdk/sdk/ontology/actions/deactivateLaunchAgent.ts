import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateLaunchAgent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    label: {
      displayName: 'Label';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loadedAt: {
      displayName: 'LoadedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runAtLoad: {
      displayName: 'RunAtLoad';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    scriptPath: {
      displayName: 'ScriptPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startIntervalSeconds: {
      displayName: 'StartIntervalSeconds';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Deactivates the LaunchAgent definition for a probe machine, stopping periodic disk probe execution.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly label: ActionParam.PrimitiveType<'string'>;

    readonly loadedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runAtLoad: ActionParam.PrimitiveType<'boolean'>;

    readonly scriptPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly startIntervalSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivates the LaunchAgent definition for a probe machine, stopping periodic disk probe execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateLaunchAgent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateLaunchAgent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivates the LaunchAgent definition for a probe machine, stopping periodic disk probe execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} label
 * @param {ActionParam.PrimitiveType<"timestamp">} [loadedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} runAtLoad
 * @param {ActionParam.PrimitiveType<"string">} [scriptPath]
 * @param {ActionParam.PrimitiveType<"integer">} startIntervalSeconds
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateLaunchAgent extends ActionDefinition<deactivateLaunchAgent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateLaunchAgent';
    description: 'Deactivates the LaunchAgent definition for a probe machine, stopping periodic disk probe execution.';
    displayName: 'Deactivate Launch Agent';
    modifiedEntities: {
      LaunchAgentDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateLaunchAgent.ParamsDefinition;
    rid: 'ri.action.deactivate-launch-agent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-launch-agent';

    signatures: deactivateLaunchAgent.Signatures;
  };
  apiName: 'deactivateLaunchAgent';
  type: 'action';
  unsanitizedApiName: 'deactivate-launch-agent';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateLaunchAgent: deactivateLaunchAgent = {
  apiName: 'deactivateLaunchAgent',
  type: 'action',
  unsanitizedApiName: 'deactivate-launch-agent',
  osdkMetadata: $osdkMetadata,
};
