/**
 * Calculate Tech Investment ROI metrics.
 *
 * Inputs:
 *   projectCost        - Total project / software cost ($)
 *   implementationCost - One-time implementation / integration cost ($)
 *   annualMaintenanceCost - Recurring annual maintenance & licence fees ($)
 *   fteCount           - Number of FTEs whose time this technology improves
 *   avgAnnualSalary    - Average fully-loaded annual salary per FTE ($)
 *   efficiencyGainPct  - % of work time saved per FTE (0–100)
 *   annualRevenueGain  - Direct annual revenue uplift enabled by the tech ($)
 *   taxRate            - Tax rate applied to net benefit (0–100 %)
 *   periodYears        - Projection horizon (1–10 years)
 *
 * Returns:
 *   roiPercent         - Net ROI %
 *   paybackMonths      - Payback period in months (null if never within period)
 *   npv                - Net Present Value at 10 % discount rate
 *   totalBenefit       - Cumulative gross benefit over the period
 *   totalCost          - Total cost of ownership over the period
 *   fteSavings         - Annual FTE time savings in $
 *   chartData          - Year-by-year cumulative benefit vs cost
 */
export function calculateTechROI({
  projectCost,
  implementationCost,
  annualMaintenanceCost,
  fteCount,
  avgAnnualSalary,
  efficiencyGainPct,
  annualRevenueGain,
  taxRate,
  periodYears,
}) {
  const upfront = (Number(projectCost) || 0) + (Number(implementationCost) || 0);
  const annualMaint = Number(annualMaintenanceCost) || 0;
  const fte = Number(fteCount) || 0;
  const salary = Number(avgAnnualSalary) || 0;
  const effPct = Math.max(0, Math.min(100, Number(efficiencyGainPct) || 0));
  const revGain = Number(annualRevenueGain) || 0;
  const tax = Math.max(0, Math.min(100, Number(taxRate) || 0));
  const years = Math.max(1, Math.min(10, Number(periodYears) || 3));
  const discountRate = 0.10; // 10 % discount rate for NPV

  // Annual FTE time savings
  const fteSavings = fte * salary * (effPct / 100);

  // Annual gross benefit
  const annualGrossBenefit = fteSavings + revGain;

  // Tax applied to net annual benefit after maintenance
  const annualNetPreTax = annualGrossBenefit - annualMaint;
  const annualTax = annualNetPreTax > 0 ? annualNetPreTax * (tax / 100) : 0;
  const annualNetBenefit = annualNetPreTax - annualTax;

  // Totals over period
  const totalBenefit = annualNetBenefit * years;
  const totalCost = upfront + annualMaint * years;
  const totalNetProfit = totalBenefit - upfront;

  // ROI %
  const roiPercent = totalCost > 0 ? ((totalBenefit - totalCost) / totalCost) * 100 : 0;

  // Payback in months (based on monthly net benefit vs upfront)
  const monthlyNetBenefit = annualNetBenefit / 12;
  let paybackMonths = null;
  if (monthlyNetBenefit > 0) {
    const raw = upfront / monthlyNetBenefit;
    paybackMonths = raw <= years * 12 ? Math.ceil(raw) : null;
  }

  // NPV calculation
  let npv = -upfront;
  for (let y = 1; y <= years; y++) {
    npv += (annualNetBenefit - annualMaint) / Math.pow(1 + discountRate, y);
  }
  // Correct NPV: maintenance already included in annualNetBenefit calc above; redo cleanly
  npv = -upfront;
  for (let y = 1; y <= years; y++) {
    const annualCashFlow = annualNetBenefit;
    npv += annualCashFlow / Math.pow(1 + discountRate, y);
  }

  // Year-by-year cumulative benefit vs cumulative cost for chart
  const chartData = [{ year: 0, benefit: 0, cost: upfront }];
  for (let y = 1; y <= years; y++) {
    chartData.push({
      year: y,
      benefit: annualNetBenefit * y,
      cost: upfront + annualMaint * y,
    });
  }

  return {
    roiPercent,
    paybackMonths,
    npv,
    totalBenefit,
    totalCost,
    fteSavings,
    totalNetProfit,
    chartData,
  };
}
