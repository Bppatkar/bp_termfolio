'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  Database,
  GitBranch,
  Play,
  RefreshCw,
  Server,
  ShieldCheck,
  Workflow,
  Zap,
} from 'lucide-react';
import type { SimulatorKey } from '@/lib/projects';

/* -------------------------------------------------------------------------- */
/* 1. SocialSphere: AWS EC2 Request Lifecycle (Cache Hit vs Cache Miss)       */
/* -------------------------------------------------------------------------- */
function SocialSphereSimulator() {
  const [mode, setMode] = useState<'hit' | 'miss'>('hit');
  const [selectedNode, setSelectedNode] = useState<'nginx' | 'node' | 'redis' | 'mongo'>('node');

  const notes = {
    nginx: 'TLS termination, Gzip compression & IP rate-limiting on AWS EC2 (Port 443 → 5000).',
    node: 'PM2 cluster running 25+ Express REST APIs, JWT RBAC middleware & Socket.IO real-time hub.',
    redis: 'Hot feed & session read-through cache serving repeated reads in ~11ms.',
    mongo: 'Indexed primary MongoDB persistence queried on cache misses (~68ms) & updated on writes.',
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-(--text-secondary)">
          AWS EC2 Request Lifecycle
        </span>
        <div className="inline-flex rounded-lg border border-(--border) bg-(--bg) p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => {
              setMode('hit');
              setSelectedNode('redis');
            }}
            style={
              mode === 'hit'
                ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
                : undefined
            }
            className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
              mode === 'hit' ? 'font-medium' : 'text-(--text-secondary) hover:text-(--text-primary)'
            }`}
          >
            Cache Hit • 11ms
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('miss');
              setSelectedNode('mongo');
            }}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
              mode === 'miss'
                ? 'bg-blue-500/15 font-medium text-(--accent-blue)'
                : 'text-(--text-secondary) hover:text-(--text-primary)'
            }`}
          >
            Cache Miss • 68ms
          </button>
        </div>
      </div>

      {/* Vertical Beam Pipeline */}
      <div className="space-y-0">
        {/* Node 1: Nginx */}
        <button
          type="button"
          onClick={() => setSelectedNode('nginx')}
          style={selectedNode === 'nginx' ? { borderColor: 'var(--accent)' } : undefined}
          className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
            selectedNode === 'nginx'
              ? 'bg-(--bg)'
              : 'border-(--border) bg-(--bg)/70 hover:border-(--text-secondary)/50'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-(--accent)" />
            <div>
              <div className="text-xs font-medium text-(--text-primary)">Nginx Reverse Proxy</div>
              <div className="font-mono text-[10px] text-(--text-secondary)">
                TLS • Rate Limit • Docker Edge
              </div>
            </div>
          </div>
          <span className="rounded border border-(--border) px-2 py-0.5 font-mono text-[10px] text-(--text-secondary)">
            443 → 5000
          </span>
        </button>

        {/* Vertical Beam Connector */}
        <div className="flex justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <line x1="12" y1="0" x2="12" y2="24" stroke="var(--border)" strokeWidth="1.5" />
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="24"
              stroke="var(--accent)"
              strokeWidth="2.2"
              className="animate-beam-fast"
            />
          </svg>
        </div>

        {/* Node 2: Node / Express / Socket.IO */}
        <button
          type="button"
          onClick={() => setSelectedNode('node')}
          style={selectedNode === 'node' ? { borderColor: 'var(--accent)' } : undefined}
          className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
            selectedNode === 'node'
              ? 'bg-(--bg)'
              : 'border-(--border) bg-(--bg)/70 hover:border-(--text-secondary)/50'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Server className="h-4 w-4 shrink-0 text-(--accent)" />
            <div>
              <div className="text-xs font-medium text-(--text-primary)">
                Node.js / Express + Socket.IO
              </div>
              <div className="font-mono text-[10px] text-(--text-secondary)">
                PM2 Cluster • 25+ APIs • JWT RBAC
              </div>
            </div>
          </div>
          <span
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
            }}
            className="rounded border px-2 py-0.5 font-mono text-[10px] font-medium text-(--accent)"
          >
            ACTIVE
          </span>
        </button>

        {/* Split Branch SVG Beam */}
        <svg viewBox="0 0 400 34" fill="none" className="h-8 w-full">
          <path
            d="M 200 0 L 200 14 Q 200 20 194 20 L 106 20 Q 100 20 100 26 L 100 34"
            stroke="var(--border)"
            strokeWidth="1.5"
          />
          <path
            d="M 200 0 L 200 14 Q 200 20 206 20 L 294 20 Q 300 20 300 26 L 300 34"
            stroke="var(--border)"
            strokeWidth="1.5"
          />

          {mode === 'hit' ? (
            <path
              d="M 200 0 L 200 14 Q 200 20 194 20 L 106 20 Q 100 20 100 26 L 100 34"
              stroke="var(--accent)"
              strokeWidth="2.4"
              className="animate-beam-fast"
            />
          ) : (
            <path
              d="M 200 0 L 200 14 Q 200 20 206 20 L 294 20 Q 300 20 300 26 L 300 34"
              stroke="var(--accent-blue)"
              strokeWidth="2.4"
              className="animate-beam-fast"
            />
          )}
        </svg>

        {/* Bottom 2 Data Nodes */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSelectedNode('redis')}
            style={
              mode === 'hit'
                ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }
                : undefined
            }
            className={`cursor-pointer rounded-xl border p-3 text-left transition ${
              mode === 'hit'
                ? ''
                : 'border-(--border) bg-(--bg)/70 opacity-75 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="flex items-center gap-1.5 text-xs font-medium text-(--text-primary)">
                <Zap className="h-3.5 w-3.5 text-(--accent)" />
                Redis Cache
              </span>
              <span className="font-mono text-[10px] font-medium text-(--accent)">
                {mode === 'hit' ? 'HIT' : 'MISS'}
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] text-(--text-secondary)">
              Hot feed & sessions
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedNode('mongo')}
            className={`cursor-pointer rounded-xl border p-3 text-left transition ${
              mode === 'miss'
                ? 'border-blue-500/60 bg-blue-500/10'
                : 'border-(--border) bg-(--bg)/70 opacity-75 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="flex items-center gap-1.5 text-xs font-medium text-(--text-primary)">
                <Database className="h-3.5 w-3.5 text-(--accent-blue)" />
                MongoDB
              </span>
              <span className="font-mono text-[10px] font-medium text-(--accent-blue)">
                {mode === 'miss' ? 'QUERY' : 'IDLE'}
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] text-(--text-secondary)">
              Primary persistence
            </p>
          </button>
        </div>
      </div>

      {/* Fixed min-height LLD Note */}
      <div className="min-h-[54px] rounded-lg border border-(--border) bg-(--bg) px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-(--text-secondary)">
        <span className="font-medium text-(--accent)">LLD Note: </span>
        {notes[selectedNode]}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Eventually Consistent Form: 5-State FSM + 503 Exponential Backoff       */
/* -------------------------------------------------------------------------- */
type FsmState = 'IDLE' | 'PENDING' | 'RETRY_1' | 'RETRY_2' | 'COMMITTED';

const FSM_STATES: FsmState[] = ['IDLE', 'PENDING', 'RETRY_1', 'RETRY_2', 'COMMITTED'];

function EventuallyConsistentSimulator() {
  const [fsm, setFsm] = useState<FsmState>('IDLE');
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    'Ready: Click "Simulate 503 Storm" to watch exponential backoff + UUID idempotency.',
  ]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleSimulate = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setRunning(true);
    setFsm('PENDING');
    setLogs(['[t=0.0s] POST /submit (idempotency_key=uuid_7f9a) → Sending...']);

    timersRef.current.push(
      setTimeout(() => {
        setFsm('RETRY_1');
        setLogs((prev) => [
          ...prev,
          '[t=0.7s] HTTP 503 Service Unavailable → Backing off 1000ms (Attempt 1/3)',
        ]);
      }, 700)
    );

    timersRef.current.push(
      setTimeout(() => {
        setFsm('RETRY_2');
        setLogs((prev) => [
          ...prev,
          '[t=1.8s] HTTP 503 Transient Fault → Backing off 2000ms (Same UUID guard)',
        ]);
      }, 1800)
    );

    timersRef.current.push(
      setTimeout(() => {
        setFsm('COMMITTED');
        setLogs((prev) => [
          ...prev,
          '[t=3.1s] HTTP 200 OK → Deduplicated & committed (0 duplicate records).',
        ]);
        setRunning(false);
      }, 3100)
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-(--text-secondary)">
          5-State FSM + 503 Backoff
        </span>
        <button
          type="button"
          disabled={running}
          onClick={handleSimulate}
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[11px] font-medium text-(--accent) transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${running ? 'animate-spin' : ''}`} />
          {running ? 'Retrying...' : 'Simulate 503 Storm'}
        </button>
      </div>

      <div className="rounded-xl border border-(--border) bg-(--bg) p-4">
        <div className="grid grid-cols-5 gap-1.5">
          {FSM_STATES.map((st, idx) => {
            const currentIdx = FSM_STATES.indexOf(fsm);
            const isActive = st === fsm;
            const isPassed = idx < currentIdx;
            const isFault = (st === 'RETRY_1' || st === 'RETRY_2') && isActive;

            return (
              <div
                key={st}
                style={
                  isActive && !isFault
                    ? {
                        borderColor: 'var(--accent)',
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }
                    : isPassed
                    ? {
                        borderColor: 'var(--accent-border)',
                        color: 'var(--accent)',
                      }
                    : undefined
                }
                className={`truncate rounded-lg border px-1 py-2 text-center font-mono text-[9px] font-medium transition-all sm:text-[10px] ${
                  isFault
                    ? 'border-amber-500/60 bg-amber-500/15 text-amber-500'
                    : isActive || isPassed
                    ? ''
                    : 'border-(--border) bg-(--surface) text-(--text-secondary)'
                }`}
              >
                {st}
              </div>
            );
          })}
        </div>

        {/* Animated Backoff Beam */}
        <svg viewBox="0 0 400 26" fill="none" className="mt-3 h-6 w-full">
          <line x1="16" y1="13" x2="384" y2="13" stroke="var(--border)" strokeWidth="1.5" />
          <line
            x1="16"
            y1="13"
            x2="384"
            y2="13"
            stroke={fsm === 'RETRY_1' || fsm === 'RETRY_2' ? '#f59e0b' : 'var(--accent)'}
            strokeWidth="2.4"
            className={running ? 'animate-beam-fast' : 'animate-beam'}
          />
        </svg>

        {/* 3-Layer Duplicate Guard */}
        <div className="mt-2 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
          <div className="rounded border border-(--border) bg-(--surface) px-2 py-1.5 text-(--text-secondary)">
            L1: Client Lock
          </div>
          <div className="rounded border border-(--border) bg-(--surface) px-2 py-1.5 text-(--text-secondary)">
            L2: UUID Key
          </div>
          <div className="rounded border border-(--border) bg-(--surface) px-2 py-1.5 text-(--text-secondary)">
            L3: DB Guard
          </div>
        </div>
      </div>

      {/* Fixed min-height Event Stream Log */}
      <div className="min-h-[112px] space-y-1.5 rounded-lg border border-(--border) bg-(--bg) p-3 font-mono text-[11px]">
        {logs.map((entry, idx) => (
          <div key={idx} className="flex items-start gap-2">
            {entry.includes('503') ? (
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
            ) : entry.includes('200 OK') ? (
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(--accent)" />
            ) : (
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
            )}
            <span className="text-(--text-secondary)">{entry}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. FutureBlink AI: Visual AI Workflow DAG Pulse Simulator                  */
/* -------------------------------------------------------------------------- */
const DAG_NODES = [
  { id: 0, title: 'Prompt Trigger', meta: 'User JSON / Flow Input' },
  { id: 1, title: 'Logic Router Node', meta: 'Condition & Memory Hydration' },
  { id: 2, title: 'OpenRouter LLM', meta: 'Dynamic Model Dispatch' },
  { id: 3, title: 'MongoDB Context', meta: 'Persist Thread + Stream UI' },
];

function FutureBlinkDAGSimulator() {
  const [step, setStep] = useState<number>(3);
  const [pulsing, setPulsing] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleRunPulse = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setPulsing(true);
    setStep(0);

    timersRef.current.push(setTimeout(() => setStep(1), 550));
    timersRef.current.push(setTimeout(() => setStep(2), 1150));
    timersRef.current.push(
      setTimeout(() => {
        setStep(3);
        setPulsing(false);
      }, 1800)
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-(--text-secondary)">
          Visual AI Workflow DAG
        </span>
        <button
          type="button"
          disabled={pulsing}
          onClick={handleRunPulse}
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[11px] font-medium text-(--accent) transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Play className="h-3 w-3" />
          {pulsing ? 'Executing DAG...' : 'Run Flow Pulse'}
        </button>
      </div>

      <div className="rounded-xl border border-(--border) bg-(--bg) p-4">
        <div className="space-y-0">
          {DAG_NODES.map((node, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <div key={node.id}>
                <button
                  type="button"
                  onClick={() => setStep(index)}
                  style={
                    active
                      ? {
                          borderColor: 'var(--accent)',
                          backgroundColor: 'var(--accent-soft)',
                        }
                      : done
                      ? { borderColor: 'var(--accent-border)' }
                      : undefined
                  }
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition ${
                    active ? '' : 'border-(--border) bg-(--surface)'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {index === 2 ? (
                      <Brain className="h-4 w-4 shrink-0 text-(--accent)" />
                    ) : index === 1 ? (
                      <GitBranch className="h-4 w-4 shrink-0 text-(--accent-blue)" />
                    ) : (
                      <Workflow className="h-4 w-4 shrink-0 text-(--accent)" />
                    )}
                    <div>
                      <div className="text-xs font-medium text-(--text-primary)">{node.title}</div>
                      <div className="font-mono text-[10px] text-(--text-secondary)">
                        {node.meta}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-medium text-(--accent)">
                    {active ? 'RUNNING' : done ? 'DONE' : 'QUEUED'}
                  </span>
                </button>

                {index < DAG_NODES.length - 1 && (
                  <div className="flex justify-center">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <line x1="10" y1="0" x2="10" y2="20" stroke="var(--border)" strokeWidth="1.5" />
                      {index < step && (
                        <line
                          x1="10"
                          y1="0"
                          x2="10"
                          y2="20"
                          stroke="var(--accent)"
                          strokeWidth="2.2"
                          className="animate-beam-fast"
                        />
                      )}
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Constitution of DSA Patterns: 4-Step Constraint Recognition Engine      */
/* -------------------------------------------------------------------------- */
interface ConstraintScenario {
  id: string;
  label: string;
  constraint: string;
  ioShape: string;
  keywords: string;
  pattern: string;
  complexity: string;
}

const DSA_SCENARIOS: ConstraintScenario[] = [
  {
    id: 'n1e5',
    label: 'N ≤ 10⁵ (Subarray)',
    constraint: 'N ≤ 10⁵ → Target O(N) or O(N log N)',
    ioShape: 'Contiguous Array / String → Max or Min Window',
    keywords: '"longest", "at most K", "contiguous subarray"',
    pattern: 'Sliding Window + HashMap / Two Pointers',
    complexity: 'O(N) Time • O(K) Space',
  },
  {
    id: 'n20',
    label: 'N ≤ 20 (Choices)',
    constraint: 'N ≤ 20 → Exponential 2ⁿ / N! is safe',
    ioShape: 'All Valid Subsets / Permutations / Partitions',
    keywords: '"generate all", "partition", "decision tree"',
    pattern: 'Backtracking / Bitmask DP',
    complexity: 'O(2ⁿ) Time • O(N) Stack',
  },
  {
    id: 'monotonic',
    label: 'Sorted / Answer Range',
    constraint: 'N ≤ 10⁹ or Monotonic Feasibility Predicate',
    ioShape: 'Min Capacity / Max Distance / K-th Element',
    keywords: '"minimize the maximum", "sorted", "feasible"',
    pattern: 'Binary Search on Answer',
    complexity: 'O(N log(Range)) Time',
  },
  {
    id: 'graph',
    label: 'Shortest Unweighted',
    constraint: 'V, E ≤ 10⁵ → Linear Graph Traversal',
    ioShape: 'Grid / Adjacency List → Minimum Steps',
    keywords: '"minimum moves", "nearest", "level by level"',
    pattern: 'Multi-Source BFS (Queue)',
    complexity: 'O(V + E) Time',
  },
];

function DSAConstraintSimulator() {
  const [selectedId, setSelectedId] = useState<string>('n1e5');
  const scenario = DSA_SCENARIOS.find((s) => s.id === selectedId) ?? DSA_SCENARIOS[0];

  const steps = [
    { step: '01', title: 'Decode Constraints', value: scenario.constraint },
    { step: '02', title: 'Input / Output Shape', value: scenario.ioShape },
    { step: '03', title: 'Keyword Triggers', value: scenario.keywords },
    { step: '04', title: 'Mapped Pattern', value: `${scenario.pattern} (${scenario.complexity})` },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-(--text-secondary)">
          4-Step Constraint Engine
        </span>
        <span className="font-mono text-[11px] text-(--accent)">Pick problem constraint</span>
      </div>

      {/* Scenario Pills */}
      <div className="flex flex-wrap gap-1.5">
        {DSA_SCENARIOS.map((s) => {
          const isSelected = selectedId === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              style={
                isSelected
                  ? {
                      borderColor: 'var(--accent)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }
                  : undefined
              }
              className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                isSelected
                  ? 'font-medium'
                  : 'border-(--border) bg-(--bg) text-(--text-secondary) hover:text-(--text-primary)'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {/* Vertical Tracing Rail across 4 Steps */}
      <div className="rounded-xl border border-(--border) bg-(--bg) p-4">
        <div className="space-y-2.5">
          {steps.map((item, idx) => {
            const isFinal = idx === steps.length - 1;
            return (
              <div key={item.step} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <span
                    style={
                      isFinal
                        ? {
                            borderColor: 'var(--accent)',
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }
                        : undefined
                    }
                    className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] font-medium ${
                      isFinal ? '' : 'border-(--border) bg-(--surface) text-(--text-secondary)'
                    }`}
                  >
                    {item.step}
                  </span>
                  {!isFinal && (
                    <svg width="8" height="20" viewBox="0 0 8 20" fill="none">
                      <line x1="4" y1="0" x2="4" y2="20" stroke="var(--border)" strokeWidth="1.5" />
                      <line
                        x1="4"
                        y1="0"
                        x2="4"
                        y2="20"
                        stroke="var(--accent)"
                        strokeWidth="2"
                        className="animate-beam-fast"
                      />
                    </svg>
                  )}
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-(--text-secondary)">
                    {item.title}
                  </div>
                  <div
                    className={`mt-0.5 text-xs ${
                      isFinal ? 'font-medium text-(--accent)' : 'text-(--text-primary)'
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ProjectSimulatorRenderer({
  simulator,
}: {
  simulator: SimulatorKey;
}) {
  switch (simulator) {
    case 'socialsphere':
      return <SocialSphereSimulator />;
    case 'eventually-consistent':
      return <EventuallyConsistentSimulator />;
    case 'futureblink':
      return <FutureBlinkDAGSimulator />;
    case 'dsa-constitution':
      return <DSAConstraintSimulator />;
  }
}