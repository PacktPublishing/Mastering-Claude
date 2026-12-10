/* NightformIndex Screen */

const indexData = [
  { sport: 'Hyrox', ageBand: 'F 30–39', percentile: 83, median: 58, count: 1240 },
  { sport: 'Running', ageBand: 'F 30–39', percentile: 79, median: 61, count: 3820 },
];

function PercentileBar({ percentile, median }) {
  return React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: 6 }
  },
    /* track */
    React.createElement('div', {
      style: { position: 'relative', height: 2, background: 'rgba(228,224,216,0.08)', borderRadius: 1 }
    },
      /* fill */
      React.createElement('div', {
        style: {
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: `${percentile}%`,
          background: NF.halo,
          borderRadius: 1,
          transition: 'width 600ms cubic-bezier(0.4,0,0.2,1)',
        }
      }),
      /* median tick */
      React.createElement('div', {
        style: {
          position: 'absolute', top: -3, bottom: -3,
          left: `${median}%`,
          width: '0.5px',
          background: NF.ember,
        }
      })
    ),
    React.createElement('div', {
      style: { display: 'flex', justifyContent: 'space-between' }
    },
      React.createElement(MonoLabel, { size: 8, spacing: 0.06 }, '0'),
      React.createElement(MonoLabel, { size: 8, spacing: 0.06, color: NF.ember }, `Median ${median}`),
      React.createElement(MonoLabel, { size: 8, spacing: 0.06 }, '100')
    )
  );
}

function IndexCard({ sport, ageBand, percentile, median, count }) {
  const pctLabel = percentile >= 90 ? `Top ${100 - percentile}%`
    : percentile >= 75 ? `Top ${100 - percentile}%`
    : percentile >= 50 ? `Above median`
    : `Bottom ${percentile}%`;

  return React.createElement('div', {
    style: {
      background: NF.fog,
      border: `0.5px solid ${NF.hairline}`,
      borderRadius: 4,
      padding: '16px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }
  },
    /* sport + age band */
    React.createElement('div', {
      style: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }
    },
      React.createElement('div', {
        style: { fontFamily: F.display, fontWeight: 300, fontSize: 15, color: NF.smoke, letterSpacing: '-0.01em' }
      }, sport),
      React.createElement(MonoLabel, { size: 9, spacing: 0.06 }, ageBand)
    ),

    /* rank display */
    React.createElement('div', {
      style: { display: 'flex', alignItems: 'baseline', gap: 10 }
    },
      React.createElement('div', {
        style: {
          fontFamily: F.display, fontWeight: 300, fontSize: 48,
          color: NF.halo, letterSpacing: '-0.02em', lineHeight: 1
        }
      }, percentile),
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
        React.createElement(MonoLabel, { size: 9, color: NF.ash, spacing: 0.06 }, '/ 100 percentile'),
        React.createElement(MonoLabel, { size: 9, color: NF.halo, spacing: 0.08 }, pctLabel)
      )
    ),

    /* bar */
    React.createElement(PercentileBar, { percentile, median }),

    /* footnote */
    React.createElement(MonoLabel, { size: 8, color: NF.ember, spacing: 0.06 },
      `${count.toLocaleString()} athletes · updated weekly`
    )
  );
}

function NightformIndex() {
  return React.createElement('div', {
    style: {
      height: '100%', background: NF.midnight,
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
    }
  },
    /* header */
    React.createElement('div', {
      style: { padding: '20px 20px 16px', flexShrink: 0 }
    },
      React.createElement('div', {
        style: { fontFamily: F.display, fontWeight: 300, fontSize: 22, color: NF.smoke, letterSpacing: '-0.01em' }
      }, 'nightform index'),
      React.createElement(MonoLabel, { size: 9, style: { marginTop: 4 } }, 'Private benchmark · your sports')
    ),
    React.createElement(Divider),

    /* cards */
    React.createElement('div', {
      style: { flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }
    },
      indexData.map(d => React.createElement(IndexCard, { key: d.sport, ...d })),

      /* context note */
      React.createElement('div', {
        style: {
          fontFamily: F.body, fontSize: 12, color: NF.ember, lineHeight: 1.7,
          marginTop: 8, padding: '12px 0', borderTop: `0.5px solid ${NF.hairline}`,
        }
      }, 'The Index shows how your average recovery compares to athletes in the same sport and five-year age band. It updates weekly on Sunday. Minimum 90 days of data required to appear.')
    )
  );
}

Object.assign(window, { NightformIndex });
