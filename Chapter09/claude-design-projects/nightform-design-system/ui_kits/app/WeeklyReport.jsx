/* WeeklyReport Screen */

const weekData = [
  { day: 'Mon', score: 71, trained: true },
  { day: 'Tue', score: 58, trained: true },
  { day: 'Wed', score: 43, trained: false },
  { day: 'Thu', score: 66, trained: true },
  { day: 'Fri', score: 79, trained: true },
  { day: 'Sat', score: 52, trained: true },
  { day: 'Sun', score: 84, trained: false },
];

function scoreColor(s) {
  if (s >= 70) return NF.recovered;
  if (s >= 40) return NF.caution;
  return NF.strain;
}

function WeekBar({ day, score, trained, isToday }) {
  const maxH = 72;
  const h = Math.round((score / 100) * maxH);
  return React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 1 }
  },
    React.createElement('div', {
      style: {
        fontFamily: F.mono, fontSize: 10, color: scoreColor(score),
        letterSpacing: '0.02em',
        opacity: isToday ? 1 : 0.7,
      }
    }, score),
    React.createElement('div', {
      style: {
        width: 2, height: maxH,
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      }
    },
      React.createElement('div', {
        style: {
          width: '100%',
          height: h,
          background: scoreColor(score),
          opacity: isToday ? 1 : 0.45,
          borderRadius: 1,
          transition: 'height 400ms ease-out',
        }
      })
    ),
    React.createElement(MonoLabel, {
      size: 9,
      color: isToday ? NF.smoke : NF.ember,
      style: { letterSpacing: '0.08em' }
    }, day),
    React.createElement('div', {
      style: {
        width: 4, height: 4, borderRadius: '50%',
        background: trained ? NF.hairline : 'transparent',
        border: trained ? 'none' : '0.5px solid transparent',
      }
    })
  );
}

function StatBlock({ value, label, color }) {
  return React.createElement('div', {
    style: { flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }
  },
    React.createElement('div', {
      style: { fontFamily: F.mono, fontSize: 22, color: color || NF.smoke, letterSpacing: '0.01em', lineHeight: 1 }
    }, value),
    React.createElement(MonoLabel, { size: 9, color: NF.ember, spacing: 0.08 }, label)
  );
}

function WeeklyReport() {
  const prose = 'Your highest-recovery days aligned with your harder sessions. Thursday\'s rest was well-timed — HRV bounced back 14% the following morning.';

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
      }, 'Weekly Report'),
      React.createElement(MonoLabel, { size: 9, style: { marginTop: 4 } }, 'Sun · 11 May 2025 · 18:00')
    ),
    React.createElement(Divider),

    /* scrollable content */
    React.createElement('div', {
      style: { flex: 1, overflowY: 'auto', padding: '20px' }
    },
      /* bar chart */
      React.createElement('div', {
        style: {
          display: 'flex', alignItems: 'flex-end', gap: 0,
          padding: '0 0 16px', borderBottom: `0.5px solid ${NF.hairline}`,
        }
      },
        weekData.map((d, i) =>
          React.createElement(WeekBar, { key: d.day, ...d, isToday: i === 6 })
        )
      ),

      /* stats row */
      React.createElement('div', {
        style: { display: 'flex', gap: 0, padding: '16px 0', borderBottom: `0.5px solid ${NF.hairline}` }
      },
        React.createElement(StatBlock, { value: '74', label: 'Avg Recovery', color: NF.recovered }),
        React.createElement('div', { style: { width: '0.5px', background: NF.hairline, alignSelf: 'stretch' } }),
        React.createElement(StatBlock, { value: '5 / 7', label: 'Train Days', color: NF.smoke }),
        React.createElement('div', { style: { width: '0.5px', background: NF.hairline, alignSelf: 'stretch' } }),
        React.createElement(StatBlock, { value: '63ms', label: 'Avg HRV', color: NF.smoke }),
      ),

      /* prose */
      React.createElement('div', {
        style: {
          fontFamily: F.body, fontSize: 14, color: NF.ash,
          lineHeight: 1.75, marginTop: 20,
        }
      }, prose),

      /* data table */
      React.createElement('div', {
        style: { marginTop: 24, background: NF.fog, borderRadius: 4, border: `0.5px solid ${NF.hairline}`, overflow: 'hidden' }
      },
        React.createElement(DataRow, { label: 'Avg HRV', value: '63', unit: 'ms', delta: '↑ +5', deltaDir: 'up' }),
        React.createElement(DataRow, { label: 'Avg RHR', value: '49', unit: 'bpm', delta: '↓ −1', deltaDir: 'up' }),
        React.createElement(DataRow, { label: 'Avg Sleep', value: '7h 28m', delta: '↑ +18m', deltaDir: 'up' }),
        React.createElement(DataRow, { label: 'Avg SpO₂', value: '97', unit: '%', delta: '→ 0', deltaDir: 'neutral', last: true }),
      )
    )
  );
}

Object.assign(window, { WeeklyReport });
