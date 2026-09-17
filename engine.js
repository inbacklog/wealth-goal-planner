/* Wealth Goal Planner — deterministic, dependency-free calculation engine.
 * Percent inputs are annual effective rates (7 means 7%, NOT 0.07).
 * Educational scenarios only; no market forecasts or asset recommendations.
 */
(function (root, factory) {
  'use strict';
  const engine = factory();
  if (typeof module === 'object' && module.exports) module.exports = engine;
  else root.WealthEngine = engine;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const DEFAULTS = Object.freeze({
    target: 250000, start: 10000, contribution: 300, frequency: 'monthly',
    returnRate: 6, fee: 0, inflation: 2, increase: 0,
    realTarget: false, maxYears: 60, years: 20, mode: 'time'
  });
  const LIMITS = Object.freeze({
    target: [1, 1e9], start: [0, 1e9], contribution: [0, 1e9],
    returnRate: [-50, 50], fee: [0, 10], inflation: [0, 15],
    increase: [-20, 20], maxYears: [1, 100], years: [1, 100]
  });
  function validate(input) {
    const p = Object.assign({}, DEFAULTS, input);
    for (const [key, bounds] of Object.entries(LIMITS)) {
      if (typeof p[key] !== 'number' || !Number.isFinite(p[key]) || p[key] < bounds[0] || p[key] > bounds[1]) {
        throw new RangeError(key + ' must be a finite number between ' + bounds.join(' and '));
      }
    }
    if (!['monthly', 'yearly'].includes(p.frequency)) throw new RangeError('Invalid frequency');
    if (!['time', 'contribution'].includes(p.mode)) throw new RangeError('Invalid mode');
    if (typeof p.realTarget !== 'boolean') throw new TypeError('realTarget must be boolean');
    if (!Number.isInteger(p.years) || !Number.isInteger(p.maxYears)) throw new RangeError('Years must be integers');
    return p;
  }
  // Fee is modelled as an annual proportional drag on assets, spread monthly.
  function factors(p) {
    const netFactor = (1 + p.returnRate / 100) * (1 - p.fee / 100);
    return {monthly: Math.pow(netFactor, 1 / 12), netReturn: (netFactor - 1) * 100};
  }
  function targetAt(p, month) {
    return p.target * (p.realTarget ? Math.pow(1 + p.inflation / 100, month / 12) : 1);
  }
  function paymentAt(p, month, amount) {
    if (p.frequency === 'yearly' && month % 12 !== 0) return 0;
    // First increase occurs in year 2 (month 13 for monthly, month 24 for annual).
    return amount * Math.pow(1 + p.increase / 100, Math.floor((month - 1) / 12));
  }
  function reached(balance, goal) { return balance >= goal * (1 - 1e-12); }
  function simulate(input, options) {
    const p = validate(input);
    const opt = Object.assign({stopAtGoal: true, collect: true, months: p.maxYears * 12}, options);
    if (!Number.isInteger(opt.months) || opt.months < 0 || opt.months > 1200) throw new RangeError('Invalid month horizon');
    const factor = factors(p);
    let balance = p.start, contributed = p.start, month = 0;
    let hitMonth = reached(balance, p.target) ? 0 : null;
    const points = [];
    function point(deposit) {
      return {month, balance, contributed, growth: balance - contributed,
        target: targetAt(p, month), realBalance: balance / Math.pow(1 + p.inflation / 100, month / 12), deposit};
    }
    if (opt.collect) points.push(point(0));
    if (!(opt.stopAtGoal && hitMonth === 0)) {
      for (month = 1; month <= opt.months; month++) {
        const deposit = paymentAt(p, month, p.contribution);
        balance = balance * factor.monthly + deposit;
        contributed += deposit;
        if (!Number.isFinite(balance) || !Number.isFinite(contributed)) throw new RangeError('Numeric overflow');
        if (opt.collect) points.push(point(deposit));
        if (hitMonth === null && reached(balance, targetAt(p, month))) hitMonth = month;
        if (opt.stopAtGoal && hitMonth !== null) break;
      }
      month = Math.min(month, opt.months);
    }
    return {months: month, hitMonth, reached: reached(balance, targetAt(p, month)),
      balance, contributed, growth: balance - contributed, target: targetAt(p, month),
      realBalance: balance / Math.pow(1 + p.inflation / 100, month / 12),
      netReturn: factor.netReturn, points};
  }
  function solveContribution(input) {
    const p = validate(input);
    const months = p.years * 12;
    const factor = factors(p).monthly;
    // Compute unit-payment growth independently, avoiding cancellation when
    // subtracting two large future values. Contributions are linear in amount.
    let base = p.start, coefficient = 0;
    for (let m = 1; m <= months; m++) {
      base *= factor;
      coefficient = coefficient * factor + paymentAt(p, m, 1);
    }
    const goal = targetAt(p, months);
    const required = Math.max(0, (goal - base) / coefficient);
    // Round UP to cents, so the suggested payment funds the terminal target.
    const amount = Math.ceil(required * 100) / 100;
    if (!Number.isFinite(amount) || amount > LIMITS.contribution[1]) {
      return {amount: null, exact: required, months, goal, result: null};
    }
    const result = simulate(Object.assign({}, p, {contribution: amount}), {stopAtGoal: false, months});
    return {amount, exact: required, months, goal, result};
  }
  function annualRows(result) {
    return result.points.filter(p => p.month === 0 || p.month % 12 === 0 || p.month === result.months);
  }
  return Object.freeze({DEFAULTS, LIMITS, validate, factors, targetAt, simulate, solveContribution, annualRows});
});
