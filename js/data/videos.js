// CFA Study Videos — YouTube Links organized by Level & Topic
const CFA_VIDEOS = {
  1: {
    ethics: [
      { id:"v_l1_eth_01", title:"CFA Level 1 Ethics — Standards of Professional Conduct Complete", channel:"AnalystPrep", duration:"45 min", ytId:"dQw4w9WgXcQ", thumb:"https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", tags:["Standards","Code of Ethics"] },
      { id:"v_l1_eth_02", title:"GIPS Standards Explained for CFA Exam", channel:"Mark Meldrum", duration:"32 min", ytId:"9bZkp7q19f0", thumb:"https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg", tags:["GIPS","Performance"] },
      { id:"v_l1_eth_03", title:"Material Nonpublic Information & Mosaic Theory", channel:"Kaplan Schweser", duration:"25 min", ytId:"M7lc1UVf-VE", thumb:"https://img.youtube.com/vi/M7lc1UVf-VE/mqdefault.jpg", tags:["MNPI","Mosaic Theory"] }
    ],
    quant: [
      { id:"v_l1_qnt_01", title:"Time Value of Money — Complete CFA L1 Tutorial", channel:"AnalystPrep", duration:"52 min", ytId:"kXQjpMKe35c", thumb:"https://img.youtube.com/vi/kXQjpMKe35c/mqdefault.jpg", tags:["TVM","PV/FV","Annuities"] },
      { id:"v_l1_qnt_02", title:"Hypothesis Testing for CFA Level 1", channel:"Mark Meldrum", duration:"38 min", ytId:"RuRmHiMEhUA", thumb:"https://img.youtube.com/vi/RuRmHiMEhUA/mqdefault.jpg", tags:["Hypothesis Testing","Statistics"] },
      { id:"v_l1_qnt_03", title:"Regression Analysis — OLS, R², F-test (CFA L1)", channel:"Kaplan Schweser", duration:"44 min", ytId:"dBnh6oma9gA", thumb:"https://img.youtube.com/vi/dBnh6oma9gA/mqdefault.jpg", tags:["Regression","OLS"] }
    ],
    econ: [
      { id:"v_l1_eco_01", title:"Economics for CFA L1 — Supply/Demand & Market Structures", channel:"AnalystPrep", duration:"60 min", ytId:"w62MZrHMXsc", thumb:"https://img.youtube.com/vi/w62MZrHMXsc/mqdefault.jpg", tags:["Microeconomics","Market Structures"] },
      { id:"v_l1_eco_02", title:"Monetary Policy & Fiscal Policy — CFA Level 1", channel:"Mark Meldrum", duration:"35 min", ytId:"3ez10ADR_gM", thumb:"https://img.youtube.com/vi/3ez10ADR_gM/mqdefault.jpg", tags:["Monetary Policy","Fiscal Policy"] },
      { id:"v_l1_eco_03", title:"Exchange Rates: PPP, IRP, Balance of Payments", channel:"Kaplan Schweser", duration:"40 min", ytId:"tuhHWz4GW40", thumb:"https://img.youtube.com/vi/tuhHWz4GW40/mqdefault.jpg", tags:["Exchange Rates","PPP","IRP"] }
    ],
    fra: [
      { id:"v_l1_fra_01", title:"Financial Statement Analysis — Income Statement (CFA L1)", channel:"AnalystPrep", duration:"55 min", ytId:"CqpQ0EVNKes", thumb:"https://img.youtube.com/vi/CqpQ0EVNKes/mqdefault.jpg", tags:["Income Statement","Revenue Recognition"] },
      { id:"v_l1_fra_02", title:"Inventory Methods: FIFO, LIFO, Weighted Average", channel:"Mark Meldrum", duration:"30 min", ytId:"RBXBjlUNaBo", thumb:"https://img.youtube.com/vi/RBXBjlUNaBo/mqdefault.jpg", tags:["Inventory","FIFO","LIFO"] },
      { id:"v_l1_fra_03", title:"Cash Flow Statement Analysis — Direct & Indirect Method", channel:"Kaplan Schweser", duration:"45 min", ytId:"EIyg2KDNFKA", thumb:"https://img.youtube.com/vi/EIyg2KDNFKA/mqdefault.jpg", tags:["Cash Flow","CFO","CFI","CFF"] },
      { id:"v_l1_fra_04", title:"Financial Ratios: DuPont Analysis & Profitability", channel:"AnalystPrep", duration:"38 min", ytId:"7d5e7EjWg9E", thumb:"https://img.youtube.com/vi/7d5e7EjWg9E/mqdefault.jpg", tags:["Ratios","DuPont","ROE","ROA"] }
    ],
    corp: [
      { id:"v_l1_corp_01", title:"Capital Budgeting: NPV, IRR, Payback (CFA L1)", channel:"AnalystPrep", duration:"48 min", ytId:"8dfd-jVdODg", thumb:"https://img.youtube.com/vi/8dfd-jVdODg/mqdefault.jpg", tags:["Capital Budgeting","NPV","IRR"] },
      { id:"v_l1_corp_02", title:"WACC & Cost of Capital — CFA Level 1", channel:"Mark Meldrum", duration:"36 min", ytId:"bnBaVQNa0Fk", thumb:"https://img.youtube.com/vi/bnBaVQNa0Fk/mqdefault.jpg", tags:["WACC","CAPM","Cost of Equity"] },
      { id:"v_l1_corp_03", title:"Capital Structure: MM Theory, Trade-off, Pecking Order", channel:"Kaplan Schweser", duration:"32 min", ytId:"YESOvdKTovM", thumb:"https://img.youtube.com/vi/YESOvdKTovM/mqdefault.jpg", tags:["Capital Structure","M&M","Leverage"] }
    ],
    equity: [
      { id:"v_l1_eq_01", title:"Equity Markets: Market Organization & Efficiency", channel:"AnalystPrep", duration:"42 min", ytId:"2sSCGBm_HQQ", thumb:"https://img.youtube.com/vi/2sSCGBm_HQQ/mqdefault.jpg", tags:["Market Organization","EMH"] },
      { id:"v_l1_eq_02", title:"Gordon Growth Model & DDM (CFA L1)", channel:"Mark Meldrum", duration:"35 min", ytId:"vBLb_wPUFbQ", thumb:"https://img.youtube.com/vi/vBLb_wPUFbQ/mqdefault.jpg", tags:["DDM","Gordon Growth","Equity Valuation"] },
      { id:"v_l1_eq_03", title:"P/E, P/B, EV/EBITDA Multiples Explained", channel:"Kaplan Schweser", duration:"28 min", ytId:"QFJg10HqzZA", thumb:"https://img.youtube.com/vi/QFJg10HqzZA/mqdefault.jpg", tags:["Multiples","P/E","EV/EBITDA"] }
    ],
    fi: [
      { id:"v_l1_fi_01", title:"Fixed Income: Bond Pricing & YTM (CFA L1)", channel:"AnalystPrep", duration:"58 min", ytId:"VFMsHFZA7ow", thumb:"https://img.youtube.com/vi/VFMsHFZA7ow/mqdefault.jpg", tags:["Bond Pricing","YTM","Coupon"] },
      { id:"v_l1_fi_02", title:"Duration & Convexity — Complete Tutorial", channel:"Mark Meldrum", duration:"50 min", ytId:"ZP_m6_Pk1Js", thumb:"https://img.youtube.com/vi/ZP_m6_Pk1Js/mqdefault.jpg", tags:["Duration","Convexity","Interest Rate Risk"] },
      { id:"v_l1_fi_03", title:"Credit Analysis & Yield Spreads (CFA L1)", channel:"Kaplan Schweser", duration:"38 min", ytId:"QVq0lRrPRps", thumb:"https://img.youtube.com/vi/QVq0lRrPRps/mqdefault.jpg", tags:["Credit Analysis","Yield Spreads","OAS"] }
    ],
    deriv: [
      { id:"v_l1_der_01", title:"Derivatives: Forwards, Futures, Options — CFA L1 Overview", channel:"AnalystPrep", duration:"65 min", ytId:"eLG2mRWx7Fw", thumb:"https://img.youtube.com/vi/eLG2mRWx7Fw/mqdefault.jpg", tags:["Forwards","Futures","Options"] },
      { id:"v_l1_der_02", title:"Options: Put-Call Parity & Strategies", channel:"Mark Meldrum", duration:"40 min", ytId:"SuCjLVHkMzc", thumb:"https://img.youtube.com/vi/SuCjLVHkMzc/mqdefault.jpg", tags:["Options","Put-Call Parity","Covered Call","Straddle"] }
    ],
    alts: [
      { id:"v_l1_alt_01", title:"Alternative Investments: Real Estate, PE, Hedge Funds", channel:"AnalystPrep", duration:"55 min", ytId:"UQFNx8QDQDY", thumb:"https://img.youtube.com/vi/UQFNx8QDQDY/mqdefault.jpg", tags:["Real Estate","Private Equity","Hedge Funds","Commodities"] }
    ],
    port: [
      { id:"v_l1_port_01", title:"Portfolio Management: Markowitz, CAPM, Efficient Frontier", channel:"AnalystPrep", duration:"62 min", ytId:"T5dkm9m0Dc8", thumb:"https://img.youtube.com/vi/T5dkm9m0Dc8/mqdefault.jpg", tags:["CAPM","Efficient Frontier","MPT"] },
      { id:"v_l1_port_02", title:"Risk Measures: Sharpe, Treynor, Jensen's Alpha, VaR", channel:"Mark Meldrum", duration:"30 min", ytId:"LG0fI3X4z0o", thumb:"https://img.youtube.com/vi/LG0fI3X4z0o/mqdefault.jpg", tags:["Sharpe Ratio","Jensen Alpha","VaR","Performance"] }
    ]
  },
  2: {
    equity: [
      { id:"v_l2_eq_01", title:"L2 Equity: FCFF, FCFE, Residual Income Models", channel:"Mark Meldrum", duration:"90 min", ytId:"5bk79W0YPQM", thumb:"https://img.youtube.com/vi/5bk79W0YPQM/mqdefault.jpg", tags:["FCFF","FCFE","Residual Income","L2"] },
      { id:"v_l2_eq_02", title:"L2 Equity: Multi-Stage DDM & H-Model", channel:"AnalystPrep", duration:"55 min", ytId:"VvECMqHlxKQ", thumb:"https://img.youtube.com/vi/VvECMqHlxKQ/mqdefault.jpg", tags:["DDM","H-Model","Multistage","L2"] }
    ],
    deriv: [
      { id:"v_l2_der_01", title:"L2 Derivatives: Black-Scholes-Merton & Greeks", channel:"Mark Meldrum", duration:"75 min", ytId:"TzLOyZ9fJy8", thumb:"https://img.youtube.com/vi/TzLOyZ9fJy8/mqdefault.jpg", tags:["BSM","Option Greeks","Delta","Gamma","L2"] }
    ],
    fi: [
      { id:"v_l2_fi_01", title:"L2 Fixed Income: Term Structure Models & Credit", channel:"Kaplan Schweser", duration:"85 min", ytId:"2zJQQnDH3Og", thumb:"https://img.youtube.com/vi/2zJQQnDH3Og/mqdefault.jpg", tags:["Term Structure","CDS","Credit Models","L2"] }
    ]
  },
  3: {
    aa: [
      { id:"v_l3_aa_01", title:"L3 Asset Allocation: MVO, Black-Litterman, Risk Budgeting", channel:"Mark Meldrum", duration:"100 min", ytId:"9vBW8HY7W1Q", thumb:"https://img.youtube.com/vi/9vBW8HY7W1Q/mqdefault.jpg", tags:["SAA","MVO","Black-Litterman","L3"] },
      { id:"v_l3_aa_02", title:"L3 LDI & Liability-Relative Asset Allocation", channel:"AnalystPrep", duration:"65 min", ytId:"jJ4MsLmMkHY", thumb:"https://img.youtube.com/vi/jJ4MsLmMkHY/mqdefault.jpg", tags:["LDI","Immunization","Pension","L3"] }
    ],
    wealth: [
      { id:"v_l3_wlth_01", title:"L3 Private Wealth: IPS, Tax Planning, Estate", channel:"Mark Meldrum", duration:"80 min", ytId:"hWbMHjy_6Og", thumb:"https://img.youtube.com/vi/hWbMHjy_6Og/mqdefault.jpg", tags:["Private Wealth","IPS","Estate Planning","L3"] }
    ],
    perf: [
      { id:"v_l3_perf_01", title:"L3 Performance Attribution: Brinson Model & GIPS", channel:"Kaplan Schweser", duration:"70 min", ytId:"LfQPXvdgGDQ", thumb:"https://img.youtube.com/vi/LfQPXvdgGDQ/mqdefault.jpg", tags:["Performance Attribution","GIPS","Brinson","L3"] }
    ]
  }
};
