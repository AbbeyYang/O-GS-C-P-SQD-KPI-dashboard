# Supplier Quality KPI Analytics

A standalone, responsive 16:9 dashboard mockup inspired by the supplied design. It uses plain HTML, CSS, and JavaScript; there are no packages to install and no build step.

## Open it

Open `index.html` in a browser. The dashboard works offline.

## Try the interactions

- Choose a quarter or month, product line (LGT, LSS, LGN, SP, PP, SQD), location, or supplier search to change the illustrative sample profile. A quarter narrows the x-axis to its three months; a selected month shows seven-day groups labeled Week 1–Week 5, with a shorter final group when needed.
- Pick a metric in an insight card to update its KPI detail.
- Switch between Trend, Forecast, and Prescriptive AI views. Fiscal periods run October–September: P01–P08 are sample actuals, and P09–P12 are blank unless the forecast overlay is enabled. Calendar view uses month names in fiscal-year order: October–December, then January–September.
- The PPQ mini-chart shows the full-year CR OTD rate and lead-time trends, with P09–P12 filled when the forecast overlay is enabled.
- Forecast view shows projected P09 and FY-end values. Prescriptive AI provides example recommendations and local demo responses; it does not call an AI service.
- Hover chart legends and KPI selectors for brief definitions. Click or keyboard-activate a chart legend to highlight that series; activate it again to clear the highlight. The Prevention KPI options start with Process audit. Trend descriptions summarize the values in the current selection. The month filter uses P01–P12 in Fiscal mode and calendar month names in Calendar mode; fiscal periods map P01 to October.
- Search supplier names or IFA numbers to see matching sample suppliers. Product line and Location are non-interactive filter captions.
- Turn targets, RAG status, percentage deltas, and forecast overlay on or off.
- With RAG enabled, only the latest actual line marker is green when on target, yellow when missing by up to 10%, or red when missing by more than 10%, accounting for whether higher or lower is better. Earlier actual markers and forecast markers keep their series colors.
- Use Clear filters to restore the initial view.

All figures and recommendations are illustrative sample values, not live supplier reporting. Filter controls adjust a deterministic demo profile. Critical supplier escapes range from 0–2 per month in the sample; on-site presence is shown in days. The Prevention & Effectiveness chart shows illustrative supplier audits, typically 1–2 per month. Replace the sample data and local recommendation logic in `app.js` with your reporting source and approved AI service when ready.
