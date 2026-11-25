import type { FlowNode } from '../../content/flow-schema';

/** The opening is centred on the blood route; leaflet colour is neutral. */
export default function FlowValveSymbol({ state = "narrow", direction = "right" }: {
  state?: FlowNode['valveState'];
  direction?: FlowNode['valveDirection'];
}) {
  const angle = direction === "down" ? 90 : direction === "up" ? -90 : 0;
  const gap = state === "usual" ? 16 : 5;
  return (
    <g transform={`rotate(${angle})`} className="flow-valve-symbol" aria-hidden="true">
      <path d={`M-34 -20 L-8 -20 Q8 -20 20 -${gap} L-34 -${gap} Z M-34 20 L-8 20 Q8 20 20 ${gap} L-34 ${gap} Z`} />
    </g>
  );
}
