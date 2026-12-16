"use client";

import { useState } from "react";
import type { ArchitectureComponent } from "@/types";

function connectionPath(
  current: ArchitectureComponent,
  next: ArchitectureComponent
) {
  const nodeWidth = 200;
  const nodeHeight = 88;
  const currentCenterX = current.x + nodeWidth / 2;
  const nextCenterX = next.x + nodeWidth / 2;
  const currentCenterY = current.y + nodeHeight / 2;
  const nextCenterY = next.y + nodeHeight / 2;

  if (currentCenterY === nextCenterY) {
    const startsOnRight = nextCenterX > currentCenterX;
    const startX = startsOnRight ? current.x + nodeWidth : current.x;
    const endX = startsOnRight ? next.x : next.x + nodeWidth;
    return `M ${startX} ${currentCenterY} L ${endX} ${nextCenterY}`;
  }

  return `M ${currentCenterX} ${current.y + nodeHeight} L ${nextCenterX} ${next.y}`;
}

export function ArchitectureDiagram({
  components,
}: {
  components: ArchitectureComponent[];
}) {
  const [selectedId, setSelectedId] = useState(components[0]?.id ?? "");
  const selected = components.find((component) => component.id === selectedId);

  return (
    <div className="architecture-diagram">
      <div className="architecture-canvas" role="group" aria-label="Interactive system architecture">
        <svg
          className="architecture-connections"
          viewBox="0 0 1000 430"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <marker
              id="architecture-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M 0 0 L 8 4 L 0 8 z" fill="currentColor" />
            </marker>
          </defs>
          {components.slice(0, -1).map((component, index) => (
            <path
              key={`${component.id}-${components[index + 1].id}`}
              d={connectionPath(component, components[index + 1])}
              className="architecture-edge"
              markerEnd="url(#architecture-arrow)"
            />
          ))}
        </svg>

        <svg
          className="architecture-nodes"
          viewBox="0 0 1000 430"
          role="group"
          aria-label="Architecture components. Select a component for details."
        >
          {components.map((component) => {
            const active = selectedId === component.id;
            return (
              <g
                key={component.id}
                className={`architecture-node${active ? " is-selected" : ""}`}
                role="button"
                tabIndex={0}
                aria-label={`${component.name}: ${component.technology}. ${component.description}`}
                aria-pressed={active}
                onClick={() => setSelectedId(component.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedId(component.id);
                  }
                }}
                transform={`translate(${component.x} ${component.y})`}
              >
                <rect width="200" height="88" rx="14" />
                <text x="16" y="28" className="architecture-node-title">
                  {component.name}
                </text>
                <text x="16" y="49" className="architecture-node-technology">
                  {component.technology.length > 26
                    ? `${component.technology.slice(0, 23)}...`
                    : component.technology}
                </text>
                <text x="16" y="70" className="architecture-node-hint">
                  Select for details
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {selected && (
        <div className="architecture-selection" aria-live="polite">
          <p className="font-semibold">{selected.name}</p>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {selected.description}
          </p>
          <p className="mt-2 font-mono text-xs text-[var(--color-accent)]">
            {selected.technology}
          </p>
        </div>
      )}

      <details className="architecture-accessible-alternative">
        <summary>Read the static architecture outline</summary>
        <ol>
          {components.map((component) => (
            <li key={component.id}>
              <strong>{component.name}</strong> ({component.technology}) —{" "}
              {component.description}
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
