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
    installedAt: {
      displayName: 'InstalledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plistLabel: {
      displayName: 'PlistLabel';
      multiplicity: false;
      nullable: false;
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
   * Uninstall the LaunchAgent from a machine via uninstall.sh and mark the agent definition as inactive.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plistLabel: ActionParam.PrimitiveType<'string'>;

    readonly runAtLoad: ActionParam.PrimitiveType<'boolean'>;

    readonly scriptPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly startIntervalSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Uninstall the LaunchAgent from a machine via uninstall.sh and mark the agent definition as inactive.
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
 * Uninstall the LaunchAgent from a machine via uninstall.sh and mark the agent definition as inactive.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [installedAt]
 * @param {ActionParam.PrimitiveType<"string">} plistLabel
 * @param {ActionParam.PrimitiveType<"boolean">} runAtLoad
 * @param {ActionParam.PrimitiveType<"string">} [scriptPath]
 * @param {ActionParam.PrimitiveType<"integer">} startIntervalSeconds
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateLaunchAgent extends ActionDefinition<deactivateLaunchAgent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateLaunchAgent';
    description: 'Uninstall the LaunchAgent from a machine via uninstall.sh and mark the agent definition as inactive.';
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
