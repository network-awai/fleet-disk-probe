import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DiskReport } from './DiskReport.js';
import type { LaunchAgentDefinition } from './LaunchAgentDefinition.js';
import type { CollectorEndpoint } from './CollectorEndpoint.js';
import type { PolicyViolation } from './PolicyViolation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProbeMachine {
  export type PropertyKeys =
    | 'agentActive'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hostname'
    | 'lanAddress'
    | 'lastReportedAt'
    | 'orcaEnvironmentId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly collectorEndpoints: CollectorEndpoint.ObjectSet;
    readonly diskReports: DiskReport.ObjectSet;
    readonly launchAgents: LaunchAgentDefinition.ObjectSet;
    readonly policyViolations: $SingleLinkAccessor<PolicyViolation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgentActive'
     */
    readonly agentActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Hostname'
     */
    readonly hostname: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LanAddress'
     */
    readonly lanAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReportedAt'
     */
    readonly lastReportedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrcaEnvironmentId'
     */
    readonly orcaEnvironmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProbeMachine, ProbeMachine.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProbeMachine.Props = keyof ProbeMachine.Props,
  > = $Osdk.Instance<ProbeMachine, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProbeMachine.Props = keyof ProbeMachine.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProbeMachine extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProbeMachine';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProbeMachine.ObjectSet;
    props: ProbeMachine.Props;
    linksType: ProbeMachine.Links;
    strictProps: ProbeMachine.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProbeMachine';
    description: 'A macOS host running the fleet-disk-probe LaunchAgent that reports disk usage.';
    displayName: 'Probe Machine';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      collectorEndpoints: $ObjectMetadata.Link<CollectorEndpoint, true>;
      diskReports: $ObjectMetadata.Link<DiskReport, true>;
      launchAgents: $ObjectMetadata.Link<LaunchAgentDefinition, true>;
      policyViolations: $ObjectMetadata.Link<PolicyViolation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgentActive'
       */
      agentActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Hostname'
       */
      hostname: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LanAddress'
       */
      lanAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReportedAt'
       */
      lastReportedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrcaEnvironmentId'
       */
      orcaEnvironmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProbeMachine';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProbeMachine = {
  type: 'object',
  apiName: 'ProbeMachine',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProbeMachine',
  },
} satisfies ProbeMachine & { internalDoNotUseMetadata: { rid: string } } as ProbeMachine;
