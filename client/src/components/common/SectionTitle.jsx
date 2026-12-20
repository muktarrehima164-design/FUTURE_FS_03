function SectionTitle({ eyebrow, title, subtitle, align = 'center', light = false }) {
  const alignmentClass = align === 'left' ? 'text-start' : 'text-center';
  const subtitleClass = align === 'left' ? 'section-subtitle ms-0' : 'section-subtitle';

  return (
    <div className={`${alignmentClass} mb-4`}>
      {eyebrow && (
        <p
          className="text-uppercase fw-semibold mb-2"
          style={{ color: light ? '#f2d7c3' : 'var(--color-amber)', letterSpacing: '1px' }}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="section-title" style={light ? { color: '#fff' } : undefined}>
        {title}
      </h2>
      {subtitle && (
        <p className={subtitleClass} style={light ? { color: '#eadfd6' } : undefined}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
