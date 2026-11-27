/** Îlot interactif : explorateur du pipeline de vérification (entrée → traitement → preuve). */
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useMemo, useState, type KeyboardEvent } from "react";
import {
  pipelineEdges,
  pipelineNodes,
  scenarios,
  type NodeId,
  type PipelineEdge,
  type ScenarioId,
} from "@/data/pipeline";

type Orientation = "horizontal" | "vertical";

interface Point {
  readonly x: number;
  readonly y: number;
}

const NODE_WIDTH = 132;
const NODE_HEIGHT = 58;

/** Positions (centres) des nœuds pour chaque orientation, dans le repère du viewBox. */
const layouts: Record<Orientation, { viewBox: string; positions: Record<NodeId, Point> }> = {
  horizontal: {
    viewBox: "0 0 1040 300",
    positions: {
      lire: { x: 80, y: 100 },
      decouper: { x: 245, y: 100 },
      retrouver: { x: 410, y: 100 },
      analyser: { x: 575, y: 100 },
      verifier: { x: 740, y: 100 },
      note: { x: 950, y: 100 },
      abstention: { x: 950, y: 230 },
    },
  },
  vertical: {
    viewBox: "0 0 340 760",
    positions: {
      lire: { x: 100, y: 50 },
      decouper: { x: 100, y: 160 },
      retrouver: { x: 100, y: 270 },
      analyser: { x: 100, y: 380 },
      verifier: { x: 100, y: 490 },
      note: { x: 100, y: 700 },
      abstention: { x: 260, y: 700 },
    },
  },
};

function edgeKey(edge: PipelineEdge): string {
  return `${edge.from}->${edge.to}`;
}

/** Tracé orthogonal entre deux nœuds (lignes droites, angles nets). */
function edgePath(from: Point, to: Point, orientation: Orientation): string {
  if (orientation === "horizontal") {
    const startX = from.x + NODE_WIDTH / 2;
    const endX = to.x - NODE_WIDTH / 2;
    if (from.y === to.y) return `M ${startX} ${from.y} H ${endX}`;
    // Branche vers l'abstention : on descend puis on rejoint le nœud par la gauche.
    const startY = from.y + NODE_HEIGHT / 2;
    return `M ${from.x} ${startY} V ${to.y} H ${endX}`;
  }
  const startY = from.y + NODE_HEIGHT / 2;
  const endY = to.y - NODE_HEIGHT / 2;
  if (from.x === to.x) return `M ${from.x} ${startY} V ${endY}`;
  const startX = from.x + NODE_WIDTH / 2;
  return `M ${startX} ${from.y} H ${to.x} V ${endY}`;
}

function useOrientation(): Orientation {
  const [orientation, setOrientation] = useState<Orientation>("horizontal");
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = (): void => setOrientation(query.matches ? "horizontal" : "vertical");
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return orientation;
}

export default function PipelineExplorer() {
  const orientation = useOrientation();
  const reduceMotion = useReducedMotion() ?? false;
  const [scenarioId, setScenarioId] = useState<ScenarioId>("verifie");
  const [selectedId, setSelectedId] = useState<NodeId>("verifier");
  const [hoveredId, setHoveredId] = useState<NodeId | null>(null);
  const panelId = useId();

  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];
  const { viewBox, positions } = layouts[orientation];

  // Arêtes et nœuds parcourus par le scénario actif, dans l'ordre.
  const activeEdges = useMemo(() => {
    const keys = new Map<string, number>();
    if (!scenario) return keys;
    scenario.path.slice(1).forEach((nodeId, index) => {
      const previous = scenario.path[index];
      if (previous) keys.set(`${previous}->${nodeId}`, index);
    });
    return keys;
  }, [scenario]);

  const activeNodes = useMemo(() => new Set<NodeId>(scenario?.path ?? []), [scenario]);
  const focusId = hoveredId ?? selectedId;
  const selected = pipelineNodes.find((node) => node.id === selectedId);

  const handleKey = (event: KeyboardEvent<SVGGElement>, id: NodeId): void => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedId(id);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-8">
      <div className="col-span-12 lg:col-span-8">
        <fieldset className="mb-6 flex flex-wrap items-center gap-2">
          <legend className="label-mono mb-2 w-full">Scénario d'entrée</legend>
          {scenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === scenarioId}
              onClick={() => setScenarioId(item.id)}
              className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                item.id === scenarioId
                  ? "border-accent bg-accent text-on-accent"
                  : "border-rule text-ink hover:border-accent hover:text-accent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </fieldset>

        <svg
          viewBox={viewBox}
          role="group"
          aria-label="Pipeline de vérification : sélectionnez une étape pour afficher sa fiche"
          className="w-full border border-rule bg-stone"
        >
          <defs>
            <pattern id="pipeline-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" className="stroke-rule" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pipeline-grid)" />

          {pipelineEdges.map((edge) => {
            const from = positions[edge.from];
            const to = positions[edge.to];
            const d = edgePath(from, to, orientation);
            const order = activeEdges.get(edgeKey(edge));
            const isActive = order !== undefined;
            return (
              <g key={`${edgeKey(edge)}-${orientation}`}>
                <path d={d} fill="none" className="stroke-rule-strong opacity-30" strokeWidth="1" />
                {isActive && (
                  <motion.path
                    key={`${scenarioId}-${edgeKey(edge)}-${orientation}`}
                    d={d}
                    fill="none"
                    className="stroke-accent"
                    strokeWidth="2"
                    initial={reduceMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35, delay: order * 0.28, ease: "easeInOut" }}
                  />
                )}
              </g>
            );
          })}

          {pipelineNodes.map((node) => {
            const { x, y } = positions[node.id];
            const isActive = activeNodes.has(node.id);
            const isFocused = focusId === node.id;
            const isSelected = selectedId === node.id;
            const terminalActive = isActive && node.kind !== "step";
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-controls={panelId}
                aria-label={`${node.label} : afficher la fiche de l'étape`}
                transform={`translate(${x - NODE_WIDTH / 2} ${y - NODE_HEIGHT / 2})`}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(event) => handleKey(event, node.id)}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                className="cursor-pointer outline-none"
              >
                <rect
                  width={NODE_WIDTH}
                  height={NODE_HEIGHT}
                  className={`${terminalActive ? "fill-accent" : "fill-paper"} ${
                    isActive || isFocused ? "stroke-accent" : "stroke-rule-strong"
                  }`}
                  strokeWidth={isFocused ? 2 : 1}
                  strokeDasharray={node.kind === "abstain" && !isActive ? "4 3" : undefined}
                />
                {isSelected && (
                  <rect
                    x={-5}
                    y={-5}
                    width={NODE_WIDTH + 10}
                    height={NODE_HEIGHT + 10}
                    fill="none"
                    className="stroke-accent"
                    strokeWidth="1"
                  />
                )}
                <text
                  x={12}
                  y={21}
                  fontSize="11"
                  className={`font-mono ${terminalActive ? "fill-on-accent" : "fill-ink-muted"}`}
                >
                  {node.step}
                </text>
                <text
                  x={12}
                  y={42}
                  fontSize="15"
                  className={`font-sans ${terminalActive ? "fill-on-accent" : "fill-ink"}`}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <p aria-live="polite" className="mt-4 max-w-2xl border-l-2 border-accent pl-4 text-sm">
          <span className="label-mono block">Issue — {scenario?.label}</span>
          {scenario?.outcome}
        </p>
      </div>

      <aside
        id={panelId}
        aria-live="polite"
        className="col-span-12 border-t border-rule-strong pt-4 lg:col-span-4"
      >
        {selected && (
          <>
            <p className="label-mono">Étape {selected.step}</p>
            <h3 className="mt-1 text-3xl">{selected.label}</h3>
            <dl className="mt-5 text-sm">
              {[
                ["Rôle", selected.role],
                ["Outil retenu", selected.tool],
                ["Contrôle", selected.control],
              ].map(([term, description]) => (
                <div key={term} className="border-t border-rule py-3">
                  <dt className="label-mono">{term}</dt>
                  <dd className="mt-1">{description}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </aside>
    </div>
  );
}
