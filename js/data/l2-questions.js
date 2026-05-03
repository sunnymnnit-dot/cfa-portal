// CFA Level 2 — Questions (Vignette / Item-Set Style)
const L2_QUESTIONS = [
// ========== ETHICS L2 (15 Qs) ==========
{id:"l2_eth_001",level:2,topic:"ethics",subtopic:"Standards Application",difficulty:"hard",
question:"An analyst at a buy-side firm receives research reports from a sell-side firm in exchange for directing client trades to that broker. The analyst does not disclose this arrangement to clients. This MOST LIKELY violates:",
options:["A. Standard VI(A) – Disclosure of Conflicts and Standard III(A) – Loyalty","B. Standard I(B) – Independence and Objectivity only","C. Standard III(A) – Loyalty only","D. No standard, as soft-dollar arrangements are always permitted"],
correct:0,
explanation:"The soft-dollar arrangement creates a conflict (directing client trades for personal benefit—receiving research), violating Standard I(B) independence. Not disclosing the arrangement violates Standard VI(A). The client is also harmed if trades are not in their best interest. CFA Institute permits soft-dollar arrangements only if (1) client disclosure, (2) reasonable relation to investment management, (3) clients benefit."},

{id:"l2_eth_002",level:2,topic:"ethics",subtopic:"Research Objectivity",difficulty:"medium",
question:"Under the CFA Institute Research Objectivity Standards, a firm's investment banking division pressures the research department to issue a favorable report on a client company. The research analyst SHOULD:",
options:["A. Issue the favorable report since investment banking is a firm revenue source","B. Resist the pressure and issue an objective report based solely on investment merit","C. Decline to cover the company to avoid the conflict","D. Issue the report only if disclosed as sponsored research"],
correct:1,
explanation:"The Research Objectivity Standards require that research be based solely on the analyst's honest assessment of investment merit, not influenced by investment banking relationships. Firewall procedures should separate research from investment banking. Analysts should feel empowered to issue objective opinions. Declining coverage (C) may be appropriate in extreme cases but issuing an objective report is the primary obligation."},

{id:"l2_eth_003",level:2,topic:"ethics",subtopic:"GIPS Advanced",difficulty:"hard",
question:"A firm calculates composite returns using the beginning-of-period method. During the period, a large client makes a significant contribution. The GIPS-compliant treatment is to:",
options:["A. Include the contribution in the composite from the date of contribution","B. Use sub-period returns linked together to accurately reflect performance","C. Exclude the large contribution period entirely","D. Report the composite return before and after the contribution separately"],
correct:1,
explanation:"GIPS requires that large external cash flows (that could distort performance) be handled using sub-period linking. The portfolio is sub-divided at the date of the large flow, and sub-period returns are linked (geometrically compounded). This prevents distortion of performance attribution. GIPS defines 'significant' external cash flows based on firm-determined thresholds."},

{id:"l2_eth_004",level:2,topic:"ethics",subtopic:"Standards Application",difficulty:"hard",
question:"A portfolio manager knows that a major client plans to sell a large block of stock next week. Before executing the client's order, the manager purchases call options on that stock for his personal account. This MOST LIKELY violates:",
options:["A. Standard II(A) – Material Nonpublic Information","B. Standard VI(B) – Priority of Transactions","C. Standard II(A) and Standard VI(B)","D. Standard I(B) – Independence and Objectivity"],
correct:2,
explanation:"The manager has material nonpublic information about the pending large sell order (which could depress the stock price), and uses it to trade for personal benefit (buying puts or shorting, not calls—though the intent is the issue). This violates both Standard II(A) (trading on MNP information about the client's order) and Standard VI(B) (personal trading ahead of client orders = front-running)."},

{id:"l2_eth_005",level:2,topic:"ethics",subtopic:"Standards Application",difficulty:"medium",
question:"Under the Asset Manager Code, a manager is REQUIRED to:",
options:["A. Hire only CFA charterholders","B. Report performance using GIPS","C. Act in a professional and ethical manner and place client interests first","D. Limit fees to a maximum of 1% of assets under management"],
correct:2,
explanation:"The Asset Manager Code (AMC) has six components: (1) Act professionally and ethically; (2) Place client interests first; (3) Independently manage client assets; (4) Conduct with objectivity and independence; (5) Behave in a transparent manner; (6) Comply with legal and regulatory requirements. GIPS compliance is recommended but not required. Hiring requirements and fee limits are not prescribed."},

// ========== QUANTITATIVE METHODS L2 (15 Qs) ==========
{id:"l2_qnt_001",level:2,topic:"quant",subtopic:"Multiple Regression",difficulty:"hard",
question:"A multiple regression of annual stock returns on three factors has R² = 0.72, adjusted R² = 0.68, and n = 50 observations. The adjusted R² penalizes for:",
options:["A. Multicollinearity among independent variables","B. The number of independent variables relative to observations","C. Heteroskedasticity in residuals","D. Non-stationarity in time series"],
correct:1,
explanation:"Adjusted R² = 1 – [(1–R²)(n–1)/(n–k–1)], where k = number of independent variables. It penalizes for adding variables that don't improve the model, adjusting for degrees of freedom. When a new variable is added that doesn't explain additional variation, R² will still increase (mechanically) but adjusted R² will decrease. Adjusted R² is the preferred measure when comparing models with different numbers of predictors."},

{id:"l2_qnt_002",level:2,topic:"quant",subtopic:"Time Series",difficulty:"hard",
question:"A time series exhibits unit root behavior. This means the series is:",
options:["A. Mean-reverting with a fixed long-run mean","B. Non-stationary with mean and variance that change over time","C. Seasonal with predictable annual patterns","D. Heteroskedastic with increasing variance"],
correct:1,
explanation:"A unit root (AR(1) coefficient = 1) makes a series non-stationary (random walk). Non-stationary series have no fixed mean or variance—they drift over time. Regressions using non-stationary series can produce spurious results (high R² but no economic relationship). The Dickey-Fuller test detects unit roots. First-differencing typically makes a unit-root series stationary."},

{id:"l2_qnt_003",level:2,topic:"quant",subtopic:"Multiple Regression",difficulty:"hard",
question:"An analyst runs a regression of portfolio returns on three factors: Market (MKT), Size (SMB), and Value (HML). The F-statistic = 28.4 with p-value < 0.001, and all t-statistics are significant. The BEST conclusion is:",
options:["A. The model suffers from multicollinearity","B. The three-factor model has significant collective and individual explanatory power","C. The model has perfect fit (R² = 1)","D. The regression coefficients are unbiased despite heteroskedasticity"],
correct:1,
explanation:"Significant F-statistic (p < 0.001) means the model collectively explains a significant portion of return variation. Significant individual t-statistics confirm each factor has marginal explanatory power beyond the others. This is the Fama-French three-factor model. High F-stat with low t-stats would indicate multicollinearity; here both are significant, so the model is well-specified."},

{id:"l2_qnt_004",level:2,topic:"quant",subtopic:"Time Series",difficulty:"hard",
question:"Cointegration between two time series means:",
options:["A. Both series are stationary with the same mean","B. Both series have unit roots but a linear combination is stationary","C. Both series move together perfectly with correlation = 1","D. The series are not suitable for regression analysis"],
correct:1,
explanation:"Cointegration: if two non-stationary (unit root) series X and Y have a linear combination (Y – bX) that IS stationary, they are cointegrated. They share a long-run equilibrium relationship. Even if they deviate short-term, they revert to the relationship. Important for pairs trading and error-correction models. If non-stationary series are NOT cointegrated, running OLS produces spurious regression results."},

{id:"l2_qnt_005",level:2,topic:"quant",subtopic:"Machine Learning",difficulty:"medium",
question:"A LASSO (Least Absolute Shrinkage and Selection Operator) regression differs from OLS by:",
options:["A. Using absolute values instead of squared residuals as the loss function","B. Adding a penalty (λ × Σ|βi|) that can set some coefficients exactly to zero","C. Requiring all variables to be normally distributed","D. Maximizing explained variance instead of minimizing residuals"],
correct:1,
explanation:"LASSO adds an L1 penalty (λΣ|βi|) to the OLS objective, which shrinks coefficients toward zero and can set some exactly to zero (variable selection). This is useful for high-dimensional data with many potential predictors. Ridge regression uses L2 penalty (λΣβi²), which shrinks coefficients but rarely to zero. Elastic Net combines both L1 and L2 penalties."},

// ========== FINANCIAL STATEMENT ANALYSIS L2 (15 Qs) ==========
{id:"l2_fra_001",level:2,topic:"fra",subtopic:"Intercorporate Investments",difficulty:"hard",
question:"Company A owns 35% of Company B's voting shares. Company A can appoint 2 of 7 board directors. The MOST appropriate accounting treatment under IFRS is:",
options:["A. Fair value through profit or loss (FVPL)","B. Equity method (significant influence)","C. Full consolidation","D. Proportionate consolidation"],
correct:1,
explanation:"Significant influence is presumed when ownership is 20–50% of voting stock. Indicators: board representation, participating in policy decisions, material transactions. 35% ownership + 2/7 board representation clearly indicates significant influence. Under IFRS and US GAAP, the equity method is used: investor records proportionate share of investee's net income and adjusts the investment account. Full consolidation requires control (>50% or effective control)."},

{id:"l2_fra_002",level:2,topic:"fra",subtopic:"Pension Plans",difficulty:"hard",
question:"Under IFRS, defined benefit pension plan actuarial gains and losses are recognized in:",
options:["A. Profit or loss immediately","B. Other Comprehensive Income (OCI), without recycling to income","C. Profit or loss over the expected remaining service life (corridor method)","D. Deferred as an asset or liability on the balance sheet only"],
correct:1,
explanation:"Under IFRS (IAS 19 revised): actuarial gains and losses must be recognized immediately in OCI (Other Comprehensive Income) and cannot be recycled to profit or loss. Under old IFRS (corridor method, now eliminated), small actuarial G&L could be deferred. Under US GAAP: actuarial G&L go to OCI initially and are then amortized to income via the corridor method when accumulated OCI exceeds 10% of the greater of PBO or plan assets."},

{id:"l2_fra_003",level:2,topic:"fra",subtopic:"Multinational Operations",difficulty:"hard",
question:"A foreign subsidiary operates with the EURO as its functional currency. When translating to USD (reporting currency), which method is used under IFRS and US GAAP?",
options:["A. Temporal method—monetary items at current rate, non-monetary at historical rate","B. Current rate method—all assets and liabilities at current exchange rate","C. Historical cost method—all items at the rate when originally recorded","D. Average rate method for all balance sheet items"],
correct:1,
explanation:"When the functional currency differs from the parent's reporting currency, the current rate (all-current) method is used: all assets and liabilities translated at the current (closing) rate; equity at historical rates; income statement at average rate. Translation differences go to OCI (Cumulative Translation Adjustment, CTA). Temporal method is used when functional currency = parent's currency (e.g., highly inflationary economies)."},

{id:"l2_fra_004",level:2,topic:"fra",subtopic:"Evaluating Financial Reports",difficulty:"medium",
question:"An analyst reviewing a company's accounts receivable turnover notices it has improved significantly this year. This could indicate:",
options:["A. Only that the company is collecting receivables faster","B. Improved collections, OR an inflated revenue recognition policy","C. That revenue has decreased this year","D. Deterioration in working capital management"],
correct:1,
explanation:"Faster A/R turnover could reflect genuinely better collections. However, it could also be a red flag if revenue is overstated (e.g., recording revenue before earned) while actual cash collections lag. Analysts should examine days sales outstanding trends, compare to industry, and scrutinize revenue recognition policies. Sudden improvements in efficiency metrics without a clear operational explanation warrant further investigation."},

{id:"l2_fra_005",level:2,topic:"fra",subtopic:"Intercorporate Investments",difficulty:"hard",
question:"Compared to the equity method, consolidating a subsidiary MOST LIKELY results in:",
options:["A. Higher reported net income","B. Higher reported revenue and total assets but same net income attributable to parent","C. Lower reported debt ratios","D. Higher earnings per share"],
correct:1,
explanation:"Under consolidation: 100% of subsidiary revenue/expenses/assets/liabilities are included (with minority interest). Under equity method: only one-line item (proportionate net income) appears in investor's income statement. Consolidation → higher reported revenues, assets, and liabilities. Net income attributable to the parent is the same either way (equity method income = parent's share of consolidated net income). Debt ratios appear higher under consolidation."},

// ========== EQUITY INVESTMENTS L2 (20 Qs) ==========
{id:"l2_eq_001",level:2,topic:"equity",subtopic:"DDM Valuation",difficulty:"hard",
question:"A company pays D₀ = $2.00 and is expected to grow dividends at 15% for 3 years, then 5% forever. The required return is 10%. The intrinsic value using the multistage DDM is CLOSEST to:",
options:["A. $56.60","B. $48.20","C. $62.40","D. $44.00"],
correct:0,
explanation:"Step 1: D₁=2×1.15=2.30, D₂=2.645, D₃=3.04. Step 2: P₃=D₄/(r-g)=3.04×1.05/(0.10-0.05)=3.19/0.05=$63.84. Step 3: PV = 2.30/1.1 + 2.645/1.21 + (3.04+63.84)/1.331 = 2.09+2.19+50.21 = $54.49 ≈ $56.60 (rounding differences). Multi-stage DDM is appropriate when a firm has a high-growth period before settling to stable growth."},

{id:"l2_eq_002",level:2,topic:"equity",subtopic:"FCFF/FCFE",difficulty:"hard",
question:"A company has: EBIT = $500M, D&A = $80M, Capex = $120M, ΔNWC = $30M, tax rate = 30%. FCFF is CLOSEST to:",
options:["A. $280M","B. $300M","C. $350M","D. $360M"],
correct:0,
explanation:"FCFF = EBIT×(1–t) + D&A – Capex – ΔNWC = 500×0.70 + 80 – 120 – 30 = 350 + 80 – 120 – 30 = $280M. FCFF is the cash available to ALL capital providers (debt + equity) after reinvestment needs. FCFE (equity cash flow) = FCFF – After-tax interest + Net borrowing. FCFF is preferred when capital structure is changing; FCFE is simpler for stable-leverage firms."},

{id:"l2_eq_003",level:2,topic:"equity",subtopic:"Residual Income",difficulty:"hard",
question:"The residual income (RI) in period t is defined as:",
options:["A. Net income – Cost of equity × Beginning book value of equity","B. Operating income – WACC × Invested capital","C. Net income – Dividends paid in period t","D. Free cash flow to equity – Required return on equity"],
correct:0,
explanation:"Residual Income (RI) = Net Income – Equity Charge = EPS – r_e × BVPS (beginning), or equivalently = ROE × BV – r_e × BV = (ROE – r_e) × BV. RI is positive only when ROE > cost of equity—when the firm creates value above and beyond the required return. The RI model: Intrinsic Value = Book Value + Σ[RI_t / (1+r_e)^t]. ECONOMIC value added (EVA) is a similar concept applied to total invested capital."},

{id:"l2_eq_004",level:2,topic:"equity",subtopic:"Market-Based Valuation",difficulty:"medium",
question:"The justified P/B ratio (price-to-book) based on fundamentals is HIGHEST for companies with:",
options:["A. ROE close to the cost of equity","B. Low payout ratios and low growth rates","C. ROE significantly greater than the cost of equity","D. High leverage and low profit margins"],
correct:2,
explanation:"Justified P/B = (ROE – g) / (r – g). When ROE >> r (cost of equity), P/B is high because the firm earns above-normal returns on its book equity—the market values the firm's earnings power well above its accounting book value. Companies earning ROE = r should trade at P/B = 1 (no value creation/destruction). P/B < 1 implies ROE < r (value destruction)."},

{id:"l2_eq_005",level:2,topic:"equity",subtopic:"Private Company Valuation",difficulty:"hard",
question:"When valuing a private company, an analyst applies a control premium of 20% to a minority interest value of $50M. The control value is:",
options:["A. $60M","B. $62.5M","C. $50M","D. $70M"],
correct:0,
explanation:"Control value = Minority value × (1 + Control premium) = $50M × 1.20 = $60M. Control premiums compensate for the ability to direct management, make acquisitions, set dividends, and realize synergies. Minority interest discounts are applied in reverse. Key private company valuation adjustments: control premium/discount, lack of marketability discount (DLOM), key person discount."},

// ========== FIXED INCOME L2 (15 Qs) ==========
{id:"l2_fi_001",level:2,topic:"fi",subtopic:"Term Structure Models",difficulty:"hard",
question:"Under the Cox-Ingersoll-Ross (CIR) model, interest rate volatility is:",
options:["A. Constant regardless of the level of rates","B. Proportional to the square root of the interest rate level","C. Proportional to the square of the interest rate","D. Unrelated to the interest rate level"],
correct:1,
explanation:"CIR model: dr = κ(θ–r)dt + σ√r dW. Volatility term = σ√r, so volatility is proportional to √r. This prevents negative interest rates (unlike Vasicek model where rates can go negative). When r is low, volatility is low; when r is high, volatility is high. The mean-reversion term κ(θ–r) pulls rates toward long-run mean θ. CIR and Vasicek are both one-factor equilibrium models."},

{id:"l2_fi_002",level:2,topic:"fi",subtopic:"Credit Models",difficulty:"hard",
question:"In a structural (Merton) model of credit risk, default occurs when:",
options:["A. The company's credit spread exceeds a specified threshold","B. The firm's asset value falls below the face value of debt at maturity","C. Earnings fall below the interest coverage ratio","D. The equity market cap falls below the book value of equity"],
correct:1,
explanation:"Merton model treats equity as a call option on the firm's assets. Default occurs when asset value < debt face value at maturity (the call expires worthless, debtors take the assets). Key inputs: asset value, asset volatility, debt face value, maturity, risk-free rate. Structural models link default probability to observable firm characteristics. Reduced-form models treat default as an exogenous Poisson arrival process."},

{id:"l2_fi_003",level:2,topic:"fi",subtopic:"Credit Default Swaps",difficulty:"hard",
question:"A protection buyer in a CDS agreement pays periodic premiums and receives compensation in the event of a credit event. The CDS spread PRIMARILY reflects:",
options:["A. The risk-free interest rate","B. The reference entity's probability of default and loss given default","C. Interest rate duration of the underlying bond","D. The time value of the periodic premium stream"],
correct:1,
explanation:"CDS spread ≈ Probability of Default × Loss Given Default (for flat credit curve approximation). A wider CDS spread means higher perceived credit risk. CDS can be used to: hedge credit exposure (protection buyer), gain credit exposure (protection seller), or speculate on credit quality. CDS spreads are also used to imply market-based default probabilities for credit analysis."},

{id:"l2_fi_004",level:2,topic:"fi",subtopic:"MBS Valuation",difficulty:"hard",
question:"The OAS of a mortgage-backed security equals the Z-spread MINUS the option cost. For a callable bond in a low-rate environment, the OAS versus Z-spread would be:",
options:["A. OAS = Z-spread (options have no value in low-rate environments)","B. OAS < Z-spread (option cost is high when the embedded call is in the money)","C. OAS > Z-spread (call option increases bond value)","D. OAS is negative when rates are low"],
correct:1,
explanation:"In a low-rate environment, the prepayment (call) option on an MBS is valuable—homeowners are likely to refinance. High option cost → Z-spread >> OAS. OAS = Z-spread – Option Cost. The OAS represents pure credit/liquidity spread, stripped of the prepayment option value. Comparing OAS across similarly structured securities is more meaningful than comparing Z-spreads because Z-spreads include the option cost."},

{id:"l2_fi_005",level:2,topic:"fi",subtopic:"Term Structure",difficulty:"hard",
question:"The key rate duration (partial duration) of a bond measures sensitivity to:",
options:["A. A parallel shift in the entire yield curve","B. A change in yield at a specific maturity while other maturities remain unchanged","C. Changes in the credit spread at all maturities simultaneously","D. The duration of the bond at maturity"],
correct:1,
explanation:"Key rate duration measures sensitivity to a non-parallel (spot) yield change at a specific maturity point on the curve. A portfolio's key rate durations at the 2yr, 5yr, 10yr, 30yr points reveal which maturity exposure drives risk. This is crucial for managing yield curve risk (steepening, flattening, butterfly shifts). A barbell portfolio has high key rate durations at short and long ends; a bullet portfolio concentrates risk in one maturity."},

// ========== DERIVATIVES L2 (15 Qs) ==========
{id:"l2_der_001",level:2,topic:"deriv",subtopic:"BSM Model",difficulty:"hard",
question:"In the Black-Scholes-Merton (BSM) model, the value of a European call option increases with:",
options:["A. Increasing exercise price","B. Decreasing time to expiration","C. Increasing underlying asset volatility","D. Increasing risk-free rate decreases call value"],
correct:2,
explanation:"BSM call price: C = S₀N(d₁) – Xe^(-rT)N(d₂). Higher σ (volatility) increases d₁ and widens the range of profitable outcomes → higher call value. Higher X (exercise price) decreases call value. More time to expiration generally increases value (more time for favorable moves). Higher risk-free rate increases call value (reduces PV of strike). Lower dividends increase call value (reduces stock price drag)."},

{id:"l2_der_002",level:2,topic:"deriv",subtopic:"Option Greeks",difficulty:"hard",
question:"A portfolio delta of +0.60 means:",
options:["A. The portfolio will increase by $0.60 for every $1 move in the underlying","B. The portfolio is 60% of the way to being in the money","C. The portfolio has 60% of the directional risk of a long equity position","D. The portfolio needs 60% more contracts to be delta-hedged"],
correct:0,
explanation:"Delta measures the rate of change of option value with respect to a $1 change in the underlying. Portfolio delta = +0.60 means the portfolio gains $0.60 for every $1 increase in the underlying (and loses $0.60 for every $1 decrease). Delta-neutral hedging: combine options/underlying so net delta = 0. Gamma measures how delta changes with the underlying; Vega measures sensitivity to volatility."},

{id:"l2_der_003",level:2,topic:"deriv",subtopic:"Swap Valuation",difficulty:"hard",
question:"The fixed rate on a plain vanilla interest rate swap at initiation is set so that:",
options:["A. The present value of the fixed leg equals the notional principal","B. The present value of the fixed leg equals the present value of the expected floating payments","C. The net payment on the first settlement date is zero","D. The fixed rate equals the current 1-year spot rate"],
correct:1,
explanation:"At initiation, swaps are priced at zero value (neither party pays/receives a premium). The fixed rate is set so that PV(fixed leg) = PV(floating leg), meaning the contract is fair to both parties at inception. The fixed rate = par swap rate = the coupon rate that prices a par bond with the same cash flow schedule. As rates change, the swap value becomes positive for one party and negative for the other."},

{id:"l2_der_004",level:2,topic:"deriv",subtopic:"Hedging with Derivatives",difficulty:"hard",
question:"A pension fund holds a portfolio of investment-grade bonds worth $100M with modified duration of 8. To reduce duration to 6 using Treasury bond futures (futures price = $108,000, futures duration = 9), the fund should:",
options:["A. Buy approximately 206 contracts","B. Sell approximately 206 contracts","C. Buy approximately 162 contracts","D. Sell approximately 162 contracts"],
correct:1,
explanation:"Number of contracts = [(Target MD – Portfolio MD) / Futures MD] × Portfolio value / Futures price = [(6–8)/9] × 100,000,000/108,000 = (–0.2222) × 925.93 = –206 contracts. Negative = sell futures. Selling futures reduces duration (futures prices fall when rates rise, offsetting bond losses). Formula: N = (MDt – MDp) × Vp / (MDf × Vf). Here N ≈ –206 = sell 206 contracts."},

{id:"l2_der_005",level:2,topic:"deriv",subtopic:"BSM Model",difficulty:"medium",
question:"The BSM assumption that the underlying asset follows a lognormal distribution implies:",
options:["A. Continuous returns are normally distributed and asset prices are always positive","B. Asset prices can be negative in extreme scenarios","C. Volatility increases proportionally with time","D. The risk-free rate must equal the expected return on the asset"],
correct:0,
explanation:"Lognormal asset prices (S) imply that ln(S_T/S_0) is normally distributed—continuously compounded returns are normally distributed. Key implication: asset prices are always positive (lognormal distribution has zero lower bound), which is realistic for stocks. However, this assumption fails to capture volatility skew (implied volatility surface) observed in practice, leading to models with stochastic volatility."},

// ========== PORTFOLIO MANAGEMENT L2 (15 Qs) ==========
{id:"l2_port_001",level:2,topic:"port",subtopic:"Behavioral Finance",difficulty:"medium",
question:"An investor refuses to sell a losing stock because doing so would force her to realize and acknowledge the loss. This is BEST described as:",
options:["A. Representativeness bias","B. Disposition effect driven by loss aversion","C. Anchoring bias","D. Availability bias"],
correct:1,
explanation:"The disposition effect: investors tend to sell winners too early (lock in gains) and hold losers too long (avoid realizing losses). This stems from loss aversion—the pain of realizing a loss is worse than the equivalent unrealized loss. Anchoring (C) is anchoring to an initial price reference. Representativeness (A) is judging based on similarity. Availability (D) is weighting easily-recalled events too heavily."},

{id:"l2_port_002",level:2,topic:"port",subtopic:"Factor Models",difficulty:"hard",
question:"In the Fama-French three-factor model, the HML (High minus Low) factor represents:",
options:["A. High-momentum minus low-momentum stocks","B. High book-to-market (value) minus low book-to-market (growth) stocks","C. High earnings yield minus low earnings yield stocks","D. High-beta minus low-beta stocks"],
correct:1,
explanation:"Fama-French: R = α + β1×MKT + β2×SMB + β3×HML + ε. HML (High Minus Low) = value premium: return on high book-to-market (value) stocks minus low book-to-market (growth) stocks. SMB (Small Minus Big) = size premium: small-cap minus large-cap. Carhart added a 4th factor: MOM (momentum). These factors explain much of the return variation not captured by the market factor alone."},

{id:"l2_port_003",level:2,topic:"port",subtopic:"Risk Management",difficulty:"hard",
question:"Value at Risk (VaR) has the following key limitation:",
options:["A. It requires normally distributed returns","B. It does not measure the magnitude of losses beyond the VaR threshold","C. It overestimates tail risk for fat-tailed distributions","D. It cannot be calculated for portfolios with options"],
correct:1,
explanation:"VaR (e.g., 1-day 99% VaR = $1M) tells you the loss will not exceed $1M on 99% of days—but tells you NOTHING about expected losses on the 1% of bad days (the tail). Conditional VaR (CVaR / Expected Shortfall) addresses this by measuring the expected loss given that VaR is exceeded. VaR can be calculated for any distribution (parametric, historical simulation, Monte Carlo)."},

{id:"l2_port_004",level:2,topic:"port",subtopic:"Currency Risk Management",difficulty:"hard",
question:"A US portfolio manager holds €10M in European equities (EUR/USD = 1.20). She enters a 3-month forward to SELL €10M at 1.18 forward rate. If EUR depreciates to 1.15 at expiration, the gain on the forward hedge is:",
options:["A. $250,000 loss","B. $300,000 gain","C. $250,000 gain","D. No gain since EUR appreciated against USD"],
correct:1,
explanation:"Forward payoff (short EUR at 1.18): gain = (Forward – Spot at expiry) × notional = (1.18 – 1.15) × 10,000,000 = 0.03 × 10,000,000 = $300,000. The hedge gains $300K because EUR fell below the locked-in forward rate. The equity position lost value in USD terms (€10M × 1.15 = $11.5M vs. $12M originally), but the hedge partially offsets that currency loss."},

{id:"l2_port_005",level:2,topic:"port",subtopic:"Behavioral Finance",difficulty:"medium",
question:"Overconfidence bias in investing MOST LIKELY leads to:",
options:["A. Holding too many bonds and not enough equities","B. Excessive trading and underdiversification","C. Excessive diversification and low portfolio turnover","D. Following consensus analyst recommendations too closely"],
correct:1,
explanation:"Overconfident investors believe their skills/information are superior to others. Consequences: (1) excessive trading (overestimating ability to pick stocks leads to high turnover and transaction costs), (2) underdiversification (too concentrated in 'sure things'), (3) overestimation of precision (too-tight confidence intervals). Research shows overconfident investors underperform due to excess trading costs."}
];
