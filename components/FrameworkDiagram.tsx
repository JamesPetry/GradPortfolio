type Props = { id?: string; animate?: boolean };

const INK = '#F4F4F2';
const NIGHT = '#0F0F0F';
const MUTED = '#9A9A95';

/** The framework v1 Venn diagram: user model and system model, three rows of the pipeline. */
export function FrameworkDiagram({ id = 'fw', animate = true }: Props) {
  const s = (step: string) => (animate ? `s s-${step}` : undefined);
  const arrow = `url(#${id}-arrow)`;
  return (
    <svg
      viewBox="0 0 640 400"
      width="100%"
      className="diagram"
      role="img"
      aria-label="Framework diagram: the user model and the system model overlap. Propose: declared intent becomes workflow signals and an IPO. Resolve: the system builds a transform object the practitioner can edit or approve. Check and commit: the approved transform object is written out as schema-validated JSON."
    >
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0.5L7.5 4L0 7.5" fill="none" stroke={INK} strokeWidth="1.2" />
        </marker>
      </defs>
      <g className={s('t1')}>
        <circle cx="270" cy="215" r="170" fill="rgba(244,244,242,0.035)" stroke="rgba(244,244,242,0.4)" />
        <circle cx="440" cy="215" r="170" fill="rgba(244,244,242,0.035)" stroke="rgba(244,244,242,0.4)" />
        <text x="270" y="30" textAnchor="middle" fontSize="10" letterSpacing="0.8" fill={MUTED}>USER MODEL</text>
        <text x="440" y="30" textAnchor="middle" fontSize="10" letterSpacing="0.8" fill={MUTED}>SYSTEM MODEL</text>
      </g>
      <g className={s('t2')} fontSize="10" letterSpacing="0.8" fill={MUTED}>
        <text x="0" y="114">PROPOSE</text>
        <line x1="72" y1="110" x2="150" y2="110" stroke="rgba(244,244,242,0.2)" />
        <text x="0" y="209">RESOLVE</text>
        <line x1="64" y1="205" x2="108" y2="205" stroke="rgba(244,244,242,0.2)" />
        <text x="0" y="304">CHECK / COMMIT</text>
        <line x1="104" y1="300" x2="140" y2="300" stroke="rgba(244,244,242,0.2)" />
      </g>
      <g className={s('t2')} fontSize="12" fill={INK} textAnchor="middle">
        <rect x="152" y="92" width="112" height="36" fill={NIGHT} stroke={INK} />
        <text x="208" y="114">Declared intent</text>
        <rect x="110" y="187" width="80" height="36" fill={NIGHT} stroke={INK} />
        <text x="150" y="209">Edit intent</text>
        <rect x="198" y="187" width="72" height="36" fill={NIGHT} stroke={INK} />
        <text x="234" y="209">Approve</text>
        <rect x="300" y="187" width="112" height="36" fill={INK} stroke={INK} />
        <text x="356" y="209" fill={NIGHT}>Transform object</text>
        <rect x="478" y="84" width="124" height="52" fill={NIGHT} stroke={INK} />
        <text x="540" y="106">Workflow signals</text>
        <text x="540" y="125" fontSize="10" letterSpacing="0.8" fill={MUTED}>IPO</text>
        <rect x="300" y="282" width="112" height="36" fill={INK} stroke={INK} />
        <text x="356" y="304" fill={NIGHT}>Transform object</text>
        <rect x="462" y="282" width="156" height="36" fill={NIGHT} stroke={INK} />
        <text x="540" y="304">Schema-validated JSON</text>
      </g>
      <g className={s('t3')} fill="none" stroke={INK} strokeWidth="1.2">
        <path d="M264 110H476" markerEnd={arrow} />
        <path d="M540 136V205H414" markerEnd={arrow} />
        <path d="M300 205H272" markerEnd={arrow} />
        <path d="M234 223V300H298" markerEnd={arrow} />
        <path d="M412 300H468" markerEnd={arrow} />
        <path d="M150 187V156H190V130" strokeDasharray="2 3" markerEnd={arrow} />
      </g>
    </svg>
  );
}
