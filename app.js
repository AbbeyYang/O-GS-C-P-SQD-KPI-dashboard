const periods = ["P01", "P02", "P03", "P04", "P05", "P06", "P07", "P08", "P09", "P10", "P11", "P12"];
const calendarMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const calendarMonthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fiscalToCalendarMonth = [9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8];
const data = {
  quality: {
    discovery: [83, 109, 102, 96, 89, 105, 95, 98, 91, 94, 97, 99],
    post: [29, 23, 24, 22, 19, 25, 18, 20, 17, 18, 19, 20],
    escape: [0, 1, 1, 1, 0, 2, 1, 0, 1, 1, 0, 1],
    rate: [99.62, 99.55, 99.65, 99.72, 99.81, 99.68, 99.74, 99.78, 99.76, 99.8, 99.82, 99.84]
  },
  ground: {
    days: [2.05, 3.13, 5.2, 7.3, 6.4, 7.8, 7.1, 7.1, 6.8, 7.2, 7.5, 7.7],
    coverage: [39.52, 30.95, 40, 48, 54, 62, 67, 72, 70, 73, 75, 78],
    riskVisit: [9.52, 8.3, 11, 13, 15, 18, 19, 21, 20, 22, 23, 24]
  },
  prevention: {
    ownership: [18, 16, 17, 15, 13, 14, 12, 13, 12, 11, 10, 9],
    corrective: [92, 88, 83, 86, 81, 79, 84, 82, 80, 78, 76, 74],
    auditCount: [1, 2, 1, 2, 2, 1, 2, 1]
  },
  crOtd: [77, 79, 81, 89, 94, 96, 93, 96, 94, 95, 96, 97]
};
const actualPeriodCount = 8;
const supplierDirectory = [
  { name: "Trident Components", ifa: "IFA 104217" },
  { name: "ThermoWorks Industrial", ifa: "IFA 208614" },
  { name: "Turbine Systems GmbH", ifa: "IFA 310582" },
  { name: "TeraMotion Controls", ifa: "IFA 418903" },
  { name: "Tactix Manufacturing", ifa: "IFA 526771" },
  { name: "Atlas Precision", ifa: "IFA 601248" },
  { name: "Beacon Industrial", ifa: "IFA 713905" },
  { name: "Crown Materials", ifa: "IFA 824116" }
];
const metrics = {
  quality: [
    { name: "No-escape rate", value: "99.78%", target: "99.70%", delta: "+0.08%", state: "Meets target", kind: "meets", copy: "Above target after a dip in P06. P08 is 0.10% above P06 and 0.08% above target." },
    { name: "Procurement discovery", value: "98", target: "95", delta: "+3.2%", state: "Meets target", kind: "meets", copy: "Procurement discovery improved in the latest period, with fewer escapes reaching customers." },
    { name: "Post-procurement discovery", value: "20", target: "18", delta: "+11%", state: "Meets target", kind: "meets", copy: "Post-procurement discovery held steady through the latest periods." },
    { name: "Critical escape", value: "1", target: "2 per month", delta: "−50%", state: "Meets target", kind: "meets", copy: "Critical supplier escapes remain within the monthly limit." }
  ],
  ground: [
    { name: "On-site days", value: "7.1", target: "7 days", delta: "+1%", state: "Meets target", kind: "meets", copy: "On-site coverage increased steadily from 2.1 to 7.1 days across the displayed periods." },
    { name: "C1 visit coverage", value: "72%", target: "100%", delta: "−28%", state: "Misses target", kind: "misses", copy: "Up 5% from P07, but still 28% below target. Coverage rose from 40% in P03 to 72% in P08." },
    { name: "Inspection coverage", value: "86%", target: "90%", delta: "−4%", state: "At risk", kind: "risk", copy: "Inspection coverage is approaching the reference level; keep attention on remaining gaps." }
  ],
  prevention: [
    { name: "Process audit", value: "88%", target: "90%", delta: "−2%", state: "At risk", kind: "risk", copy: "Audit effectiveness is close to target. Check open actions for recurring findings." },
    { name: "QIS ownership", value: "13", target: "14 days", delta: "−7.1%", state: "Meets target", kind: "meets", copy: "One day below the target limit. Lead time fell from 18 days in P01 to 13 days in P08." },
    { name: "Corrective action", value: "82", target: "85 days", delta: "−3.5%", state: "Meets target", kind: "meets", copy: "Corrective-action lead time is within the reference limit and trending downward." },
    { name: "LL sharing", value: "76%", target: "80%", delta: "−5%", state: "At risk", kind: "risk", copy: "Lessons-learned sharing has room to improve against its reference level." }
  ],
  excellence: [
    { name: "CR OTD", value: "96%", target: "95%", delta: "+1%", state: "Meets target", kind: "meets", copy: "OTD rose 19% from P01 to P08, matching its P06 level." },
    { name: "CR lead time", value: "13 days", target: "14 days", delta: "−7.1%", state: "Meets target", kind: "meets", copy: "Corrective-response lead time is one day below the target limit." },
    { name: "R2O", value: "92%", target: "90%", delta: "+2%", state: "Meets target", kind: "meets", copy: "R2O performance is above its illustrative reference level." },
    { name: "7a", value: "94%", target: "90%", delta: "+4%", state: "Meets target", kind: "meets", copy: "The selected process measure is above the illustrative target." },
    { name: "7c", value: "91%", target: "90%", delta: "+1%", state: "Meets target", kind: "meets", copy: "The selected process measure is just above its illustrative target." }
  ]
};
const metricDefinitions = {
  quality: [
    "Proportion of delivered lots without recorded procurement-stage or post-procurement supplier discovery. Higher is better.",
    "Number of supplier-caused 7c nonconformities detected during procurement at source or incoming inspection.",
    "Number of supplier-caused 7c nonconformities detected during SE production or at the customer site.",
    "Monthly count of high-priority supplier-caused QIS cases classified as 7c because of severity or customer/business impact."
  ],
  ground: [
    "Average on-site days per SQE at supplier locations during the reporting month.",
    "Coverage of supplier visits for high-quality-risk suppliers planned for physical SQD presence.",
    "Coverage of source inspections for high-risk components, parts, or orders."
  ],
  prevention: [
    "Share of supplier process and product audits meeting the agreed effectiveness criteria.",
    "Time taken to establish clear QIS ownership after submission, averaged for QIS assigned during the period.",
    "Average time from QIS submission to corrective-action implementation for QIS closed in the period.",
    "Transfer of supplier-quality lessons learned across product lines and regions."
  ],
  excellence: [
    "Percentage of PPQs achieving conditional release on or before the target date.",
    "Average time from PPQ start to conditional release for PPQs reaching CR during the reporting period.",
    "Share of suppliers ready to order with required quality approval and qualification.",
    "Procurement-caused nonconformance cost, normalized by third-party purchase volume.",
    "Supplier-caused nonconformance cost, normalized by third-party purchase volume."
  ]
};

const selectedMetrics = { quality: 0, ground: 1, prevention: 0, excellence: 0 };
const visual = { target: true, rag: true, delta: true, forecast: false };
let analysisMode = "Trend";
let visibleData = data;
let chartData = data;
let timeView = "year";
let selectedMonthPeriodIndex = -1;
let selectedMonthDayCount = 0;
let lastQuestion = "";
const $ = (selector, root = document) => root.querySelector(selector);
const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

function activePeriods() {
  return periods.map((_, index) => index);
}

function reportPeriodLabel(periodIndex) {
  if ($('input[name="date-mode"]:checked').value === "Calendar") {
    return calendarMonthLabels[fiscalToCalendarMonth[periodIndex]];
  }
  return periods[periodIndex];
}

function periodLabel(periodIndex) {
  return timeView === "week" ? `Week ${periodIndex + 1}` : reportPeriodLabel(periodIndex);
}

function monthValueToPeriodIndex(value, dateMode = $('input[name="date-mode"]:checked').value) {
  if (dateMode === "Fiscal") return periods.indexOf(value);
  const calendarMonthIndex = calendarMonths.indexOf(value);
  return calendarMonthIndex < 0 ? -1 : (calendarMonthIndex + 3) % 12;
}

function selectedMonthCalendarDate(periodIndex) {
  const dateMode = $('input[name="date-mode"]:checked').value;
  const calendarMonth = fiscalToCalendarMonth[periodIndex];
  const year = Number($("#year").value) - (dateMode === "Fiscal" && periodIndex < 3 ? 1 : 0);
  return { year, month: calendarMonth };
}

function chartPeriods() {
  const month = $("#month").value;
  if (month !== "All") {
    selectedMonthPeriodIndex = monthValueToPeriodIndex(month);
    const { year, month: calendarMonth } = selectedMonthCalendarDate(selectedMonthPeriodIndex);
    selectedMonthDayCount = new Date(year, calendarMonth + 1, 0).getDate();
    timeView = "week";
    return Array.from({ length: Math.ceil(selectedMonthDayCount / 7) }, (_, index) => index);
  }
  selectedMonthPeriodIndex = -1;
  selectedMonthDayCount = 0;
  const quarter = $("#quarter").value;
  if (quarter !== "All") {
    timeView = "quarter";
    const quarterIndex = Number(quarter.slice(1)) - 1;
    return activePeriods().slice(quarterIndex * 3, quarterIndex * 3 + 3);
  }
  timeView = "year";
  return activePeriods();
}

function chartAxisLabel(periodIndex) {
  return periodLabel(periodIndex);
}

function periodIndexToMonthValue(periodIndex, dateMode) {
  return dateMode === "Fiscal"
    ? periods[periodIndex]
    : calendarMonths[fiscalToCalendarMonth[periodIndex]];
}

function syncMonthOptions() {
  const monthSelect = $("#month");
  const previousValue = monthSelect.value;
  const previousMode = $('input[name="date-mode"]:checked').value === "Fiscal" ? "Calendar" : "Fiscal";
  const previousPeriodIndex = previousValue === "All" ? -1 : monthValueToPeriodIndex(previousValue, previousMode);
  const dateMode = $('input[name="date-mode"]:checked').value;
  const options = dateMode === "Fiscal"
    ? periods.map(period => `<option value="${period}">${period}</option>`)
    : calendarMonths.map(month => `<option value="${month}">${month}</option>`);
  monthSelect.innerHTML = `<option value="All">Month</option>${options.join("")}`;
  monthSelect.value = previousPeriodIndex < 0 ? "All" : periodIndexToMonthValue(previousPeriodIndex, dateMode);
}

function isForecastPeriod(periodIndex) {
  if (timeView === "week") return selectedMonthPeriodIndex >= actualPeriodCount;
  return periodIndex >= actualPeriodCount;
}

function forecastStartPosition(labels) {
  return labels.findIndex(periodIndex => isForecastPeriod(periodIndex));
}

function latestActualPosition(labels) {
  for (let index = labels.length - 1; index >= 0; index -= 1) {
    if (!isForecastPeriod(labels[index])) return index;
  }
  return -1;
}

function appendForecastPoint(path, x, y, previousPoint) {
  if (path) return `${path} L${x},${y}`;
  if (!previousPoint) return `M${x},${y}`;
  return `M${previousPoint.x},${previousPoint.y} L${x},${y}`;
}

function chartSize(id, defaultWidth = 620, defaultHeight = 138) {
  const card = $(`#${id}`);
  return {
    width: Math.max(defaultWidth, card.clientWidth - 18 || defaultWidth),
    height: Math.max(defaultHeight, card.clientHeight - 16 || defaultHeight)
  };
}

function projectSeries(values, minimum = -Infinity, maximum = Infinity) {
  const actual = values.slice(0, actualPeriodCount);
  const recent = actual.slice(-4);
  const slope = recent.length > 1 ? (recent[recent.length - 1] - recent[0]) / (recent.length - 1) : 0;
  for (let index = actualPeriodCount; index < periods.length; index += 1) {
    actual.push(Math.max(minimum, Math.min(maximum, actual[actual.length - 1] + slope)));
  }
  return actual;
}

function filterVariation() {
  const parts = [];
  ["year", "product-line", "plant", "region", "country", "city", "quarter", "month"].forEach(id => {
    const control = $(`#${id}`);
    if (control.selectedIndex > 0) parts.push(`${id}:${control.value}`);
  });
  const dateMode = $('input[name="date-mode"]:checked').value;
  if (dateMode !== "Fiscal") parts.push(`date:${dateMode}`);
  const supplier = $("#supplier-search").value.trim().toLowerCase();
  if (supplier) parts.push(`supplier:${supplier}`);
  if (!parts.length) return 0;
  const hash = parts.join("|").split("").reduce((sum, character) => (sum * 31 + character.charCodeAt(0)) >>> 0, 7);
  return hash % 9 - 4;
}

function makeFilteredData() {
  const variation = filterVariation();
  const adjustment = {
    rate: variation * 0.014,
    discovery: variation * 2,
    post: variation,
    days: variation * 0.08,
    coverage: variation * 0.8,
    ownership: -variation * 0.18,
    corrective: -variation * 0.45,
    otd: variation * 0.7
  };
  const shifted = (values, delta, minimum, maximum, integer = false) => values.slice(0, actualPeriodCount).map(value => {
    const result = Math.max(minimum, Math.min(maximum, value + delta));
    return integer ? Math.round(result) : result;
  });
  const qualityRate = projectSeries(shifted(data.quality.rate, adjustment.rate, 99.2, 99.99), 99.2, 99.99);
  const groundCoverage = projectSeries(shifted(data.ground.coverage, adjustment.coverage, 10, 98), 10, 98);
  const crOtd = projectSeries(shifted(data.crOtd, adjustment.otd, 45, 99), 45, 99);
  const ownership = projectSeries(shifted(data.prevention.ownership, adjustment.ownership, 4, 30), 4, 30);
  const corrective = projectSeries(shifted(data.prevention.corrective, adjustment.corrective, 40, 100), 40, 100);
  const inspection = projectSeries(shifted(data.ground.coverage.map(value => Math.min(93, value + 13)), adjustment.coverage * 0.6, 25, 98), 25, 98);
  const audit = projectSeries(data.prevention.corrective.slice(0, actualPeriodCount).map(value => Math.max(50, Math.min(98, value + 6 + adjustment.coverage * 0.25))), 50, 98);
  const auditCount = projectSeries(data.prevention.auditCount.map(value => Math.max(1, Math.min(2, value + (variation > 2 ? 1 : variation < -2 ? -1 : 0)))), 1, 2);
  const sharing = projectSeries(data.prevention.ownership.slice(0, actualPeriodCount).map((value, index) => Math.max(45, Math.min(96, 94 - value + index * 0.5 + adjustment.coverage))), 45, 96);
  const r2o = projectSeries(data.crOtd.slice(0, actualPeriodCount).map(value => Math.max(50, Math.min(99, value - 2 + adjustment.otd * 0.3))), 50, 99);
  const discovery = projectSeries(shifted(data.quality.discovery, adjustment.discovery, 15, 170, true), 15, 170);
  const post = projectSeries(shifted(data.quality.post, adjustment.post, 5, 65, true), 5, 65);
  const escape = projectSeries(shifted(data.quality.escape, variation * 0.08, 0, 2, true), 0, 2).map(value => Math.round(value));
  const days = projectSeries(shifted(data.ground.days, adjustment.days, 0.5, 9.5), 0.5, 9.5);
  return {
    quality: { discovery, post, escape, rate: qualityRate },
    ground: { days, coverage: groundCoverage, riskVisit: projectSeries(shifted(data.ground.riskVisit, adjustment.coverage * 0.35, 2, 40), 2, 40), inspection },
    prevention: { ownership, corrective, audit, auditCount, sharing },
    crOtd,
    r2o,
    pov: Math.max(0.5, 5.7 + variation * 0.12 + adjustment.coverage * 0.03),
    suppliers: Math.max(200, 2040 + variation * 35 + adjustment.discovery * 4),
    ncc7c: Math.max(0.02, 0.29 + variation * 0.018 + adjustment.discovery * 0.001),
    ncc7a: Math.max(0.01, 0.17 + variation * 0.012 + adjustment.post * 0.002),
    notAsd: Math.max(4, Math.min(35, 18 - adjustment.coverage)),
    r2oOk: Math.max(35, Math.min(90, 74 + adjustment.coverage)),
    r2oNotOk: Math.max(5, Math.min(35, 18 - adjustment.coverage * 0.5))
  };
}

function dailyMetric(values, periodIndex, dayCount, amplitude, minimum, maximum, phase = 0) {
  const base = values[periodIndex];
  return Array.from({ length: dayCount }, (_, dayIndex) => {
    const position = dayIndex + phase;
    const variation = 0.55 * Math.sin(position * Math.PI * 2 / 7)
      + 0.3 * Math.sin(position * Math.PI * 2 / 17)
      + 0.15 * Math.cos(position * Math.PI * 2 / 29);
    return Math.max(minimum, Math.min(maximum, base + amplitude * variation));
  });
}

function distributeMonthlyCount(total, dayCount, phase = 0) {
  const counts = Array(dayCount).fill(0);
  const eventCount = Math.max(0, Math.round(total));
  for (let event = 0; event < eventCount; event += 1) {
    const dayIndex = (event * 7 + Math.floor(event / 4) * 3 + phase) % dayCount;
    counts[dayIndex] += 1;
  }
  return counts;
}

function makeDailyData(monthlyData, periodIndex, dayCount) {
  const daily = (values, amplitude, minimum, maximum, phase = 0) => dailyMetric(values, periodIndex, dayCount, amplitude, minimum, maximum, phase);
  return {
    ...monthlyData,
    quality: {
      ...monthlyData.quality,
      discovery: distributeMonthlyCount(monthlyData.quality.discovery[periodIndex], dayCount, 1),
      post: distributeMonthlyCount(monthlyData.quality.post[periodIndex], dayCount, 5),
      escape: distributeMonthlyCount(monthlyData.quality.escape[periodIndex], dayCount, 2),
      rate: daily(monthlyData.quality.rate, 0.055, 99.2, 99.99, 1)
    },
    ground: {
      ...monthlyData.ground,
      days: daily(monthlyData.ground.days, 0.45, 0.5, 9.5, 2),
      coverage: daily(monthlyData.ground.coverage, 3.5, 10, 98, 3),
      riskVisit: daily(monthlyData.ground.riskVisit, 2.5, 2, 40, 4),
      inspection: daily(monthlyData.ground.inspection, 3, 25, 98, 5)
    },
    prevention: {
      ...monthlyData.prevention,
      ownership: daily(monthlyData.prevention.ownership, 1.4, 4, 30, 2),
      corrective: daily(monthlyData.prevention.corrective, 3.5, 40, 100, 4),
      audit: daily(monthlyData.prevention.audit, 3, 50, 98, 5),
      auditCount: distributeMonthlyCount(monthlyData.prevention.auditCount[periodIndex], dayCount, 3),
      sharing: daily(monthlyData.prevention.sharing, 3, 45, 96, 6)
    },
    crOtd: daily(monthlyData.crOtd, 2.5, 45, 99, 3),
    r2o: daily(monthlyData.r2o, 2.5, 50, 99, 4)
  };
}

function makeWeeklyData(dailyData, dayCount) {
  const weekCount = Math.ceil(dayCount / 7);
  const aggregate = (values, sum = false) => Array.from({ length: weekCount }, (_, weekIndex) => {
    const week = values.slice(weekIndex * 7, Math.min((weekIndex + 1) * 7, dayCount));
    return sum ? week.reduce((total, value) => total + value, 0) : week.reduce((total, value) => total + value, 0) / week.length;
  });
  return {
    ...dailyData,
    quality: {
      ...dailyData.quality,
      discovery: aggregate(dailyData.quality.discovery, true),
      post: aggregate(dailyData.quality.post, true),
      escape: aggregate(dailyData.quality.escape, true),
      rate: aggregate(dailyData.quality.rate)
    },
    ground: {
      ...dailyData.ground,
      days: aggregate(dailyData.ground.days),
      coverage: aggregate(dailyData.ground.coverage),
      riskVisit: aggregate(dailyData.ground.riskVisit),
      inspection: aggregate(dailyData.ground.inspection)
    },
    prevention: {
      ...dailyData.prevention,
      ownership: aggregate(dailyData.prevention.ownership),
      corrective: aggregate(dailyData.prevention.corrective),
      audit: aggregate(dailyData.prevention.audit),
      auditCount: aggregate(dailyData.prevention.auditCount, true),
      sharing: aggregate(dailyData.prevention.sharing)
    },
    crOtd: aggregate(dailyData.crOtd),
    r2o: aggregate(dailyData.r2o)
  };
}

function chartLegend(items, width = 620, fontSize = 16.8) {
  const gap = 8;
  const itemWidths = items.map(item => Math.max(70, item.label.length * fontSize * 0.5 + 18));
  const total = itemWidths.reduce((sum, itemWidth) => sum + itemWidth, 0) + gap * (items.length - 1);
  const scale = Math.min(1, (width - 8) / total);
  let x = 4;
  return items.map((item, index) => {
    const markup = `<g class="chart-legend-item" data-series="${esc(item.key)}" role="button" tabindex="0" aria-pressed="false" aria-label="Highlight ${esc(item.label)}: ${esc(item.definition)}"><title>${esc(item.definition)}</title><circle cx="${x}" cy="10" r="5" fill="${item.color}"/><text class="legend-text" x="${x + 10}" y="15">${esc(item.label)}</text></g>`;
    x += itemWidths[index] * scale + gap * scale;
    return markup;
  }).join("");
}

function baseSvg(width, height, legend) {
  return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="group" aria-label="${esc(legend)}"><title>${esc(legend)}</title>`;
}

function toggleChartSeries(svg, seriesKey) {
  const activeSeries = svg.dataset.activeSeries === seriesKey ? "" : seriesKey;
  if (activeSeries) svg.dataset.activeSeries = activeSeries;
  else delete svg.dataset.activeSeries;
  svg.querySelectorAll(".chart-series").forEach(series => {
    const selected = series.dataset.series === activeSeries;
    series.classList.toggle("is-highlighted", Boolean(activeSeries) && selected);
    series.classList.toggle("is-muted", Boolean(activeSeries) && !selected);
  });
  svg.querySelectorAll(".chart-legend-item").forEach(item => {
    const selected = item.dataset.series === activeSeries;
    item.setAttribute("aria-pressed", String(Boolean(activeSeries) && selected));
    item.classList.toggle("is-dimmed", Boolean(activeSeries) && !selected);
  });
}

function ragColor(value, target, higherIsBetter) {
  const meetsTarget = higherIsBetter ? value >= target : value <= target;
  if (meetsTarget) return "#00bf41";
  const deviation = Math.abs(value - target) / Math.abs(target);
  return deviation <= 0.1 ? "#ff9a00" : "#ff3535";
}

function seriesRagColor(value, target, higherIsBetter, defaultColor, isLatestActual) {
  return visual.rag && isLatestActual ? ragColor(value, target, higherIsBetter) : defaultColor;
}

function makeQualityChart(labels) {
  const { width, height } = chartSize("quality-chart");
  const left = 36, top = height * 0.25, plotH = height * 0.55, targetMargin = 112, plotW = width - left - targetMargin;
  const step = plotW / labels.length, barW = Math.min(24, step * .55);
  const dailyPeak = timeView === "week" ? Math.max(...labels.map(index => chartData.quality.discovery[index] + chartData.quality.post[index])) : 180;
  const tickStep = timeView === "week" ? Math.max(5, Math.ceil(dailyPeak / 4 / 5) * 5) : 50;
  const max = timeView === "week" ? tickStep * 4 : 180;
  const ticks = timeView === "week" ? Array.from({ length: 5 }, (_, index) => index * tickStep) : [0, 50, 100, 150];
  const showForecast = visual.forecast;
  let svg = baseSvg(width, height, "Supplier discovery bars and no-escape rate trend");
  svg += chartLegend([
    { key: "procurement", label: "Procurement discovery", color: "#b45cf0", definition: "Number of supplier-caused 7c nonconformities detected during procurement, at source or incoming inspection." },
    { key: "post", label: "Post-procurement discovery", color: "#7800dd", definition: "Number of supplier-caused 7c nonconformities detected after procurement, during SE production or at the customer site." },
    { key: "escape", label: "Critical supplier escape", color: "#57009a", definition: "Monthly count of high-priority supplier-caused QIS cases classified as 7c because of severity or customer/business impact." },
    { key: "rate", label: "No-escape delivery rate", color: "#76e891", definition: "Proportion of delivered lots without a recorded procurement-stage or post-procurement supplier discovery. Higher is better." }
  ], width);
  const forecastPosition = forecastStartPosition(labels);
  const latestActual = latestActualPosition(labels);
  const forecastX = left + forecastPosition * step;
  const forecastWidth = labels.filter(isForecastPeriod).length;
  if (showForecast && forecastWidth) svg += `<rect x="${forecastX}" y="${top}" width="${forecastWidth * step}" height="${plotH}" fill="#f7f0ff"/><text class="forecast-caption" x="${forecastX + 5}" y="${top - 5}">Illustrative forecast</text>`;
  ticks.forEach(tick => {
    const y = top + plotH - tick / max * plotH;
    svg += `<line class="grid" x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}"/><text x="4" y="${y + 3}">${tick}</text>`;
  });
  let targetOverlay = "";
  if (visual.target) {
    const y = top + 17;
    const targetX = left + plotW + 6;
    targetOverlay = `<line class="target-line" x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}"/><rect x="${targetX}" y="${y - 11}" width="100" height="16" rx="5" fill="#dcffe4"/><text class="target-label" x="${targetX + 4}" y="${y}">99.70% target</text>`;
  }
  let actualRatePath = "", forecastRatePath = "", actualEscapePath = "", forecastEscapePath = "";
  labels.forEach((sourceIndex, index) => {
    const x = left + index * step + step / 2;
    const isForecast = isForecastPeriod(sourceIndex);
    const hasData = !isForecast || showForecast;
    if (hasData) {
      const first = chartData.quality.discovery[sourceIndex], second = chartData.quality.post[sourceIndex];
      const h1 = first / max * plotH, h2 = second / max * plotH;
      const style = isForecast ? `fill="#f3e7ff" stroke="#b45cf0" stroke-dasharray="3 2"` : `fill="#b45cf0"`;
      const style2 = isForecast ? `fill="#e8d1ff" stroke="#7800dd" stroke-dasharray="3 2"` : `fill="#7900df"`;
      const shownFirst = isForecast ? Math.round(first) : first;
      const shownSecond = isForecast ? Math.round(second) : second;
      svg += `<g class="chart-series" data-series="procurement"><rect x="${x - barW / 2}" y="${top + plotH - h1}" width="${barW}" height="${h1}" ${style}/><text class="bar-label ${isForecast ? "forecast-value" : ""}" text-anchor="middle" x="${x}" y="${top + plotH - h1 / 2 + 3}">${shownFirst}</text></g><g class="chart-series" data-series="post"><rect x="${x - barW / 2}" y="${top + plotH - h1 - h2}" width="${barW}" height="${h2}" ${style2}/><text class="bar-label ${isForecast ? "forecast-value" : ""}" text-anchor="middle" x="${x}" y="${top + plotH - h1 - h2 / 2 + 3}">${shownSecond}</text></g>`;
      const rate = chartData.quality.rate[sourceIndex], rateY = top + 17 + (99.7 - rate) * 45;
      const escape = chartData.quality.escape[sourceIndex], escapeY = top + 20 + (2 - escape) * 15;
      const rateColor = isForecast ? "#0bbf45" : seriesRagColor(rate, 99.7, true, "#0bbf45", index === latestActual);
      const escapeColor = isForecast ? "#57009a" : seriesRagColor(escape, 2, false, "#57009a", index === latestActual);
      if (isForecast) {
        const previousIndex = forecastPosition > 0 ? labels[forecastPosition - 1] : null;
        const previousX = forecastPosition > 0 ? left + (forecastPosition - 1) * step + step / 2 : null;
        const previousRate = previousIndex === null ? null : { x: previousX, y: top + 17 + (99.7 - chartData.quality.rate[previousIndex]) * 45 };
        forecastRatePath = appendForecastPoint(forecastRatePath, x, rateY, previousRate);
      }
      else actualRatePath += `${index === 0 || isForecastPeriod(labels[index - 1]) ? "M" : " L"}${x},${rateY}`;
      if (isForecast) {
        const previousIndex = forecastPosition > 0 ? labels[forecastPosition - 1] : null;
        const previousX = forecastPosition > 0 ? left + (forecastPosition - 1) * step + step / 2 : null;
        const previousEscape = previousIndex === null ? null : { x: previousX, y: top + 20 + (2 - chartData.quality.escape[previousIndex]) * 15 };
        forecastEscapePath = appendForecastPoint(forecastEscapePath, x, escapeY, previousEscape);
      }
      else actualEscapePath += `${index === 0 || isForecastPeriod(labels[index - 1]) ? "M" : " L"}${x},${escapeY}`;
      svg += `<g class="chart-series" data-series="rate"><title>${periodLabel(sourceIndex)}: no-escape delivery rate ${rate.toFixed(2)}%</title><circle cx="${x}" cy="${rateY}" r="3.5" fill="#fff" stroke="${rateColor}" stroke-width="1.5"/><text class="value-label" text-anchor="middle" x="${x}" y="${rateY - 6}">${rate.toFixed(2)}%</text></g><g class="chart-series" data-series="escape"><title>${periodLabel(sourceIndex)}: ${escape} critical supplier escape${escape === 1 ? "" : "s"}</title><circle cx="${x}" cy="${escapeY}" r="3.5" fill="#fff" stroke="${escapeColor}" stroke-width="1.5"/></g>`;
    }
    svg += `<text class="x-label" text-anchor="middle" x="${x}" y="${height - 5}">${periodLabel(sourceIndex)}</text>`;
  });
  if (actualRatePath) svg += `<path class="series-line chart-series" data-series="rate" d="${actualRatePath}" stroke="#20d850"/>`;
  if (forecastRatePath && showForecast) svg += `<path class="forecast-line chart-series" data-series="rate" d="${forecastRatePath}"/>`;
  if (actualEscapePath) svg += `<path class="series-line chart-series" data-series="escape" d="${actualEscapePath}" stroke="#57009a"/>`;
  if (forecastEscapePath && showForecast) svg += `<path class="forecast-line chart-series" data-series="escape" d="${forecastEscapePath}" stroke="#57009a"/>`;
  svg += targetOverlay;
  return svg + "</svg>";
}

function makeGroundChart(labels) {
  const { width, height } = chartSize("ground-chart");
  const left = 38, top = height * 0.25, plotH = height * 0.55, targetMargin = 112, plotW = width - left - targetMargin;
  const step = plotW / labels.length, barW = Math.min(25, step * .55);
  const showForecast = visual.forecast;
  let svg = baseSvg(width, height, "On-site supplier quality coverage and visit trend");
  svg += chartLegend([
    { key: "days", label: "SQE on-site days", color: "#79e68e", definition: "Average on-site days per SQE at supplier locations during the reporting month." },
    { key: "coverage", label: "C1 supplier visiting coverage", color: "#bd5df2", definition: "Coverage of supplier visits for high-quality-risk suppliers planned for physical SQD presence." },
    { key: "risk-visit", label: "High-risk supplier visit coverage", color: "#8700e5", definition: "Coverage of visits to suppliers with high quality risk, including the SUPERS measure." }
  ], width);
  const forecastPosition = forecastStartPosition(labels);
  const latestActual = latestActualPosition(labels);
  const forecastX = left + forecastPosition * step;
  const forecastWidth = labels.filter(isForecastPeriod).length;
  if (showForecast && forecastWidth) svg += `<rect x="${forecastX}" y="${top}" width="${forecastWidth * step}" height="${plotH}" fill="#f7f0ff"/>`;
  [0, 2, 4, 6, 8, 10].forEach(tick => {
    const y = top + plotH - tick / 10 * plotH;
    svg += `<line class="grid" x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}"/><text x="11" y="${y + 3}">${tick}</text>`;
  });
  let targetOverlay = "";
  if (visual.target) {
    const y = top + plotH - 7 / 10 * plotH;
    const targetX = left + plotW + 6;
    targetOverlay = `<line class="target-line" x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}"/><rect x="${targetX}" y="${y - 12}" width="100" height="16" rx="5" fill="#dcffe4"/><text class="target-label" x="${targetX + 4}" y="${y}">7 days target</text>`;
  }
  let coveragePath = "", riskPath = "", coverageForecastPath = "", riskForecastPath = "";
  labels.forEach((i, index) => {
    const x = left + index * step + step / 2;
    const isForecast = isForecastPeriod(i);
    const hasData = !isForecast || showForecast;
    if (hasData) {
      const val = chartData.ground.days[i], y = top + plotH - val / 10 * plotH;
      const barStyle = isForecast ? `fill="#e1f7e6" stroke="#75ce88" stroke-dasharray="3 2"` : `fill="#a5efb1"`;
      svg += `<g class="chart-series" data-series="days"><title>${periodLabel(i)}: ${val.toFixed(1)} on-site days</title><rect x="${x - barW / 2}" y="${y}" width="${barW}" height="${top + plotH - y}" ${barStyle}/></g>`;
      const cy = top + plotH - chartData.ground.coverage[i] / 100 * plotH;
      const ry = top + plotH - chartData.ground.riskVisit[i] / 35 * plotH;
      const coverageColor = isForecast ? "#c352ef" : seriesRagColor(chartData.ground.coverage[i], 100, true, "#c352ef", index === latestActual);
      const riskVisitColor = isForecast ? "#8700df" : seriesRagColor(chartData.ground.riskVisit[i], 90, true, "#8700df", index === latestActual);
      const dayLabelY = y - 4;
      let coverageLabelY = cy - 7;
      if (Math.abs(dayLabelY - coverageLabelY) < 14) coverageLabelY = cy + 13;
      if (isForecast) {
        const previousIndex = forecastPosition > 0 ? labels[forecastPosition - 1] : null;
        const previousX = forecastPosition > 0 ? left + (forecastPosition - 1) * step + step / 2 : null;
        const previousCoverage = previousIndex === null ? null : { x: previousX, y: top + plotH - chartData.ground.coverage[previousIndex] / 100 * plotH };
        const previousRisk = previousIndex === null ? null : { x: previousX, y: top + plotH - chartData.ground.riskVisit[previousIndex] / 35 * plotH };
        coverageForecastPath = appendForecastPoint(coverageForecastPath, x, cy, previousCoverage);
        riskForecastPath = appendForecastPoint(riskForecastPath, x, ry, previousRisk);
      } else {
        const startsActualSegment = index === 0 || isForecastPeriod(labels[index - 1]);
        coveragePath += `${startsActualSegment ? "M" : " L"}${x},${cy}`;
        riskPath += `${startsActualSegment ? "M" : " L"}${x},${ry}`;
      }
      svg += `<g class="chart-series" data-series="coverage"><title>${periodLabel(i)}: C1 visit coverage ${chartData.ground.coverage[i].toFixed(0)}%</title><circle cx="${x}" cy="${cy}" r="3.5" fill="#fff" stroke="${coverageColor}" stroke-width="1.5"/><text class="value-label" text-anchor="middle" x="${x}" y="${coverageLabelY}">${chartData.ground.coverage[i].toFixed(0)}%</text></g><g class="chart-series" data-series="risk-visit"><title>${periodLabel(i)}: high-risk supplier visit coverage ${chartData.ground.riskVisit[i].toFixed(0)}%</title><circle cx="${x}" cy="${ry}" r="3.5" fill="#fff" stroke="${riskVisitColor}" stroke-width="1.5"/><text class="value-label" text-anchor="middle" x="${x + 11}" y="${ry + 18}">${chartData.ground.riskVisit[i].toFixed(0)}%</text></g>`;
      svg += `<g class="chart-series" data-series="days"><text class="value-label" text-anchor="middle" x="${x - 10}" y="${dayLabelY}">${val.toFixed(1)}</text></g>`;
    }
    svg += `<text class="x-label" text-anchor="middle" x="${x}" y="${height - 5}">${periodLabel(i)}</text>`;
  });
  if (coveragePath) svg += `<path class="series-line chart-series" data-series="coverage" d="${coveragePath}" stroke="#c352ef"/>`;
  if (riskPath) svg += `<path class="series-line chart-series" data-series="risk-visit" d="${riskPath}" stroke="#8700df"/>`;
  if (showForecast && coverageForecastPath) svg += `<path class="forecast-line chart-series" data-series="coverage" d="${coverageForecastPath}" stroke="#c352ef"/>`;
  if (showForecast && riskForecastPath) svg += `<path class="forecast-line chart-series" data-series="risk-visit" d="${riskForecastPath}" stroke="#8700df"/>`;
  svg += targetOverlay;
  return svg + "</svg>";
}

function makePreventionChart(labels) {
  const { width, height } = chartSize("prevention-chart");
  const left = 39, top = height * 0.25, plotH = height * 0.55, targetMargin = 112, plotW = width - left - targetMargin;
  const step = plotW / labels.length;
  const showForecast = visual.forecast;
  let svg = baseSvg(width, height, "QIS ownership and corrective action lead time");
  svg += chartLegend([
    { key: "ownership", label: "QIS owner assignment lead time", color: "#8000e0", definition: "Measures the time taken to establish clear ownership after a QIS is submitted; averaged over QIS assigned in the reporting month." },
    { key: "corrective", label: "QIS corrective action lead time", color: "#00bec9", definition: "Average time from QIS submission until corrective action implementation, for QIS closed in the reporting period." },
    { key: "audit", label: "Supplier process audits", color: "#ff9d00", definition: "Number of supplier process or product audits completed during serial production in the reporting period." }
  ], width);
  const forecastPosition = forecastStartPosition(labels);
  const latestActual = latestActualPosition(labels);
  const forecastX = left + forecastPosition * step;
  const forecastWidth = labels.filter(isForecastPeriod).length;
  if (showForecast && forecastWidth) svg += `<rect x="${forecastX}" y="${top}" width="${forecastWidth * step}" height="${plotH}" fill="#f7f0ff"/>`;
  [0, 5, 10, 15, 20].forEach(tick => {
    const y = top + plotH - tick / 22 * plotH;
    svg += `<line class="grid" x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}"/><text x="10" y="${y + 3}">${tick}</text>`;
  });
  let targetOverlay = "";
  if (visual.target) {
    const y85 = top + plotH - 85 / 100 * plotH;
    const y14 = top + plotH - 14 / 22 * plotH;
    const targetX = left + plotW + 6;
    targetOverlay = `<line class="target-line" x1="${left}" y1="${y85}" x2="${left + plotW}" y2="${y85}" stroke="#00bdc9"/><rect x="${targetX}" y="${y85 - 11}" width="100" height="15" rx="5" fill="#d9fbff"/><text class="target-label" x="${targetX + 4}" y="${y85}">85 days target</text>`;
    targetOverlay += `<line class="target-line" x1="${left}" y1="${y14}" x2="${left + plotW}" y2="${y14}" stroke="#bd59ec" stroke-dasharray="4 3"/><rect x="${targetX}" y="${y14 - 11}" width="100" height="15" rx="5" fill="#f3e5ff"/><text class="target-label" fill="#7020a2" x="${targetX + 4}" y="${y14}">14 days target</text>`;
  }
  let ownerPath = "", correctivePath = "", ownerForecastPath = "", correctiveForecastPath = "";
  labels.forEach((i, index) => {
    const x = left + index * step + step / 2;
    const isForecast = isForecastPeriod(i);
    const hasData = !isForecast || showForecast;
    if (hasData) {
      const ownY = top + plotH - chartData.prevention.ownership[i] / 22 * plotH;
      const corrY = top + plotH - chartData.prevention.corrective[i] / 100 * plotH;
      const ownerColor = isForecast ? "#8000e0" : seriesRagColor(chartData.prevention.ownership[i], 14, false, "#8000e0", index === latestActual);
      const correctiveColor = isForecast ? "#00bec9" : seriesRagColor(chartData.prevention.corrective[i], 85, false, "#00bec9", index === latestActual);
      const auditCount = chartData.prevention.auditCount[i];
      const auditHeight = auditCount / 3 * plotH;
      const auditY = top + plotH - auditHeight;
      const auditWidth = Math.min(15, step * 0.25);
      svg += `<g class="chart-series" data-series="audit"><title>${periodLabel(i)}: ${auditCount} supplier process audit${auditCount === 1 ? "" : "s"}</title><rect x="${x - auditWidth / 2}" y="${auditY}" width="${auditWidth}" height="${auditHeight}" fill="${isForecast ? "#ffedcf" : "#ffd27a"}" stroke="#f09a00" ${isForecast ? 'stroke-dasharray="3 2"' : ""}/><text class="value-label audit-label" text-anchor="middle" x="${x}" y="${auditY - 4}">${auditCount}</text></g>`;
      if (isForecast) {
        const previousIndex = forecastPosition > 0 ? labels[forecastPosition - 1] : null;
        const previousX = forecastPosition > 0 ? left + (forecastPosition - 1) * step + step / 2 : null;
        const previousOwner = previousIndex === null ? null : { x: previousX, y: top + plotH - chartData.prevention.ownership[previousIndex] / 22 * plotH };
        const previousCorrective = previousIndex === null ? null : { x: previousX, y: top + plotH - chartData.prevention.corrective[previousIndex] / 100 * plotH };
        ownerForecastPath = appendForecastPoint(ownerForecastPath, x, ownY, previousOwner);
        correctiveForecastPath = appendForecastPoint(correctiveForecastPath, x, corrY, previousCorrective);
      } else {
        const startsActualSegment = index === 0 || isForecastPeriod(labels[index - 1]);
        ownerPath += `${startsActualSegment ? "M" : " L"}${x},${ownY}`;
        correctivePath += `${startsActualSegment ? "M" : " L"}${x},${corrY}`;
      }
      svg += `<g class="chart-series" data-series="ownership"><title>${periodLabel(i)}: QIS owner assignment lead time ${chartData.prevention.ownership[i].toFixed(0)} days</title><circle cx="${x}" cy="${ownY}" r="3.5" fill="#fff" stroke="${ownerColor}" stroke-width="1.5"/><text class="value-label" text-anchor="middle" x="${x}" y="${ownY + 13}">${chartData.prevention.ownership[i].toFixed(0)}</text></g><g class="chart-series" data-series="corrective"><title>${periodLabel(i)}: corrective action lead time ${chartData.prevention.corrective[i].toFixed(0)} days</title><circle cx="${x}" cy="${corrY}" r="3.5" fill="#fff" stroke="${correctiveColor}" stroke-width="1.5"/><text class="value-label" text-anchor="middle" x="${x}" y="${corrY - 6}">${chartData.prevention.corrective[i].toFixed(0)}</text></g>`;
    }
    svg += `<text class="x-label" text-anchor="middle" x="${x}" y="${height - 5}">${periodLabel(i)}</text>`;
  });
  if (correctivePath) svg += `<path class="series-line chart-series" data-series="corrective" d="${correctivePath}" stroke="#00bec9"/>`;
  if (ownerPath) svg += `<path class="series-line chart-series" data-series="ownership" d="${ownerPath}" stroke="#8000e0"/>`;
  if (showForecast && correctiveForecastPath) svg += `<path class="forecast-line chart-series" data-series="corrective" d="${correctiveForecastPath}" stroke="#00bec9"/>`;
  if (showForecast && ownerForecastPath) svg += `<path class="forecast-line chart-series" data-series="ownership" d="${ownerForecastPath}" stroke="#8000e0"/>`;
  svg += targetOverlay;
  return svg + "</svg>";
}

function makeDisciplineChart() {
  let svg = baseSvg(270, 142, "Supplier process performance snapshot");
  svg += chartLegend([
    { key: "not-asd", label: "Not in ASD", color: "#ff5d52", definition: "Share of suppliers that are not in the approved supplier database." },
    { key: "r2o-not-ok", label: "R2O: Not OK", color: "#ffbd00", definition: "Share of suppliers not ready to order under the defined quality qualification requirements." },
    { key: "r2o-ok", label: "R2O: OK", color: "#80e89a", definition: "Share of suppliers ready to order with required quality approval and qualification." }
  ], 270, 12);
  [0, 50, 100].forEach(t => { const y = 116 - t * .72; svg += `<line class="grid" x1="30" y1="${y}" x2="254" y2="${y}"/><text x="2" y="${y + 3}">${t}%</text>`; });
  const notAsd = Math.round(visibleData.notAsd);
  const r2oNotOk = Math.round(visibleData.r2oNotOk);
  const r2oOk = 100 - notAsd - r2oNotOk;
  const ifaNotAsd = Math.min(45, notAsd + 11);
  const ifaNotOk = Math.min(35, r2oNotOk + 7);
  const ifaOk = 100 - ifaNotAsd - ifaNotOk;
  svg += `<text x="45" y="36" class="legend-text">POV Total</text><text x="45" y="52" class="value-label">${visibleData.pov.toFixed(2)}bn</text><text text-anchor="end" x="264" y="36" class="legend-text">Suppliers</text><text text-anchor="end" x="264" y="52" class="value-label">${(visibleData.suppliers / 1000).toFixed(2)}K</text>`;
  const bars = [{ x: 82, segments: [[notAsd, "#ff6d61", `${notAsd}%`], [r2oNotOk, "#ffbd00", `${r2oNotOk}%`], [r2oOk, "#8ceca1", `${r2oOk}%`]], label: "POV" }, { x: 156, segments: [[ifaNotAsd, "#ff6d61", `${ifaNotAsd}%`], [ifaNotOk, "#ffbd00", `${ifaNotOk}%`], [ifaOk, "#8ceca1", `${ifaOk}%`]], label: "Supplier IFA" }];
  bars.forEach(bar => {
    let y = 116;
    bar.segments.forEach(([percent, color, label], index) => {
      const h = percent * .72, seriesKey = ["not-asd", "r2o-not-ok", "r2o-ok"][index];
      y -= h;
      svg += `<g class="chart-series" data-series="${seriesKey}"><rect x="${bar.x}" y="${y}" width="33" height="${h}" fill="${color}"/><text class="value-label" text-anchor="middle" x="${bar.x + 16}" y="${y + h / 2 + 3}">${label}</text></g>`;
    });
    svg += `<text class="x-label" text-anchor="middle" x="${bar.x + 16}" y="132">${bar.label}</text>`;
  });
  return svg + "</svg>";
}

function makeLeadtimeChart(labels) {
  const { width, height } = chartSize("leadtime-chart", 300, 142);
  const compactPeriodLabels = timeView !== "week" && labels.length > 8 && width < 440;
  const left = 28, top = height * 0.22, plotH = height * 0.56 - (compactPeriodLabels ? 16 : 0), targetMargin = 108, rightAxisMargin = 34;
  const plotW = width - left - targetMargin - rightAxisMargin;
  const step = plotW / labels.length, barWidth = Math.min(12, step * 0.55);
  let svg = baseSvg(width, height, "PPQ CR OTD rate and lead time by period");
  svg += chartLegend([
    { key: "lead-time", label: "PPQ CR lead time", color: "#80e89a", definition: "Average time from PPQ start to conditional release for PPQs reaching CR during the reporting period." },
    { key: "otd", label: "PPQ CR OTD rate", color: "#00bec9", definition: "Percentage of PPQs achieving conditional release on or before the target date." }
  ], width, 13.2);
  [0, 150, 300, 450].forEach(tick => {
    const y = top + plotH - tick / 450 * plotH;
    svg += `<line class="grid" x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}"/><text x="1" y="${y + 3}">${tick}</text>`;
  });
  [0, 50, 100].forEach(tick => {
    const y = top + plotH - tick / 100 * plotH;
    svg += `<text text-anchor="start" x="${left + plotW + targetMargin + 4}" y="${y + 3}">${tick}%</text>`;
  });
  const forecastPosition = forecastStartPosition(labels);
  const latestActual = latestActualPosition(labels);
  const forecastWidth = labels.filter(isForecastPeriod).length;
  if (visual.forecast && forecastWidth) {
    svg += `<rect x="${left + forecastPosition * step}" y="${top}" width="${forecastWidth * step}" height="${plotH}" fill="#f7f0ff"/>`;
  }
  let actualOtdPath = "", forecastOtdPath = "";
  labels.forEach((periodIndex, index) => {
    const x = left + index * step + step / 2;
    const isForecast = isForecastPeriod(periodIndex);
    if (!isForecast || visual.forecast) {
      const leadTime = Math.round(chartData.prevention.corrective[periodIndex] * 4.1);
      const otd = chartData.crOtd[periodIndex];
      const leadY = top + plotH - leadTime / 450 * plotH;
      const otdY = top + plotH - otd / 100 * plotH;
      const otdColor = isForecast ? "#00bec9" : seriesRagColor(otd, 95, true, "#00bec9", index === latestActual);
      const forecastStyle = isForecast ? 'fill="#e1f7e6" stroke="#75ce88" stroke-dasharray="3 2"' : 'fill="#9aeaa8"';
      svg += `<g class="chart-series" data-series="lead-time"><title>${periodLabel(periodIndex)}: ${leadTime} days lead time</title><rect x="${x - barWidth / 2}" y="${leadY}" width="${barWidth}" height="${top + plotH - leadY}" ${forecastStyle}/></g><g class="chart-series" data-series="otd"><title>${periodLabel(periodIndex)}: CR OTD ${otd.toFixed(0)}%</title><circle cx="${x}" cy="${otdY}" r="3" fill="#fff" stroke="${otdColor}" stroke-width="1.5"/></g>`;
      if (isForecast) {
        const previousIndex = forecastPosition > 0 ? labels[forecastPosition - 1] : null;
        const previousX = forecastPosition > 0 ? left + (forecastPosition - 1) * step + step / 2 : null;
        const previousOtd = previousIndex === null ? null : { x: previousX, y: top + plotH - chartData.crOtd[previousIndex] / 100 * plotH };
        forecastOtdPath = appendForecastPoint(forecastOtdPath, x, otdY, previousOtd);
      } else {
        actualOtdPath += `${index === 0 || isForecastPeriod(labels[index - 1]) ? "M" : " L"}${x},${otdY}`;
      }
    }
    const labelY = height - 6 - (compactPeriodLabels && index % 2 ? 18 : 0);
    svg += `<text class="x-label" text-anchor="middle" x="${x}" y="${labelY}">${esc(chartAxisLabel(periodIndex))}</text>`;
  });
  if (actualOtdPath) svg += `<path class="series-line chart-series" data-series="otd" d="${actualOtdPath}" stroke="#00bec9"/>`;
  if (visual.forecast && forecastOtdPath) svg += `<path class="forecast-line chart-series" data-series="otd" d="${forecastOtdPath}" stroke="#00bec9"/>`;
  if (visual.target) {
    const leadTargetY = top + plotH - 300 / 450 * plotH;
    const otdTargetY = top + plotH - 95 / 100 * plotH;
    const targetX = left + plotW + 6;
    svg += `<line class="target-line" x1="${left}" y1="${leadTargetY}" x2="${left + plotW}" y2="${leadTargetY}" stroke="#12d652"/><rect x="${targetX}" y="${leadTargetY - 11}" width="100" height="15" rx="5" fill="#dcffe4"/><text class="target-label" x="${targetX + 4}" y="${leadTargetY}">300 days target</text>`;
    svg += `<line class="target-line" x1="${left}" y1="${otdTargetY}" x2="${left + plotW}" y2="${otdTargetY}" stroke="#00bdc9"/><rect x="${targetX}" y="${otdTargetY - 11}" width="100" height="15" rx="5" fill="#d9fbff"/><text class="target-label" x="${targetX + 4}" y="${otdTargetY}">95% OTD target</text>`;
  }
  return svg + "</svg>";
}

function makeNccChart() {
  let svg = baseSvg(180, 142, "Cumulative net non-conformance cost");
  svg += `<text x="7" y="14" class="legend-text">Cumulative Net NCC_Euro<title>Supplier-caused and procurement-caused nonconformance cost, normalized by third-party purchase volume.</title></text><line class="grid" x1="28" y1="108" x2="173" y2="108"/><line class="grid" x1="28" y1="70" x2="173" y2="70"/><line class="grid" x1="28" y1="32" x2="173" y2="32"/><text x="1" y="111">€0.0M</text><text x="1" y="73">€0.2M</text><text x="1" y="35">€0.4M</text>`;
  const barHeight7c = visibleData.ncc7c / 0.42 * 76;
  const barHeight7a = visibleData.ncc7a / 0.42 * 76;
  svg += `<rect x="51" y="${108 - barHeight7c}" width="39" height="${barHeight7c}" fill="#35b8e4"/><rect x="112" y="${108 - barHeight7a}" width="39" height="${barHeight7a}" fill="#35b8e4"/><text text-anchor="middle" class="value-label" x="70" y="${103 - barHeight7c}">€${visibleData.ncc7c.toFixed(2)}M</text><text text-anchor="middle" class="value-label" x="131" y="${103 - barHeight7a}">€${visibleData.ncc7a.toFixed(2)}M</text><text text-anchor="middle" class="x-label" x="70" y="130">7c Supplier</text><text text-anchor="middle" class="x-label" x="131" y="130">7a Purch.</text>`;
  return svg + "</svg>";
}

function metricValueFrom(source, key, index, periodIndex) {
  if (key === "quality") return [source.quality.rate[periodIndex], source.quality.discovery[periodIndex], source.quality.post[periodIndex], source.quality.escape[periodIndex]][index];
  if (key === "ground") return [source.ground.days[periodIndex], source.ground.coverage[periodIndex], source.ground.inspection[periodIndex]][index];
  if (key === "prevention") return [source.prevention.audit[periodIndex], source.prevention.ownership[periodIndex], source.prevention.corrective[periodIndex], source.prevention.sharing[periodIndex]][index];
  return [source.crOtd[periodIndex], source.prevention.corrective[periodIndex] * 0.16, source.r2o[periodIndex], source.prevention.audit[periodIndex], source.prevention.sharing[periodIndex]][index];
}

function metricValue(key, index, periodIndex) {
  return metricValueFrom(visibleData, key, index, periodIndex);
}

function metricTarget(key, index) {
  const targets = {
    quality: [99.7, 95, 18, 2],
    ground: [7, 100, 90],
    prevention: [90, 14, 85, 80],
    excellence: [95, 14, 90, 90, 90]
  };
  return targets[key][index];
}

function metricIsHigherBetter(key, index) {
  return !((key === "quality" && index === 3) || (key === "prevention" && (index === 1 || index === 2)) || (key === "excellence" && index === 1));
}

function formatMetric(key, index, value) {
  if ((key === "quality" && index === 0) || (key === "ground" && index > 0) || (key === "prevention" && (index === 0 || index === 3)) || (key === "excellence" && index !== 1)) {
    return `${value.toFixed(key === "quality" && index === 0 ? 2 : 0)}%`;
  }
  if (key === "ground" && index === 0) return `${value.toFixed(1)} days`;
  if (key === "quality" && index === 3) return `${value.toFixed(0)} per month`;
  if ((key === "prevention" && (index === 1 || index === 2)) || (key === "excellence" && index === 1)) return `${value.toFixed(0)} days`;
  return value.toFixed(0);
}

function metricStatus(key, index, value) {
  const target = metricTarget(key, index);
  const higherBetter = metricIsHigherBetter(key, index);
  const meets = higherBetter ? value >= target : value <= target;
  const gap = Math.abs(value - target) / Math.max(Math.abs(target), 1);
  return meets ? { text: "Meets target", kind: "meets" } : gap <= 0.06 ? { text: "At risk", kind: "risk" } : { text: "Misses target", kind: "misses" };
}

function reportPeriodIndex() {
  const month = $("#month").value;
  if (month !== "All") return monthValueToPeriodIndex(month);
  const quarter = $("#quarter").value;
  if (quarter !== "All") return activePeriods()[Number(quarter.slice(1)) * 3 - 1];
  return actualPeriodCount - 1;
}

function formatTrendMetric(key, index, value) {
  if (timeView === "week" && key === "quality" && index === 3) {
    const count = Math.round(value);
    return `${count} escape${count === 1 ? "" : "s"}`;
  }
  return formatMetric(key, index, value);
}

function trendSummary(key, selectedIndex, selected) {
  const displayedPeriods = chartPeriods();
  const samplePeriods = timeView === "week" ? displayedPeriods : displayedPeriods.filter(periodIndex => !isForecastPeriod(periodIndex));
  const values = samplePeriods.map(periodIndex => timeView === "week"
    ? metricValueFrom(chartData, key, selectedIndex, periodIndex)
    : metricValue(key, selectedIndex, periodIndex));
  if (!values.length) return "No actual periods in this selection. Enable the forecast overlay to view projections.";

  const first = values[0], latest = values[values.length - 1];
  const start = timeView === "week" ? periodLabel(samplePeriods[0]) : reportPeriodLabel(samplePeriods[0]);
  const end = timeView === "week" ? periodLabel(samplePeriods[samplePeriods.length - 1]) : reportPeriodLabel(samplePeriods[samplePeriods.length - 1]);
  const difference = latest - first;
  const threshold = key === "quality" && selectedIndex === 0
    ? timeView === "week" ? 0.02 : 0.005
    : Math.max(0.01, Math.abs(metricTarget(key, selectedIndex)) * 0.005);
  const movement = Math.abs(difference) <= threshold
    ? `remained broadly stable around ${formatTrendMetric(key, selectedIndex, latest)}`
    : `${difference > 0 ? "rose" : "fell"} from ${formatTrendMetric(key, selectedIndex, first)} to ${formatTrendMetric(key, selectedIndex, latest)}`;
  const range = timeView === "week" ? `Across the selected month (${start}–${end})` : `From ${start} to ${end}`;
  return `${range}, ${selected.name} ${movement}. Latest: ${formatTrendMetric(key, selectedIndex, latest)}; target: ${selected.target}.`;
}

function buildInsight(key, items, periodIndex) {
  const selectedIndex = selectedMetrics[key];
  const selected = items[selectedIndex];
  const value = metricValue(key, selectedIndex, periodIndex);
  const target = metricTarget(key, selectedIndex);
  const status = metricStatus(key, selectedIndex, value);
  const higherBetter = metricIsHigherBetter(key, selectedIndex);
  const deltaValue = ((value - target) / Math.max(Math.abs(target), 1)) * 100 * (higherBetter ? 1 : -1);
  const delta = `${deltaValue > 0 ? "+" : deltaValue < 0 ? "−" : ""}${Math.abs(deltaValue).toFixed(key === "quality" && selectedIndex === 0 ? 2 : 0)}%`;
  const container = $(`#${key}-insight`);
  const buttons = items.map((item, index) => `<button type="button" data-metric="${key}" data-index="${index}" data-tooltip="${esc(metricDefinitions[key][index])}" aria-pressed="${index === selectedIndex}">${esc(item.name)}</button>`).join("");
  const year = $("#year").value.slice(-2);

  if (analysisMode === "Forecast") {
    const forecast9 = metricValue(key, selectedIndex, 8);
    const forecast12 = metricValue(key, selectedIndex, 11);
    const forecastStatus = metricStatus(key, selectedIndex, forecast12);
    const forecastCopy = `Projection: P09 ${formatMetric(key, selectedIndex, forecast9)}; FY${year} end ${formatMetric(key, selectedIndex, forecast12)} versus target ${selected.target}.`;
    container.innerHTML = `<div class="metric-selectors">${buttons}<span class="simulated-badge">SIMULATED</span></div><div class="forecast-comparison"><div><span>P09 forecast</span><strong>${esc(formatMetric(key, selectedIndex, forecast9))}</strong></div><i aria-hidden="true"></i><div class="forecast-result"><div><span>FY${esc(year)}-end YTD forecast</span><strong>${esc(formatMetric(key, selectedIndex, forecast12))}</strong></div><b class="forecast-check ${forecastStatus.kind}" aria-label="${esc(forecastStatus.text)}">${visual.rag ? forecastStatus.kind === "meets" ? "✓" : "!" : ""}</b></div></div><p class="insight-copy">${esc(forecastCopy)}</p>`;
    return;
  }

  const period = reportPeriodLabel(periodIndex);
  const copy = trendSummary(key, selectedIndex, selected);
  container.innerHTML = `<div class="metric-selectors">${buttons}<span class="period-tag">${esc(period)}</span></div><div class="metric-line"><span class="primary-value">${esc(formatMetric(key, selectedIndex, value))}</span><span class="versus">vs ${esc(selected.target)}</span>${visual.delta ? `<span class="delta">${esc(delta)}</span>` : ""}<span class="rag-state ${visual.rag ? status.kind : ""}">${visual.rag ? esc(status.text) : ""}</span></div><p class="insight-copy">${esc(copy)}</p>`;
}

function renderPrescriptivePanel() {
  const period = reportPeriodLabel(reportPeriodIndex());
  const supplier = $("#supplier-search").value.trim() || "Supplier A";
  $("#action-period").textContent = `${period} · SIMULATED`;
  $("#recommended-actions").innerHTML = [
    { severity: "High", title: "Investigate rising NCC", copy: `Review the filtered NCC sample (€${visibleData.ncc7c.toFixed(2)}M) and prioritize the largest cost contributors.` },
    { severity: "Medium", title: "Follow up on a critical escape", copy: `${supplier} (illustrative): verify containment and check for repeat defects.` },
    { severity: "Medium", title: "Verify QIS corrective actions", copy: `Review the ${visibleData.prevention.ownership[reportPeriodIndex()].toFixed(0)}-day ownership lead time and confirm evidence before closure.` }
  ].map((action, index) => `<li><span class="severity ${action.severity.toLowerCase()}">${action.severity}</span><div><strong>${index + 1}. ${esc(action.title)}</strong><p>${esc(action.copy)}</p></div></li>`).join("");
  const productLine = $("#product-line").value === "All" ? "All product lines" : $("#product-line").value;
  const scope = [`FY${$("#year").value}`, period, productLine, $("#region").value === "All" ? "All regions" : $("#region").value];
  $("#assistant-scope").textContent = `Scope: ${scope.join(" · ")} · Current filters · Synthetic demo`;
  if (!lastQuestion) {
    $("#prompt-preview").textContent = "What should I prioritize this month?";
    $("#ai-response").textContent = `Start with ${$("#supplier-search").value.trim() || "Supplier A"} containment check. Then review ${period} NCC drivers and verify QIS action effectiveness.`;
  }
}

function render() {
  visibleData = makeFilteredData();
  const labels = chartPeriods();
  chartData = timeView === "week"
    ? makeWeeklyData(makeDailyData(visibleData, selectedMonthPeriodIndex, selectedMonthDayCount), selectedMonthDayCount)
    : visibleData;
  $("#quality-chart").innerHTML = makeQualityChart(labels);
  $("#ground-chart").innerHTML = makeGroundChart(labels);
  $("#prevention-chart").innerHTML = makePreventionChart(labels);
  $("#discipline-chart").innerHTML = makeDisciplineChart();
  $("#leadtime-chart").innerHTML = makeLeadtimeChart(labels);
  $("#ncc-chart").innerHTML = makeNccChart();
  const periodIndex = reportPeriodIndex();
  buildInsight("quality", metrics.quality, periodIndex);
  buildInsight("ground", metrics.ground, periodIndex);
  buildInsight("prevention", metrics.prevention, periodIndex);
  buildInsight("excellence", metrics.excellence, periodIndex);
  const showActions = analysisMode === "Prescriptive AI";
  $("#insight-stack").hidden = showActions;
  $("#prescriptive-panel").hidden = !showActions;
  if (showActions) renderPrescriptivePanel();
  const modeSelect = $('input[name="date-mode"]:checked').value;
  const values = [
    `Date: ${modeSelect} year ${$("#year").value}`,
    `Product line: ${$("#product-line").value === "All" ? "All" : $("#product-line").value}`,
    `Plant: ${$("#plant").value}`,
    `Region: ${$("#region").value}`,
    `Country: ${$("#country").value}`,
    `City: ${$("#city").value}`,
    $("#quarter").value !== "All" ? `Quarter: ${$("#quarter").value}` : null,
    $("#month").value !== "All" ? `Month: ${$("#month").value}` : null,
    $("#supplier-search").value.trim() ? `Supplier: ${$("#supplier-search").value.trim()}` : null
  ].filter(Boolean);
  $("#filter-summary").innerHTML = `<strong>Selected filters</strong>&nbsp;&nbsp; | &nbsp;${values.map(esc).join("&nbsp;&nbsp; · &nbsp;&nbsp;")}`;
}

function renderSupplierSuggestions(query) {
  const list = $("#supplier-suggestions");
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    list.hidden = true;
    $("#supplier-search").setAttribute("aria-expanded", "false");
    return;
  }
  const matches = supplierDirectory.filter(supplier =>
    supplier.name.toLowerCase().startsWith(normalized) ||
    supplier.ifa.toLowerCase().replace(/^ifa\s*/, "").startsWith(normalized.replace(/^ifa\s*/, ""))
  ).slice(0, 6);
  const suggestionButtons = matches.map(supplier => `<button type="button" class="supplier-option" role="option" data-supplier="${esc(supplier.name)}"><span>${esc(supplier.name)}</span><small>${esc(supplier.ifa)}</small></button>`).join("");
  list.innerHTML = matches.length
    ? suggestionButtons
    : `<p class="no-supplier-match">No matching sample supplier. You can still search this name or IFA.</p>`;
  list.hidden = false;
  $("#supplier-search").setAttribute("aria-expanded", "true");
}

document.addEventListener("change", event => {
  if (event.target.matches("[data-visual]")) visual[event.target.dataset.visual] = event.target.checked;
  if (event.target.name === "date-mode") syncMonthOptions();
  if (event.target.id === "quarter" && event.target.value !== "All") $("#month").value = "All";
  if (event.target.id === "month" && event.target.value !== "All") $("#quarter").value = "All";
  render();
});
document.addEventListener("input", event => {
  if (event.target.id === "supplier-search") {
    render();
    renderSupplierSuggestions(event.target.value);
  }
});
document.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const legendItem = event.target.closest(".chart-legend-item[data-series]");
  if (!legendItem) return;
  event.preventDefault();
  toggleChartSeries(legendItem.closest("svg"), legendItem.dataset.series);
});
document.addEventListener("click", event => {
  const supplierOption = event.target.closest("[data-supplier]");
  if (supplierOption) {
    const supplier = supplierDirectory.find(item => item.name === supplierOption.dataset.supplier);
    if (supplier) {
      $("#supplier-search").value = `${supplier.name} (${supplier.ifa})`;
      $("#supplier-suggestions").hidden = true;
      $("#supplier-search").setAttribute("aria-expanded", "false");
      render();
    }
    return;
  }
  const legendItem = event.target.closest(".chart-legend-item[data-series]");
  if (legendItem) {
    toggleChartSeries(legendItem.closest("svg"), legendItem.dataset.series);
    return;
  }
  const metricButton = event.target.closest("[data-metric]");
  if (metricButton) {
    selectedMetrics[metricButton.dataset.metric] = Number(metricButton.dataset.index);
    render();
    return;
  }
  const modeButton = event.target.closest("[data-mode]");
  if (modeButton) {
    analysisMode = modeButton.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach(button => button.setAttribute("aria-selected", String(button === modeButton)));
    visual.forecast = analysisMode === "Forecast";
    $('[data-visual="forecast"]').checked = visual.forecast;
    render();
  }
});
$("#supplier-search").addEventListener("focus", event => renderSupplierSuggestions(event.target.value));
$("#supplier-search").addEventListener("keydown", event => {
  if (event.key === "Escape") {
    $("#supplier-suggestions").hidden = true;
    event.target.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".supplier-search-wrap")) {
    $("#supplier-suggestions").hidden = true;
    $("#supplier-search").setAttribute("aria-expanded", "false");
  }
});

$("#ai-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#ai-question");
  const question = input.value.trim();
  if (!question) {
    input.setCustomValidity("Enter a question about a KPI, supplier, or action.");
    input.reportValidity();
    return;
  }
  input.setCustomValidity("");
  lastQuestion = question;
  $("#prompt-preview").textContent = question;
  const normalized = question.toLowerCase();
  const answer = normalized.includes("ncc") || normalized.includes("cost")
    ? `Review the filtered NCC sample (€${visibleData.ncc7c.toFixed(2)}M for 7c Supplier and €${visibleData.ncc7a.toFixed(2)}M for 7a Purchasing), then assign an owner to the largest driver.`
    : normalized.includes("escape") || normalized.includes("supplier")
      ? `Prioritize containment for ${$("#supplier-search").value.trim() || "Supplier A (illustrative)"}, check for repeat defects, and record the next verification date.`
      : normalized.includes("qis") || normalized.includes("corrective") || normalized.includes("action")
        ? `Confirm the QIS owner and corrective-action evidence. The filtered ownership lead-time sample is ${visibleData.prevention.ownership[reportPeriodIndex()].toFixed(0)} days.`
        : `Start with ${visibleData.ncc7c >= 0.3 ? "the largest NCC cost driver" : "the critical supplier containment check"}, then verify the QIS action owner against the current filters.`;
  $("#ai-response").textContent = answer;
  input.value = "";
});
$("#clear-filters").addEventListener("click", () => {
  $("#year").value = "2027";
  $("#quarter").value = "All";
  $("#month").value = "All";
  ["product-line", "plant", "region", "country", "city"].forEach(id => { $(`#${id}`).selectedIndex = 0; });
  $("#supplier-search").value = "";
  $("#supplier-suggestions").hidden = true;
  $("#supplier-search").setAttribute("aria-expanded", "false");
  $('input[name="date-mode"][value="Fiscal"]').checked = true;
  document.querySelectorAll("[data-visual]").forEach(input => {
    input.checked = input.dataset.visual !== "forecast";
    visual[input.dataset.visual] = input.checked;
  });
  analysisMode = "Trend";
  selectedMetrics.quality = 0;
  selectedMetrics.ground = 1;
  selectedMetrics.prevention = 0;
  selectedMetrics.excellence = 0;
  lastQuestion = "";
  document.querySelectorAll("[data-mode]").forEach(button => button.setAttribute("aria-selected", String(button.dataset.mode === "Trend")));
  syncMonthOptions();
  render();
});

let resizeFrame = 0;
window.addEventListener("resize", () => {
  if (resizeFrame) return;
  resizeFrame = window.requestAnimationFrame(() => {
    resizeFrame = 0;
    render();
  });
});

syncMonthOptions();
render();
