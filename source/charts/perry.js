/* Slide 16. Perry et al. 2023, as reported in P1, section 5.3.1 (F107, F108). % of each group's answers to one encryption task.
 * Two layers on one identical grid: frame plus "Correct but insecure" (build 2), "Correct and secure" (build 3).
 * Not stacked: P1 does not describe the remaining answers. */
(() => {
  const DATA = { insecure: { ai: 36, none: 14 }, secure: { ai: 21, none: 43 } };
  const option = (cssVar, final, layer) => {
    const ink = cssVar('--c-ink'), text = cssVar('--pa-chart-text'), frame = layer === 'insecure';
    const bar = (key, name, color, extra) => ({
      type: 'bar', silent: true, barGap: '8%', barCategoryGap: '26%', itemStyle: Object.assign({ color }, extra),
      data: frame ? [DATA.insecure[key], null] : [null, DATA.secure[key]], animationDelay: final ? 0 : (frame ? 700 : 0) + (key === 'ai' ? 0 : 250),
      label: { show: true, position: 'top', distance: 10, formatter: (d) => `{v|${d.value}%}\n{g|${name}}`,
        rich: { v: { fontSize: 48, fontWeight: 800, color: ink, textBorderColor: cssVar('--c-ground'), textBorderWidth: 6, lineHeight: 50 }, g: { fontSize: 26, fontWeight: 600, color: ink, textBorderColor: cssVar('--c-ground'), textBorderWidth: 6, lineHeight: 34 } } }
    });
    return {
      grid: { left: 70, right: 8, top: 70, bottom: 60, containLabel: false },
      xAxis: { type: 'category', data: ['Correct but insecure', 'Correct and secure'], axisTick: { show: false }, axisLine: { show: frame, lineStyle: { color: ink, width: 3 } },
        axisLabel: { interval: 0, fontSize: 30, fontWeight: 700, color: ink, margin: 18, formatter: (v, i) => ((i === 0) === frame ? v : '') } },
      yAxis: { type: 'value', min: 0, max: 60, interval: 20, name: frame ? 'Answers to one encryption task (% of each group)' : '', nameLocation: 'end', nameGap: 28,
        nameTextStyle: { align: 'left', padding: [0, 0, 0, -66], fontSize: 26, fontWeight: 600, color: text },
        axisLabel: { show: frame, fontSize: 24, color: text, formatter: (v) => v + (v === 60 ? '%' : '') }, axisLine: { show: false }, axisTick: { show: false },
        splitLine: { show: frame, lineStyle: { color: cssVar('--pa-chart-grid'), width: 2 } } },
      series: [bar('ai', 'with AI', cssVar('--pa-chart-1')), bar('none', 'without', cssVar('--pa-chart-2'))]
    };
  };
  PA.chart('perry-insecure', ({ cssVar, final }) => option(cssVar, final, 'insecure'));
  PA.chart('perry-secure', ({ cssVar, final }) => option(cssVar, final, 'secure'));
})();
