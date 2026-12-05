(() => {
  if (!window.Plotly) return;

  const colors = ["#087b82", "#2d60c2", "#a74b16"];
  const percent = new Intl.NumberFormat("en", {
    style: "percent",
    maximumFractionDigits: 1,
  });
  const percentageRange = (last) => Array.from({ length: last + 1 }, (_, i) => i / 100);

  function renderChart(id, traces, xTitle, yTitle, xMax, shapes = []) {
    const chart = document.getElementById(id);
    const fallback = chart.firstElementChild;
    const axis = { tickformat: ".0%", automargin: true, gridcolor: "#dce5ee", nticks: 6 };

    fallback.remove();
    window.Plotly.newPlot(chart, traces, {
      height: 420,
      margin: { l: 54, r: 18, t: 40, b: 50 },
      paper_bgcolor: "#f7f9fb",
      plot_bgcolor: "#f7f9fb",
      font: { color: "#16273e", family: "system-ui, sans-serif" },
      xaxis: { ...axis, title: xTitle, range: [0, xMax] },
      yaxis: { ...axis, title: yTitle, range: [0, 1.06] },
      legend: { orientation: "h", x: 0, y: -0.23 },
      hovermode: "closest",
      shapes,
    }, { responsive: true, displaylogo: false, scrollZoom: false }).catch(() => {
      chart.replaceChildren(fallback);
    });
  }

  const savingsTraces = [20, 40, 60].map((pay, index) => {
    const discount = 100 - pay;
    const savings = percentageRange(discount);
    const workforce = savings.map((share) => share / (discount / 100));

    return {
      type: "scatter",
      mode: "lines+markers+text",
      name: `Offshore costs ${pay}% of onshore`,
      x: savings,
      y: workforce,
      line: { color: colors[index], width: 3 },
      marker: { size: savings.map((share) => share === 0.30 || share === discount / 100 ? 7 : 0) },
      text: savings.map((share, point) => share === 0.30 ? `${percent.format(workforce[point])} offshore` : ""),
      textposition: "middle right",
      textfont: { color: colors[index] },
      hovertemplate: "Total salary savings: %{x:.0%}<br>Workforce offshore: %{y:.1%}<extra>%{fullData.name}</extra>",
    };
  });

  renderChart(
    "total-savings-chart",
    savingsTraces,
    "Desired reduction in total salary cost",
    "Proportion of workforce offshore",
    0.83,
    [{
      type: "line", layer: "below", x0: 0.30, x1: 0.30, y0: 0, y1: 1,
      line: { color: "#92a4bf", width: 1, dash: "dot" },
    }],
  );

  const payTraces = [5, 15, 30].map((target, index) => {
    const pay = percentageRange(100 - target);

    return {
      type: "scatter",
      mode: "lines+markers",
      name: `${target}% target savings`,
      x: pay,
      y: pay.map((share) => (target / 100) / (1 - share)),
      line: { color: colors[index], width: 3, dash: ["solid", "dash", "dashdot"][index] },
      marker: { size: pay.map((_, point) => point === pay.length - 1 ? 7 : 0) },
      hovertemplate: "Offshore pay: %{x:.0%} of onshore pay<br>Workforce offshore: %{y:.1%}<extra>%{fullData.name}</extra>",
    };
  });

  renderChart(
    "salary-reduction-chart",
    payTraces,
    "Offshore pay (% of onshore pay)",
    "Workforce required offshore",
    1,
  );
})();
