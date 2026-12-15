import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProbeMachine {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentActive: {
      displayName: 'AgentActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    hostname: {
      displayName: 'Hostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lanAddress: {
      displayName: 'LanAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastReportedAt: {
      displayName: 'LastReportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orcaEnvironmentId: {
      displayName: 'OrcaEnvironmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Register a new macOS machine into the fleet disk probe ontology after install.sh completes.
   */
  export interface Params {
    readonly agentActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostname: ActionParam.PrimitiveType<'string'>;

    readonly lanAddress: ActionParam.PrimitiveType<'string'>;

    readonly lastReportedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orcaEnvironmentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new macOS machine into the fleet disk probe ontology after install.sh completes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProbeMachine.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProbeMachine.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new macOS machine into the fleet disk probe ontology after install.sh completes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [agentActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostname
 * @param {ActionParam.PrimitiveType<"string">} lanAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReportedAt]
 * @param {ActionParam.PrimitiveType<"string">} orcaEnvironmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProbeMachine extends ActionDefinition<registerProbeMachine.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProbeMachine';
    description: 'Register a new macOS machine into the fleet disk probe ontology after install.sh completes.';
    displayName: 'Register Probe Machine';
    modifiedEntities: {
      ProbeMachine: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProbeMachine.ParamsDefinition;
    rid: 'ri.action.register-probe-machine';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-probe-machine';

    signatures: registerProbeMachine.Signatures;
  };
  apiName: 'registerProbeMachine';
  type: 'action';
  unsanitizedApiName: 'register-probe-machine';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProbeMachine: registerProbeMachine = {
  apiName: 'registerProbeMachine',
  type: 'action',
  unsanitizedApiName: 'register-probe-machine',
  osdkMetadata: $osdkMetadata,
};
