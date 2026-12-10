/* Nightform App — Design Tokens & Shared Styles */
const NF = {
  midnight:  '#0A0E1A',
  halo:      '#8FAFC8',
  moonlight: '#EDE8DC',
  smoke:     '#E4E0D8',
  ash:       'rgba(228,224,216,0.55)',
  ember:     'rgba(228,224,216,0.28)',
  fog:       '#141824',
  mist:      '#1E2438',
  hairline:  'rgba(228,224,216,0.10)',
  recovered: '#3D90BE',
  caution:   '#C4870A',
  strain:    '#C03535',
};

const F = {
  display: "'Fraunces', Georgia, serif",
  body:    "'DM Sans', Helvetica, sans-serif",
  mono:    "'JetBrains Mono', monospace",
};

/* Hairline divider */
function Divider({ vertical = false, style = {} }) {
  const base = vertical
    ? { width: '0.5px', alignSelf: 'stretch', background: NF.hairline }
    : { height: '0.5px', width: '100%', background: NF.hairline };
  return React.createElement('div', { style: { ...base, ...style } });
}

/* JetBrains Mono label (ALL CAPS) */
function MonoLabel({ children, color, size = 10, spacing = 0.10, style = {} }) {
  return React.createElement('div', {
    style: {
      fontFamily: F.mono,
      fontSize: size,
      textTransform: 'uppercase',
      letterSpacing: `${spacing}em`,
      color: color || NF.ember,
      ...style,
    }
  }, children);
}

/* Data row — key / value / delta */
function DataRow({ label, value, unit, delta, deltaDir = 'neutral', last = false }) {
  const deltaColor = deltaDir === 'up' ? NF.recovered : deltaDir === 'down' ? NF.strain : NF.ash;
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '11px 20px',
      borderBottom: last ? 'none' : `0.5px solid ${NF.hairline}`,
    }
  },
    React.createElement(MonoLabel, { style: { flex: 1 } }, label),
    React.createElement('div', {
      style: { fontFamily: F.mono, fontSize: 14, color: NF.smoke, letterSpacing: '0.02em' }
    }, value, unit && React.createElement('span', { style: { color: NF.ember, fontSize: 10, marginLeft: 2 } }, unit)),
    delta && React.createElement('div', {
      style: { fontFamily: F.mono, fontSize: 10, color: deltaColor, marginLeft: 12, width: 32, textAlign: 'right' }
    }, delta)
  );
}

Object.assign(window, { NF, F, Divider, MonoLabel, DataRow });
