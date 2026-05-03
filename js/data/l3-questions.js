// CFA Level 3 — Questions (Essay Context + Item-Set Style)
const L3_QUESTIONS = [
// ========== BEHAVIORAL FINANCE L3 (15 Qs) ==========
{id:"l3_bhv_001",level:3,topic:"behavioral",subtopic:"Cognitive Errors",difficulty:"hard",
question:"A client consistently cites the performance of a famous fund manager as the reason he expects his portfolio to beat the market. He ignores base-rate statistical evidence showing that most active managers underperform over long periods. This BEST illustrates:",
options:["A. Anchoring bias","B. Representativeness bias — base-rate neglect","C. Mental accounting","D. Regret aversion"],
correct:1,
explanation:"Representativeness (base-rate neglect): judging probability based on how similar a case is to a prototype, ignoring statistical base rates. The client focuses on the exceptional manager (prototype) and ignores statistical evidence that most managers underperform. Advisors should present base-rate data explicitly alongside anecdotal examples to help clients make better decisions."},

{id:"l3_bhv_002",level:3,topic:"behavioral",subtopic:"Emotional Biases",difficulty:"medium",
question:"A client adamantly refuses to invest in tobacco or alcohol stocks for ethical reasons, even if they would significantly improve the portfolio's risk-adjusted return. This is BEST accommodated by:",
options:["A. Educating the client to overcome the bias since it is irrational","B. Adapting to the bias by incorporating ESG constraints into the IPS","C. Ignoring the preference since the manager's duty is to maximize return","D. Substituting similar stocks that the client may find acceptable"],
correct:1,
explanation:"Emotional biases (like ethical preferences) are deeply held and difficult to change through education. Unlike cognitive errors (which can be corrected with information), emotional biases should generally be accommodated. The advisor should incorporate the client's SRI/ESG constraints into the IPS and build a portfolio that respects these preferences, quantifying any return impact so the client makes an informed trade-off."},

{id:"l3_bhv_003",level:3,topic:"behavioral",subtopic:"Cognitive Errors",difficulty:"hard",
question:"After a major market crash, an investor refuses to invest in equities, citing the crash as evidence that 'stocks always crash.' This is BEST described as:",
options:["A. Conservatism bias","B. Availability bias (recency effect)","C. Illusion of control","D. Self-attribution bias"],
correct:1,
explanation:"Availability bias: overweighting easily-recalled, vivid, or recent events when estimating probabilities. A major market crash is highly memorable, causing the investor to overestimate future crash probability. Recency bias (a form of availability) overweights recent events. Advisors should provide historical data on long-run equity returns and risk to provide perspective beyond recent dramatic events."},

{id:"l3_bhv_004",level:3,topic:"behavioral",subtopic:"Behavioral Portfolio Theory",difficulty:"hard",
question:"An investor separates his wealth into distinct mental accounts: a 'safety' account (bonds for retirement security) and a 'upside' account (speculative stocks). He tolerates high risk in the speculative account while being very conservative in the safety account. This is BEST described as:",
options:["A. Mean-variance efficient investing","B. Mental accounting (Behavioral Portfolio Theory)","C. Risk budgeting","D. Core-satellite portfolio construction"],
correct:1,
explanation:"Mental accounting (Shefrin & Thaler's Behavioral Portfolio Theory): investors separate wealth into distinct mental accounts with different goals and risk tolerances, rather than considering the overall portfolio. This can lead to suboptimal overall portfolio construction (correlations between accounts ignored). It is, however, related to goals-based investing, which is increasingly accepted as a practical framework."},

{id:"l3_bhv_005",level:3,topic:"behavioral",subtopic:"Cognitive Errors",difficulty:"medium",
question:"An investment committee anchors its annual return expectation at 8% because that was last year's target, even though current market conditions suggest 5-6% is more realistic. This is BEST described as:",
options:["A. Overconfidence","B. Anchoring and adjustment bias","C. Hindsight bias","D. Regret aversion"],
correct:1,
explanation:"Anchoring: using an initial piece of information (the 8% anchor) as the primary reference and making insufficient adjustments from it. Even when new information suggests lower returns are appropriate, the committee stays close to the anchor. Debiasing: encourage independent analysis before group discussion; present a range of return scenarios; question the basis for the anchor."},

// ========== CAPITAL MARKET EXPECTATIONS L3 (12 Qs) ==========
{id:"l3_cme_001",level:3,topic:"cme",subtopic:"Economic Analysis",difficulty:"hard",
question:"When setting capital market expectations using the building block approach, the expected equity risk premium is PRIMARILY determined by:",
options:["A. Current dividend yield minus current bond yield","B. Supply-side model: GDP growth + Inflation + Dividend yield +/– Valuation changes","C. Historical average excess return of equities over bonds","D. Central bank policy rate minus expected inflation"],
correct:1,
explanation:"The Grinold-Kroner supply-side model: ERP ≈ Dividend Yield + Expected Earnings Growth + Expected Repricing – Expected Risk-Free Rate. Components: income return (dividends), earnings growth (from nominal GDP), and any P/E expansion or contraction. This is more forward-looking than simply using historical averages, which can be dominated by unusual periods. The equity risk premium is the compensation for bearing equity risk over bonds."},

{id:"l3_cme_002",level:3,topic:"cme",subtopic:"Forecasting Returns",difficulty:"hard",
question:"An analyst uses the Singer-Terhaar model to estimate the equity risk premium for an emerging market. The market is partially integrated with global markets. The appropriate ERP is:",
options:["A. Identical to the global equity risk premium","B. The fully segmented ERP since EM is not fully integrated","C. A weighted average of fully integrated and fully segmented ERPs, weighted by degree of integration","D. The global ERP plus a flat country risk premium of 3%"],
correct:2,
explanation:"Singer-Terhaar: ERP = degree of integration × ERP(fully integrated) + (1 – degree of integration) × ERP(fully segmented). Fully integrated: ERP = ρ × σ_market × Sharpe_ratio_global. Fully segmented: ERP = σ_market × Sharpe_ratio_global. A partially integrated EM market blends both, recognizing that imperfect integration means some local risk is priced in addition to global risk."},

{id:"l3_cme_003",level:3,topic:"cme",subtopic:"Economic Analysis",difficulty:"medium",
question:"In developing capital market expectations, the phase of the business cycle that typically offers the BEST risk-adjusted equity returns is:",
options:["A. Late expansion (peak)","B. Early recovery (trough)","C. Full expansion","D. Recession"],
correct:1,
explanation:"Early recovery (trough): valuations are typically depressed (low P/E), earnings expectations are low and about to recover, monetary policy is accommodative (low rates). Equities typically perform best as the economy exits recession. Late expansion is characterized by high valuations and tight monetary policy—risk of correction. Understanding business cycle phases is essential for tactical asset allocation and CME."},

// ========== ASSET ALLOCATION L3 (15 Qs) ==========
{id:"l3_aa_001",level:3,topic:"aa",subtopic:"Mean-Variance Optimization",difficulty:"hard",
question:"Mean-variance optimization (MVO) is MOST criticized for:",
options:["A. Being too complex for practical implementation","B. Producing extreme and unstable asset allocations that are highly sensitive to input assumptions","C. Ignoring the time horizon of investors","D. Requiring normally distributed returns to be valid"],
correct:1,
explanation:"MVO's key weakness: small changes in expected return or covariance inputs lead to dramatically different portfolio weights (garbage in, garbage out). This instability makes purely MVO-driven allocations impractical. Solutions: use robust optimization, resampling, Black-Litterman model (which combines market equilibrium weights with analyst views), constraint-based approaches, or risk budgeting frameworks."},

{id:"l3_aa_002",level:3,topic:"aa",subtopic:"Risk Budgeting",difficulty:"hard",
question:"In a risk budgeting framework, the risk contribution of asset class i to total portfolio risk is defined as:",
options:["A. Asset class weight × Asset class standard deviation","B. Asset class weight × Asset class beta relative to the portfolio","C. Asset class weight × Marginal contribution to portfolio volatility (wᵢ × ∂σp/∂wᵢ)","D. Asset class variance as a fraction of total portfolio variance"],
correct:2,
explanation:"Risk contribution (RC_i) = wᵢ × (∂σp/∂wᵢ) = wᵢ × marginal contribution to risk. Sum of all RC_i = total portfolio σ. Risk budgeting sets allocations so that each asset class's risk contribution equals its risk budget. Risk parity: allocate so each asset class contributes equally to total risk (not equal dollar weights). Risk parity often results in overweighting bonds vs. traditional 60/40 portfolios."},

{id:"l3_aa_003",level:3,topic:"aa",subtopic:"Liability-Relative Approaches",difficulty:"hard",
question:"A pension fund with fully funded status ($1B assets, $1B PV liabilities) uses a liability-driven investing (LDI) approach. Its PRIMARY objective is to:",
options:["A. Maximize absolute returns from the asset portfolio","B. Minimize the volatility of the funding ratio (assets / liabilities)","C. Match asset class exposures to benchmark indices","D. Maximize the Sharpe ratio of the asset portfolio"],
correct:1,
explanation:"LDI focuses on the surplus (Assets – PV of Liabilities) or funding ratio (Assets / PV of Liabilities). The goal is to minimize surplus volatility or maintain/improve the funding ratio. This requires matching asset duration and risk characteristics to those of the liabilities. Full LDI uses the hedging portfolio (duration-matched bonds) + return-seeking portfolio. Asset-only optimization ignores liability side entirely."},

{id:"l3_aa_004",level:3,topic:"aa",subtopic:"Factor-Based Allocation",difficulty:"hard",
question:"Factor-based asset allocation PRIMARILY seeks to:",
options:["A. Replicate the market-cap-weighted index with minimal tracking error","B. Allocate across risk factors (value, momentum, quality, low-vol) rather than traditional asset classes","C. Use derivatives to gain passive exposure to all major asset classes simultaneously","D. Select individual securities based on bottom-up fundamental analysis"],
correct:1,
explanation:"Factor-based allocation: rather than traditional asset classes (equities, bonds, alternatives), allocate to risk factors that drive returns: value premium, momentum, quality, size, low volatility, carry. Advantages: better diversification (asset classes overlap in factor exposures), explicit risk factor management. Challenges: factor timing is difficult, factors can have prolonged underperformance, crowding in popular factors."},

{id:"l3_aa_005",level:3,topic:"aa",subtopic:"Principles of AA",difficulty:"medium",
question:"Tactical asset allocation (TAA) differs from strategic asset allocation (SAA) in that TAA:",
options:["A. Sets long-term policy weights based on investor objectives","B. Makes short-term, active deviations from SAA to exploit perceived market mispricings","C. Considers only the risk-free asset and the market portfolio","D. Rebalances the portfolio to target weights on a fixed schedule"],
correct:1,
explanation:"SAA = long-term policy portfolio based on investor's objectives and capital market expectations. TAA = active, time-varying deviations from SAA to exploit short-term opportunities (momentum, valuation anomalies, business cycle positioning). TAA adds value if the manager has genuine forecasting skill; otherwise it adds cost/risk. Dynamic AA adjusts mechanically with market conditions (e.g., CPPI reduces equity as markets fall)."},

// ========== FIXED INCOME PM L3 (15 Qs) ==========
{id:"l3_fipp_001",level:3,topic:"fipp",subtopic:"Immunization",difficulty:"hard",
question:"Classical single-period immunization requires all of the following EXCEPT:",
options:["A. Portfolio duration = liability duration","B. PV of assets ≥ PV of liabilities","C. Asset convexity ≥ liability convexity","D. The assets are invested in zero-coupon bonds only"],
correct:3,
explanation:"Classical immunization: (1) Duration match (asset duration = liability duration), (2) Asset PV ≥ Liability PV, (3) Asset convexity > liability convexity (provides a cushion for non-parallel shifts). No requirement to use only zero-coupon bonds—any bond portfolio with correct duration/PV can immunize. Zero-coupon bonds make immunization simple but are not required. The immunized portfolio must be rebalanced as time passes."},

{id:"l3_fipp_002",level:3,topic:"fipp",subtopic:"Duration Management",difficulty:"hard",
question:"An active fixed income manager believes the yield curve will STEEPEN (short rates fall, long rates rise). She should position the portfolio to have:",
options:["A. Higher duration at the long end relative to the benchmark","B. Lower duration at the long end and higher duration at the short end vs. benchmark","C. Equal duration at all maturities (duration-neutral)","D. Higher overall portfolio duration vs. the benchmark"],
correct:1,
explanation:"Yield curve steepening: short rates fall (long short-duration helps) and long rates rise (long bonds fall in price, so underweighting long duration helps). Optimal positioning: overweight shorter maturities (benefit from falling short rates) and underweight longer maturities (avoid losses from rising long rates). This is a yield curve positioning trade (bullet vs. barbell) with a steepening view."},

{id:"l3_fipp_003",level:3,topic:"fipp",subtopic:"Credit Strategies",difficulty:"hard",
question:"A portfolio manager expects credit spreads to widen significantly. Her portfolio should INCREASE allocation to:",
options:["A. High-yield corporate bonds","B. Investment-grade corporate bonds","C. Government bonds (Treasuries)","D. Emerging market bonds"],
correct:2,
explanation:"If credit spreads widen, credit-risky bonds (corporate, EM) will underperform as their yields rise relative to Treasuries, causing price declines. Safe-haven government bonds outperform (flight to quality). To benefit from spread widening, reduce credit exposure and increase government bond allocation. Credit spread widening often accompanies risk-off environments where recession concerns mount."},

{id:"l3_fipp_004",level:3,topic:"fipp",subtopic:"LDI",difficulty:"hard",
question:"A company's pension plan has PV liabilities of $500M with effective duration of 15. If interest rates rise by 100 bps, the PV of liabilities APPROXIMATELY changes by:",
options:["A. +$75M (increases)","B. –$75M (decreases)","C. +$50M","D. –$50M"],
correct:1,
explanation:"%ΔPV = –Duration × Δy = –15 × (+0.01) = –15%. ΔPV = –15% × $500M = –$75M. Rising rates reduce the PV of liabilities (they are discounted at higher rates), improving the pension's funded status. The asset portfolio must also decline in duration-matched assets to maintain immunization. This is the core LDI insight: assets and liabilities respond to the same yield changes."},

// ========== EQUITY PM L3 (12 Qs) ==========
{id:"l3_eqpm_001",level:3,topic:"eqpm",subtopic:"Active vs Passive",difficulty:"medium",
question:"The information coefficient (IC) in the Fundamental Law of Active Management measures:",
options:["A. The manager's Sharpe ratio relative to the benchmark","B. The correlation between forecasted and realized active returns","C. The number of independent active bets made per year","D. The ratio of active return to tracking error"],
correct:1,
explanation:"Grinold's Fundamental Law: IR = IC × √BR. IC (Information Coefficient) = correlation between forecasts and actual outcomes (measure of skill, ranges –1 to +1). BR (Breadth) = number of independent forecasts per year. IR = Information Ratio = active return / tracking error. The law shows that investment skill (IC) must be combined with sufficient independent bets (BR) to generate high IR. Even low IC × high BR can produce positive IR."},

{id:"l3_eqpm_002",level:3,topic:"eqpm",subtopic:"Equity Investment Styles",difficulty:"medium",
question:"A growth-at-a-reasonable-price (GARP) strategy is BEST described as:",
options:["A. Investing in the fastest-growing companies regardless of valuation","B. Combining growth and value criteria—seeking growth companies at reasonable valuations (PEG ratio)","C. Passive investing in the Russell Growth index","D. Investing only in dividend-paying growth companies"],
correct:1,
explanation:"GARP (Growth At a Reasonable Price): a hybrid approach that seeks companies with above-average growth but avoids paying excessive valuations. Key metric: PEG ratio = P/E divided by earnings growth rate. PEG < 1.0 suggests the market may be underpricing the growth rate. GARP investors (Peter Lynch popularized this) avoid pure value (potentially low-growth value traps) and pure growth (can overpay for growth)."},

{id:"l3_eqpm_003",level:3,topic:"eqpm",subtopic:"Factor & Smart Beta",difficulty:"hard",
question:"Smart beta strategies differ from traditional active management in that they:",
options:["A. Use discretionary stock selection based on proprietary research","B. Follow transparent, rules-based factor exposures at lower cost than traditional active","C. Always outperform market-cap-weighted indices on a risk-adjusted basis","D. Have higher turnover and transaction costs than active management"],
correct:1,
explanation:"Smart beta: systematic, rules-based strategies (transparent, replicable) that tilt toward risk factors (value, momentum, quality, low-vol, size) documented to generate long-run excess returns. Lower cost than traditional active management (no human stock-picking) but higher cost than pure passive (cap-weighted index). Performance depends on which factors are in/out of favor. Critics: factor crowding, factor timing challenges."},

// ========== PERFORMANCE EVALUATION L3 (12 Qs) ==========
{id:"l3_perf_001",level:3,topic:"perf",subtopic:"Performance Attribution",difficulty:"hard",
question:"In the Brinson-Hood-Beebower (BHB) performance attribution model, the ALLOCATION effect measures the contribution of:",
options:["A. Security selection within each asset class","B. Overweighting/underweighting asset classes relative to the benchmark","C. Interaction between allocation and selection decisions","D. Currency effects on international holdings"],
correct:1,
explanation:"BHB attribution: Total active return = Allocation effect + Selection effect + Interaction effect. Allocation effect = (wᵢ – W_Bi) × (R_Bi – R_B): measures return from deviating asset class weights from benchmark weights. Selection = W_Bi × (rᵢ – R_Bi): measures return from security selection within each class. Interaction = (wᵢ – W_Bi) × (rᵢ – R_Bi): joint contribution of weight and security selection decisions."},

{id:"l3_perf_002",level:3,topic:"perf",subtopic:"Risk-Adjusted Performance",difficulty:"hard",
question:"M² (Modigliani-Modigliani) measure adjusts a portfolio's return to the SAME risk level as:",
options:["A. The portfolio's benchmark","B. The market portfolio (same standard deviation as market)","C. The risk-free rate","D. The minimum variance portfolio"],
correct:1,
explanation:"M² = (Sharpe_p – Sharpe_m) × σ_m + R_m. It adjusts the portfolio's return to match the market's standard deviation, making it directly comparable to the market return. M² > 0 means the portfolio outperformed the market on a risk-adjusted basis at the same risk level. M² is equivalent to the Sharpe ratio comparison but expressed in return units (easier to interpret than a ratio)."},

{id:"l3_perf_003",level:3,topic:"perf",subtopic:"GIPS Compliance",difficulty:"hard",
question:"Under GIPS, the definition of a composite MUST be based on:",
options:["A. Client-specified mandates that may change over time","B. Investment strategy or mandate—portfolios must be grouped by consistent objective","C. The size of the client account","D. The type of account (taxable vs. tax-exempt)"],
correct:1,
explanation:"GIPS composites: all fee-paying discretionary portfolios managed according to the same investment strategy/mandate must be included in the same composite. Composites must be defined based on investment objectives/strategies (not client size, account type, or manager preference). This prevents firms from cherry-picking outperforming accounts. Changes in composite definitions require retroactive application where practical."},

{id:"l3_perf_004",level:3,topic:"perf",subtopic:"Manager Selection",difficulty:"medium",
question:"When evaluating whether a manager's performance reflects skill or luck, which test is MOST appropriate?",
options:["A. t-test: comparing alpha to its standard error over the evaluation period","B. R² of returns vs. the benchmark","C. Maximum drawdown comparison to peers","D. Beta stability over rolling periods"],
correct:0,
explanation:"Statistical significance of alpha: t-stat = alpha / standard error of alpha. If |t-stat| > 2 (approximately), alpha is statistically significant (unlikely due to luck). The challenge: even a genuinely skilled manager with 3% annual alpha needs ~16 years of data to achieve statistical significance (due to high return volatility). This is why manager evaluation is so difficult. Long track records with consistent alpha provide better evidence of skill."},

// ========== PRIVATE WEALTH L3 (12 Qs) ==========
{id:"l3_wlth_001",level:3,topic:"wealth",subtopic:"Individual IPS",difficulty:"medium",
question:"The FIRST step in developing an Investment Policy Statement for a high-net-worth individual is to:",
options:["A. Determine the strategic asset allocation","B. Identify the client's goals, constraints, and overall financial situation","C. Calculate the required rate of return","D. Select appropriate investment vehicles and tax strategies"],
correct:1,
explanation:"The IPS development process: (1) Understand client: goals (return needs, risk tolerance), constraints (time horizon, liquidity, taxes, legal, unique circumstances); (2) Determine required and desired returns; (3) Assess risk tolerance (ability and willingness); (4) Set SAA; (5) Select managers/vehicles. Understanding the client holistically comes first—the SAA follows from constraints and objectives."},

{id:"l3_wlth_002",level:3,topic:"wealth",subtopic:"Tax-Efficient Investing",difficulty:"hard",
question:"An investor in the 40% marginal tax bracket holds a bond yielding 4% and a stock with expected return of 6%. The AFTER-TAX returns (assuming interest taxed as ordinary income and capital gains taxed at 20%) are:",
options:["A. Bond: 2.4%; Stock: 4.8%","B. Bond: 2.4%; Stock: 5.8% (assuming gains deferred)","C. Bond: 2.4%; Stock: 4.2%","D. Bond: 3.2%; Stock: 5.2%"],
correct:0,
explanation:"Bond after-tax return = 4% × (1 – 0.40) = 2.4%. Stock: if gains are current-year capital gains at 20%: 6% × (1–0.20) = 4.8%. Note: if stock returns are deferred capital gains, the after-tax return is higher than 4.8% because the tax is deferred (tax-deferral benefit). Asset location strategy: place tax-inefficient assets (bonds, REITs) in tax-deferred accounts; equities in taxable accounts for capital gains treatment."},

{id:"l3_wlth_003",level:3,topic:"wealth",subtopic:"Estate Planning",difficulty:"medium",
question:"A testamentary trust established in a will is BEST described as:",
options:["A. A trust set up during the grantor's lifetime that becomes irrevocable at death","B. A trust established at death through the will, funded by assets passing through probate","C. A revocable trust that avoids probate for the estate","D. A charitable trust that provides income tax deductions"],
correct:1,
explanation:"Testamentary trust: created by the will, funded at death through the probate process. It does NOT avoid probate (unlike a revocable living trust). It allows testators to control asset distribution over time (e.g., to minor children). Revocable living trusts avoid probate, provide privacy, and allow seamless asset transfer at death. Irrevocable trusts remove assets from the taxable estate but cannot be modified."},

{id:"l3_wlth_004",level:3,topic:"wealth",subtopic:"Concentrated Positions",difficulty:"hard",
question:"An investor holds $10M in a single stock with very low cost basis (potential capital gains tax of $4M). To reduce concentration risk WITHOUT triggering immediate taxes, the BEST strategy is MOST LIKELY:",
options:["A. Sell the entire position and reinvest in a diversified portfolio","B. Use a protective put or equity collar to hedge while deferring the tax","C. Donate the shares to charity for an immediate tax deduction","D. Exchange the shares into an exchange fund to achieve diversification"],
correct:1,
explanation:"An equity collar (buy put, sell call) limits downside and caps upside without triggering a taxable event—the position is hedged in place. Alternatively, exchange funds (contribute shares to a partnership; receive diversified interests) achieve diversification with tax deferral. Selling triggers immediate capital gains tax. Donating to charity eliminates capital gains entirely and provides a deduction (charitable gift strategy). Each strategy has different cost/benefit trade-offs."},

{id:"l3_wlth_005",level:3,topic:"wealth",subtopic:"Life Cycle Investing",difficulty:"medium",
question:"According to human capital theory, a young professional with a stable, bond-like salary (e.g., government employee) should hold MORE equities in her financial portfolio because:",
options:["A. Young investors have no financial capital and cannot afford bonds","B. Her bond-like human capital diversifies against financial equities, allowing higher financial equity allocation","C. Equities are safer than bonds for long investment horizons","D. Government pension replaces the need for any financial portfolio"],
correct:1,
explanation:"Total wealth = Human capital (PV of future labor income) + Financial capital. A stable government salary is like a bond (low volatility, inflation-linked). Since human capital resembles bonds, the financial portfolio should be tilted toward equities to achieve total wealth diversification. A stock broker (highly equity-correlated human capital) should hold fewer financial equities. This lifecycle framework shifts equity allocation downward as human capital depletes with age."}
];
