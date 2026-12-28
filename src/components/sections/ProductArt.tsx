type ArtKind = 'chart' | 'flow' | 'board' | 'chat';

/** Decorative dashboard sketch on the right side of a product card. */
export function ProductArt({ kind }: { kind: ArtKind }) {
  return (
    <div className="product-art" aria-hidden>
      <div className="product-art-bar"><i /><i /><i /></div>
      <svg viewBox="0 0 160 96" className="product-art-body">
        {kind === 'chart' && (
          <>
            <path d="M8 80 C30 70 36 40 58 52 S92 30 108 38 S136 14 152 18 V88 H8Z" className="product-art-fill" />
            <path d="M8 80 C30 70 36 40 58 52 S92 30 108 38 S136 14 152 18" className="product-art-line" />
            <path d="M8 86 C34 80 52 64 74 70 S118 52 152 50" className="product-art-line product-art-soft" />
          </>
        )}
        {kind === 'flow' && (
          <>
            <path d="M36 24 H80 V48 H124 M36 72 H80 V48" className="product-art-line product-art-soft" />
            <rect x="10" y="14" width="34" height="20" rx="5" className="product-art-node" />
            <rect x="10" y="62" width="34" height="20" rx="5" className="product-art-node" />
            <rect x="66" y="36" width="28" height="24" rx="6" className="product-art-solid" />
            <rect x="116" y="38" width="34" height="20" rx="5" className="product-art-node" />
          </>
        )}
        {kind === 'board' && (
          <>
            <rect x="8" y="10" width="34" height="78" rx="5" className="product-art-node" />
            {[18, 34, 50].map((y) => <rect key={y} x="14" y={y} width="22" height="6" rx="3" className="product-art-solid" />)}
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={54 + i * 25} y={70 - i * 14} width="16" height={18 + i * 14} rx="4" className="product-art-solid" />
            ))}
          </>
        )}
        {kind === 'chat' && (
          <>
            <rect x="10" y="12" width="96" height="18" rx="9" className="product-art-node" />
            <rect x="54" y="39" width="96" height="18" rx="9" className="product-art-solid" />
            <rect x="10" y="66" width="74" height="18" rx="9" className="product-art-node" />
            <circle cx="132" cy="75" r="9" className="product-art-solid" />
          </>
        )}
      </svg>
    </div>
  );
}
