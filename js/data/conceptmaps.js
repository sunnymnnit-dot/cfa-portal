// CFA Concept Maps — Mermaid.js Definitions
const CONCEPT_MAPS = {
  1: {
    ethics: {
      title: "Ethics & Standards Overview",
      diagram: `flowchart TD
    A["⚖ CFA Code & Standards"] --> B["Standard I\nProfessionalism"]
    A --> C["Standard II\nCapital Markets"]
    A --> D["Standard III\nDuties to Clients"]
    A --> E["Standard IV\nDuties to Employers"]
    A --> F["Standard V\nInvestment Analysis"]
    A --> G["Standard VI\nConflicts of Interest"]
    A --> H["Standard VII\nCFA Member Duties"]
    B --> B1["I-A Knowledge of Law\nMore strict standard applies"]
    B --> B2["I-B Independence\nDecline excessive gifts"]
    B --> B3["I-C No Misrepresentation\nNo plagiarism"]
    B --> B4["I-D No Misconduct"]
    C --> C1["II-A No MNPI Trading\nMosaic Theory OK"]
    C --> C2["II-B No Market\nManipulation"]
    D --> D1["III-A Fiduciary Duty\nClients First"]
    D --> D2["III-B Fair Dealing\nNot equal but fair"]
    D --> D3["III-C Suitability\nKnow your client"]
    style A fill:#c9a227,color:#000
    style B fill:#1c2128
    style C fill:#1c2128
    style D fill:#1c2128`
    },
    quant: {
      title: "Quantitative Methods Map",
      diagram: `flowchart LR
    A["📊 Quantitative\nMethods"] --> B["Time Value\nof Money"]
    A --> C["Statistics &\nProbability"]
    A --> D["Hypothesis\nTesting"]
    A --> E["Regression\nAnalysis"]
    B --> B1["FV/PV\nAnnuities\nPerpetuities"]
    B --> B2["EAR\nFisher Eq."]
    C --> C1["Mean/Variance\nSkew/Kurtosis"]
    C --> C2["Normal, t, F\nChi-square"]
    C --> C3["Bayes'\nTheorem"]
    D --> D1["H₀ vs H₁\nType I/II Errors"]
    D --> D2["z-test\nt-test\nF-test"]
    E --> E1["Simple OLS\nR² F-test t-test"]
    E --> E2["Violations:\nHeterosk.\nSerial Corr.\nMulticoll."]
    style A fill:#388bfd,color:#000`
    },
    fi: {
      title: "Fixed Income Relationships",
      diagram: `flowchart TD
    A["💵 Fixed Income"] --> B["Bond Pricing\n& Yields"]
    A --> C["Duration &\nConvexity"]
    A --> D["Credit\nAnalysis"]
    A --> E["Yield Curve\nTheories"]
    B --> B1["YTM: Discount\nall cash flows"]
    B --> B2["Spot Rates\nForward Rates"]
    B --> B3["Premium bond:\nCoupon > YTM"]
    C --> C1["Modified Duration\n%ΔP ≈ –D* × Δy"]
    C --> C2["Higher maturity\n= Higher duration"]
    C --> C3["Convexity\nCushions losses"]
    D --> D1["4 Cs: Capacity\nCollateral\nCharacter\nCovenants"]
    D --> D2["OAS = Z-spread\n– Option Cost"]
    E --> E1["Expectations Theory\nLiquidity Preference\nMarket Segmentation"]
    style A fill:#c9a227,color:#000`
    },
    equity: {
      title: "Equity Valuation Framework",
      diagram: `flowchart TD
    A["📈 Equity Valuation"] --> B["Dividend\nDiscount Model"]
    A --> C["Price\nMultiples"]
    A --> D["Free Cash\nFlow Models"]
    B --> B1["GGM: P = D₁/(r-g)"]
    B --> B2["g = ROE × Retention\ng < r always!"]
    B --> B3["Multi-stage DDM\nfor high growth firms"]
    C --> C1["Justified P/E\n= Payout/(r-g)"]
    C --> C2["P/B = (ROE-g)/(r-g)"]
    C --> C3["EV/EBITDA\ncapital-structure neutral"]
    D --> D1["FCFE\ndiscounted at r_e"]
    D --> D2["FCFF\ndiscounted at WACC"]
    style A fill:#3fb950,color:#000`
    },
    port: {
      title: "Portfolio Management & CAPM",
      diagram: `flowchart TD
    A["🎯 Portfolio\nManagement"] --> B["Portfolio\nMathematics"]
    A --> C["CAPM\n& SML"]
    A --> D["Performance\nMeasures"]
    B --> B1["E(Rp) = Σwi×Ri"]
    B --> B2["σ²p = wA²σA² + wB²σB²\n+ 2wAwB×Cov(A,B)"]
    B --> B3["Diversify: unique risk\nCannot diversify:\nsystematic risk"]
    C --> C1["E(R) = Rf + β×ERP"]
    C --> C2["β = Cov(Ri,Rm)/Var(Rm)"]
    C --> C3["Above SML = Undervalued\nBelow SML = Overvalued"]
    D --> D1["Sharpe=(Rp-Rf)/σ"]
    D --> D2["Treynor=(Rp-Rf)/β"]
    D --> D3["Jensen's α"]
    style A fill:#bc8cff,color:#000`
    },
    deriv: {
      title: "Derivatives Overview",
      diagram: `flowchart TD
    A["🔄 Derivatives"] --> B["Forwards\n& Futures"]
    A --> C["Options"]
    A --> D["Swaps"]
    B --> B1["Forward Price\nF = S×(1+r)^T"]
    B --> B2["Futures: daily\nmark-to-market"]
    B --> B3["Backwardation:\nF < S\nContango: F > S"]
    C --> C1["Call value = max(S-X,0)\nPut = max(X-S,0)"]
    C --> C2["Put-Call Parity:\nC + PV(X) = P + S"]
    C --> C3["Greeks: Δ Γ ν θ ρ"]
    C --> C4["Strategies:\nCovered Call\nProtective Put\nStraddle"]
    D --> D1["Fixed-for-floating\ninterest rate swap"]
    D --> D2["Benefits floating\npayer when rates rise"]
    style A fill:#d29922,color:#000`
    }
  },
  2: {
    equity: {
      title: "L2 Equity Valuation Models",
      diagram: `flowchart LR
    A["📈 L2 Equity\nValuation"] --> B["DDM\nModels"]
    A --> C["FCF\nModels"]
    A --> D["Residual\nIncome"]
    A --> E["Relative\nValuation"]
    B --> B1["GGM\nMulti-stage\nH-model"]
    C --> C1["FCFF → Firm Value\n÷ by WACC"]
    C --> C2["FCFE → Equity\n÷ by r_e"]
    D --> D1["RI = NI – r_e×BV"]
    D --> D2["P = BV + Σ PV(RI)"]
    E --> E1["P/E P/B P/S\nEV/EBITDA\nEV/Sales"]
    style A fill:#388bfd,color:#000`
    }
  },
  3: {
    aa: {
      title: "Asset Allocation Framework (L3)",
      diagram: `flowchart TD
    A["🥧 Asset Allocation\nL3"] --> B["SAA\nStrategic AA"]
    A --> C["TAA\nTactical AA"]
    A --> D["Optimization\nMethods"]
    A --> E["Risk\nBudgeting"]
    B --> B1["Long-term policy\nweights from IPS"]
    B --> B2["Based on CME\n& investor objectives"]
    C --> C1["Short-term\ndeviations from SAA"]
    C --> C2["Exploits mispricings\nrequires skill"]
    D --> D1["MVO\nBlack-Litterman\nResampling"]
    D --> D2["LDI for\npension funds"]
    E --> E1["RC_i = wi×∂σp/∂wi"]
    E --> E2["Risk Parity:\nequal risk contribution"]
    style A fill:#c9a227,color:#000`
    },
    wealth: {
      title: "Private Wealth Management",
      diagram: `flowchart TD
    A["💎 Private Wealth"] --> B["IPS\nDevelopment"]
    A --> C["Tax-Efficient\nInvesting"]
    A --> D["Estate\nPlanning"]
    A --> E["Concentrated\nPositions"]
    B --> B1["RRTTLU Framework\nReturn, Risk, Time\nTax, Liquidity\nLegal, Unique"]
    C --> C1["Asset Location:\nBonds in tax-deferred\nEquity in taxable"]
    C --> C2["Tax-loss harvesting\nGain deferral\nTax-efficient funds"]
    D --> D1["Wills & Trusts\nGifting strategies\nCharity planning"]
    E --> E1["Gradual sale\nCollar strategy\nExchange fund\nCharitable donation"]
    style A fill:#c9a227,color:#000`
    }
  }
};
