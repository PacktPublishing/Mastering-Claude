/* MorningScreen + ExpandedDataPanel */

function ExpandedDataPanel({ visible, onClose }) {
  return React.createElement('div', {
    onClick: onClose,
    style: {
      position: 'absolute', inset: 0,
      background: visible ? 'rgba(10,14,26,0.7)' : 'transparent',
      transition: 'background 300ms ease',
      pointerEvents: visible ? 'auto' : 'none',
      zIndex: 10,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
    }
  },
    React.createElement('div', {
      onClick: e => e.stopPropagation(),
      style: {
        background: NF.fog,
        borderTop: `0.5px solid ${NF.hairline}`,
        borderRadius: '6px 6px 0 0',
        transform: visible ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 320ms cubic-bezier(0.4,0,0.2,1)',
        paddingBottom: 32,
      }
    },
      /* drag handle */
      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'center', padding: '12px 0 8px' }
      },
        React.createElement('div', {
          style: { width: 32, height: 2, borderRadius: 1, background: NF.hairline }
        })
      ),

      /* header */
      React.createElement('div', {
        style: {
          display: 'flex', alignItems: 'baseline',
          justifyContent: 'space-between',
          padding: '0 20px 4px',
        }
      },
        React.createElement('div', {
          style: { fontFamily: F.display, fontWeight: 300, fontSize: 18, color: NF.smoke, letterSpacing: '-0.01em' }
        }, 'Last night'),
        React.createElement(MonoLabel, { color: NF.ember, size: 9, style: { cursor: 'pointer' }, onClick: onClose }, 'close')
      ),

      React.createElement(Divider, { style: { margin: '8px 0 0' } }),

      React.createElement(DataRow, { label: 'HRV', value: '62', unit: 'ms', delta: '↑ +4', deltaDir: 'up' }),
      React.createElement(DataRow, { label: 'Resting HR', value: '48', unit: 'bpm', delta: '→ 0', deltaDir: 'neutral' }),
      React.createElement(DataRow, { label: 'SpO₂', value: '97', unit: '%', delta: '→ 0', deltaDir: 'neutral' }),
      React.createElement(DataRow, { label: 'Skin Temp', value: '36.4', unit: '°C', delta: '↓ −0.3', deltaDir: 'down' }),
      React.createElement(DataRow, { label: 'Sleep Total', value: '7h 42m', delta: '↑ +22m', deltaDir: 'up' }),
      React.createElement(DataRow, { label: 'Deep Sleep', value: '1h 18m', delta: '', deltaDir: 'neutral' }),
      React.createElement(DataRow, { label: 'REM Sleep', value: '1h 54m', delta: '↑ +12m', deltaDir: 'up', last: true }),
    )
  );
}

function MorningScreen({ onNavigate }) {
  const [expanded, setExpanded] = React.useState(false);
  const [decision, setDecision] = React.useState(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const score = 84;
  const sentence = 'Your HRV was above your 28-day average. Body is ready.';

  const btnStyle = (key) => ({
    flex: 1,
    fontFamily: F.mono,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: '0.10em',
    color: decision === key ? NF.smoke : NF.ember,
    background: decision === key ? 'rgba(228,224,216,0.06)' : 'transparent',
    border: 'none',
    borderRight: key !== 'rest' ? `0.5px solid ${NF.hairline}` : 'none',
    padding: '14px 0',
    cursor: 'pointer',
    transition: 'color 200ms ease, background 200ms ease',
    WebkitTapHighlightColor: 'transparent',
  });

  return React.createElement('div', {
    style: {
      position: 'relative',
      height: '100%',
      background: NF.midnight,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }
  },
    /* main content — centered */
    React.createElement('div', {
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: '0 32px',
      }
    },
      /* recovery score */
      React.createElement('div', {
        onClick: () => setExpanded(true),
        style: {
          fontFamily: F.display,
          fontWeight: 300,
          fontSize: 108,
          letterSpacing: '-0.03em',
          lineHeight: 1,
          color: NF.halo,
          cursor: 'pointer',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 600ms ease-out, transform 600ms ease-out',
          WebkitTapHighlightColor: 'transparent',
          userSelect: 'none',
        }
      }, score),

      /* sentence */
      React.createElement('div', {
        style: {
          fontFamily: F.body,
          fontSize: 15,
          color: NF.ash,
          textAlign: 'center',
          lineHeight: 1.65,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 700ms ease-out 200ms',
          maxWidth: 240,
        }
      }, sentence),

      /* expand hint */
      React.createElement(MonoLabel, {
        color: NF.ember,
        size: 9,
        style: {
          marginTop: 8,
          opacity: loaded ? 0.6 : 0,
          transition: 'opacity 800ms ease-out 400ms',
          cursor: 'pointer',
        },
        onClick: () => setExpanded(true),
      }, 'tap score to expand')
    ),

    /* decision buttons */
    React.createElement('div', { style: { flexShrink: 0 } },
      React.createElement(Divider),
      React.createElement('div', {
        style: { display: 'flex', borderBottom: `0.5px solid ${NF.hairline}` }
      },
        React.createElement('button', { style: btnStyle('hard'), onClick: () => setDecision('hard') }, 'Train Hard'),
        React.createElement('button', { style: btnStyle('moderate'), onClick: () => setDecision('moderate') }, 'Moderate'),
        React.createElement('button', { style: btnStyle('rest'), onClick: () => setDecision('rest') }, 'Rest'),
      )
    ),

    /* expanded data panel overlay */
    React.createElement(ExpandedDataPanel, {
      visible: expanded,
      onClose: () => setExpanded(false),
    })
  );
}

Object.assign(window, { MorningScreen, ExpandedDataPanel });
