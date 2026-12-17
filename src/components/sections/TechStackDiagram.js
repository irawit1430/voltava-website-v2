"use client";

/**
 * TechStackDiagram: animated cell-to-cloud signal path (client island of TechStackSection).
 * Props: arch (techStack.architecture), items (techStack.items).
 * Nodes are toggle buttons. Hover, keyboard focus or selection lights the capability cards behind that node; hovering a card
 * lights the nodes it runs on. Connector pulses are pure CSS (solid and static under prefers-reduced-motion).
 */
import { Fragment, useState } from "react";
import Icon from "@/components/ui/Icon";
import Frame from "@/components/ui/Frame";
import SpotlightCard from "@/components/ui/SpotlightCard";
import styles from "./TechStackSection.module.css";

const NODE_ICON = { cells: "Battery", bms: "Cpu", can: "Cable", ble: "Smartphone", cloud: "Cloud" };

// Which capability cards each node stands for (editorial mapping; every card is reachable from at least one node)
const NODE_ITEMS = {
  cells: ["battery-intelligence"],
  bms: ["embedded-systems", "battery-intelligence", "power-electronics"],
  can: ["can-communication"],
  ble: ["ble-diagnostics"],
  cloud: ["cloud-platform"],
};

const pad = (n) => String(n).padStart(2, "0");

export default function TechStackDiagram({ index, arch, items }) {
  const [selected, setSelected] = useState("bms");
  const [hoverNode, setHoverNode] = useState(null);
  const [hoverItem, setHoverItem] = useState(null);

  const nodeId = hoverNode ?? selected;
  const nodes = arch.nodes;
  const itemTitle = Object.fromEntries(items.map((it) => [it.id, it.title]));
  const nodesOf = (itemId) => nodes.filter((n) => NODE_ITEMS[n.id]?.includes(itemId));

  const litItems = hoverItem ? [hoverItem] : nodeId ? NODE_ITEMS[nodeId] ?? [] : [];
  const litNodes = hoverItem ? nodesOf(hoverItem).map((n) => n.id) : nodeId ? [nodeId] : [];

  /** @type {import("react").ReactNode} */
  let readout = "Select a node to see the capabilities behind it.";
  if (hoverItem) {
    readout = (
      <>
        <b>{itemTitle[hoverItem]}</b> runs on <b>{nodesOf(hoverItem).map((n) => n.label).join(" + ")}</b>
      </>
    );
  } else if (nodeId) {
    const node = nodes.find((n) => n.id === nodeId);
    readout = (
      <>
        <b>{node.label}</b> <span aria-hidden="true">→</span> <span className="sr-only">runs</span> {NODE_ITEMS[nodeId].map((id) => itemTitle[id]).join(" · ")}
      </>
    );
  }

  // mouse hover only: touch taps must not leave a sticky hover; keyboard focus counts as hover
  const nodeEvents = (id) => ({
    onPointerEnter: (e) => e.pointerType === "mouse" && setHoverNode(id),
    onPointerLeave: () => setHoverNode(null),
    onFocus: (e) => e.currentTarget.matches(":focus-visible") && setHoverNode(id),
    onBlur: () => setHoverNode(null),
  });

  return (
    <div className={styles.diagram}>
      <Frame label={`FIG. ${index} / SIGNAL PATH`} className={`bp-grid ${styles.canvas}`}>
        <div className={styles.canvasHead}>
          <h3 className={styles.archTitle}>{arch.title}</h3>
          <p className={styles.hint}>Select a node to light up the capabilities behind it.</p>
        </div>

        <p id="ts-arch-desc" className="sr-only">
          {arch.alt}
        </p>
        <div className={styles.path} role="group" aria-label={arch.title} aria-describedby="ts-arch-desc">
          {nodes.map((n, i) => (
            <Fragment key={n.id}>
              {i > 0 && (
                <span className={styles.link} style={{ "--i": i }} aria-hidden="true">
                  <i className={styles.pulse} />
                </span>
              )}
              <button
                type="button"
                className={styles.node}
                data-node={n.id}
                data-on={litNodes.includes(n.id) || undefined}
                aria-pressed={selected === n.id}
                onClick={() => setSelected(selected === n.id ? null : n.id)}
                {...nodeEvents(n.id)}
              >
                <span className={styles.nodeTop}>
                  <span className={styles.nodeIdx}>{pad(i + 1)}</span>
                  <span className={styles.nodeIcon}>
                    <Icon name={NODE_ICON[n.id]} size={20} />
                  </span>
                </span>
                <span className={styles.nodeLabel}>{n.label}</span>
                <span className={styles.nodeCap}>{n.caption}</span>
              </button>
            </Fragment>
          ))}
        </div>

        <p className={styles.readout} aria-live="polite" aria-atomic="true">
          {readout}
        </p>
      </Frame>

      <ul className={styles.cards}>
        {items.map((it) => (
          <li key={it.id} className={styles.cell}>
            <SpotlightCard
              as="article"
              className={styles.card}
              data-linked={litItems.includes(it.id) || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHoverItem(it.id)}
              onPointerLeave={() => setHoverItem(null)}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardIcon}>
                  <Icon name={it.iconName} size={22} />
                </span>
                <span className={styles.cardLabel}>{it.label}</span>
              </div>
              <h3 className={styles.cardTitle}>{it.title}</h3>
              <p className={styles.cardText}>{it.text}</p>
              <ul className={styles.specs} aria-label="Specifications">
                {it.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </SpotlightCard>
          </li>
        ))}
      </ul>
    </div>
  );
}
