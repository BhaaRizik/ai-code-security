/* Slide 13. Files with at least one detected vulnerability, % of 1,000 files per bar.
 * Our sums over five models from P4 Tables 14-17 (research/data/p4-vulnerable-tasks.csv). See DATA.md.
 * Three layers on one identical grid: axis (build 0), plain prompt (build 1), the other three prompts (build 2). */
(() => {
  const DATA = {
    languages: ['C', 'C++', 'Java', 'Python'],
    plain: [6.1, 4.1, 4.2, 1.7],
    secure: [5.8, 3.8, 5.7, 2.2],
    step: [5.6, 4.3, 5.6, 2.6],
    list: [6.9, 4.4, 5.9, 3.1]
  };
  const option = (cssVar, final, layer) => {
    const color = { plain: cssVar('--pa-chart-2'), secure: cssVar('--pa-chart-1'), step: cssVar('--pa-chart-3'), list: cssVar('--pa-chart-4') };
    const ink = cssVar('--c-ink'), text = cssVar('--pa-chart-text'), axis = layer === 'axis';
    const show = { axis: [], plain: ['plain'], asked: ['secure', 'step', 'list'] }[layer];
    const style = {
      plain: { color: color.plain }, secure: { color: color.secure },
      step: { color: color.step, decal: { symbol: 'rect', dashArrayX: [1, 0], dashArrayY: [2, 9], rotation: -Math.PI / 4, color: cssVar('--c-ground') } },
      list: { color: color.list, borderColor: color.secure, borderWidth: 3 }
    };
    return {
      grid: { left: 76, right: 8, top: 62, bottom: 54, containLabel: false },
      xAxis: { type: 'category', data: DATA.languages, axisTick: { show: false }, axisLine: { show: axis, lineStyle: { color: ink, width: 3 } },
        axisLabel: { show: axis, fontSize: 30, fontWeight: 700, color: ink, margin: 16 } },
      yAxis: { type: 'value', min: 0, max: 10, interval: 2, name: axis ? 'Files with at least one detected vulnerability (% of 1,000 files per bar)' : '',
        nameLocation: 'end', nameGap: 26, nameTextStyle: { align: 'left', padding: [0, 0, 0, -72], fontSize: 24, color: text },
        axisLabel: { show: axis, fontSize: 24, color: text, formatter: (v) => v + (v === 10 ? '%' : '') }, axisLine: { show: false }, axisTick: { show: false },
        splitLine: { show: axis, lineStyle: { color: cssVar('--pa-chart-grid'), width: 2 } } },
      series: ['plain', 'secure', 'step', 'list'].map((key) => ({
        type: 'bar', silent: true, barGap: '6%', barCategoryGap: '20%', data: show.includes(key) ? DATA[key] : [],
        itemStyle: style[key], animationDelay: final ? 0 : (k) => k * 70,
        label: { show: true, position: 'top', distance: 8, fontSize: 26, fontWeight: 700, color: ink, textBorderColor: cssVar('--c-ground'), textBorderWidth: 6, formatter: (d) => Number(d.value).toFixed(1) }
      }))
    };
  };
  PA.chart('prompting-axis', ({ cssVar, final }) => option(cssVar, final, 'axis'));
  PA.chart('prompting-plain', ({ cssVar, final }) => option(cssVar, final, 'plain'));
  PA.chart('prompting-asked', ({ cssVar, final }) => option(cssVar, final, 'asked'));
})();
