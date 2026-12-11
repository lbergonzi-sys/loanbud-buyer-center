/* Buyer Resource Center: all educational content.
   Editing rules (see CONTENT-SOURCES.md):
   - SBA figures cite SOP 50 10 8.1 (effective October 1, 2026) and must be re-checked when the SOP changes.
   - LoanBud screens, matches and coordinates. The lender decides. The SBA does not make the loan.
   - Never promise approval, rates, terms, timing or funding. No lender names, no internal credit boxes. */
(function (root) {
  'use strict';

  var SOP = 'SBA SOP 50 10 8.1 (effective October 1, 2026)';

  var groups = {
    prepare: 'Preparing to buy',
    financials: 'Business financials',
    evaluate: 'Evaluating a business',
    forward: 'Moving forward',
  };

  var lessons = [
    {
      title: 'Understand your cash requirements',
      group: 'prepare', icon: '$', minutes: 4,
      description: 'Look beyond the down payment to the cash you’ll need before and after closing.',
      intro: 'Your acquisition budget starts with a clear picture of the funds you can actually use. A balance on a statement is only the beginning: lenders look at where each dollar came from, whether it carries a repayment obligation, and what you will have left after closing.',
      points: [
        'List liquid assets separately from retirement funds, borrowed funds, gifts, and prospective investor contributions.',
        'Separate acquisition funds, transaction expenses, business working capital, and personal reserves.',
        'Consider the time needed to access funds, any taxes or penalties, and whether accounts are jointly held.',
        'Plan what you would have left immediately after closing. Post-closing reserves are part of readiness.',
      ],
      lender: [
        'Available and acceptable are different conclusions. Funds are traced from the original account through every transfer, and large recent deposits need an explanation.',
        'Under ' + SOP + ', your own unborrowed cash can cover the full equity injection. Seller debt, standby debt, and small minority investors together can generally cover no more than half of it, and only if they qualify.',
        'Gifts need a donor letter and proof of transfer with no repayment obligation. Borrowed funds and retirement-fund structures carry extra requirements, so involve your lender and your tax or legal advisor early.',
        'Tell your lender before you move money between accounts or change the source of your contribution.',
      ],
      documents: [
        'Recent personal bank and investment statements showing the funds and their history',
        'A gift letter, sale documents, or other proof for any funds that recently arrived',
      ],
      action: 'Create a source-of-funds worksheet with an amount, owner, availability date, restrictions, and supporting statement for each source.',
      takeaway: 'Having enough for a down payment does not necessarily mean having enough to complete and sustain an acquisition.',
    },
    {
      title: 'Define your purchasing power',
      group: 'prepare', icon: '▥', minutes: 4,
      description: 'Set a realistic search budget, including costs that sit outside the purchase price.',
      intro: 'The asking price is only one part of a transaction. Lenders work from total project cost: the purchase price plus financed working capital, closing and professional costs, and any equipment, inventory, or improvements in the plan.',
      points: [
        'Build a total project budget rather than using the purchase price alone.',
        'Treat any equity percentage as a planning assumption until your lender confirms the structure of your deal.',
        'Identify how seller financing or outside investment changes the sources and uses of funds.',
        'Check the business’s ability to support financing separately from the cash you can contribute.',
      ],
      lender: [
        'For a typical first-time acquisition, ' + SOP + ' sets a minimum equity injection of 10% of total project cost, not just the purchase price. Lenders may require more.',
        'A seller note does not automatically replace cash. It counts toward equity only if it meets the SBA’s conditions, and only up to half of the required injection.',
        'Financing generally cannot exceed what an independent business valuation and the business’s cash flow support. A price above that value has to be covered with more equity.',
        'Standard SBA 7(a) loans go up to $5 million. For larger acquisitions with a purchase price of $3 million or more, expect a quality-of-earnings review.',
      ],
      action: 'Use the purchasing power tool with several reserve and contribution assumptions. Treat the output as a starting point for discussion.',
      takeaway: 'A liquidity-based estimate is a search-planning tool. It does not establish what a lender will approve.',
    },
    {
      title: 'Connect your experience to the business',
      group: 'prepare', icon: '◎', minutes: 3,
      description: 'Identify your transferable strengths and the operating gaps you’ll need to fill.',
      intro: 'Buying a healthy company does not by itself show that you can run it. Your professional background can be highly relevant even if you have never owned a business in the industry. The task is to connect that experience to the work this business requires.',
      points: [
        'Map the seller’s actual weekly responsibilities, including sales, hiring, estimating, and operational decisions.',
        'Sort each responsibility: directly relevant experience, transferable with support, or a gap.',
        'Assess the availability of experienced managers and key employees.',
        'Develop a transition plan that explains how operational knowledge will transfer.',
      ],
      lender: [
        'A job title alone does not establish operating depth. Be ready to describe what you actually managed: people, budgets, customers, and results.',
        'For each gap, name the person, training, system, or seller support that will cover it, and when. A plan is credible when the person, scope, timing, and evidence are defined.',
        'Under ' + SOP + ', seller consulting after closing can generally run up to 24 months for a first-time acquisition. The terms belong in the purchase documents.',
      ],
      documents: ['A current resume that shows responsibilities, not just titles'],
      action: 'Build a three-column responsibility map: what the seller does, who will own it after closing, and what support is needed.',
      takeaway: 'Make the connection between your experience and the specific business clear, practical, and supportable.',
    },
    {
      title: 'Know your personal income needs',
      group: 'prepare', icon: '⌂', minutes: 3,
      description: 'Understand the income your household will need from the business.',
      intro: 'Your personal financial commitments continue after you buy a business. Understanding the household income gap helps you ask whether the business can support both your needs and its own obligations.',
      points: [
        'Review household spending and personal debt payments without double-counting expenses.',
        'Identify reliable outside income that will continue after the acquisition.',
        'Separate desired income from minimum household cash needs.',
        'Consider whether any job you keep is compatible with the time needed to run the business.',
      ],
      lender: [
        'Debt coverage is generally measured after paying the owner a reasonable salary. Planning on little or no pay to make the numbers work usually does not hold up.',
        'Lenders also look at global cash flow: the business and your household together. Personal debts on your credit report should match what you list.',
        'Tell your lender early if you plan to keep outside employment. It affects how they view your time in the business.',
      ],
      documents: [
        'A personal financial statement (SBA Form 413)',
        'Recent personal tax returns',
      ],
      action: 'Estimate monthly household costs and continuing after-tax outside income. Discuss taxes and business compensation separately with your advisor.',
      takeaway: 'A household cash shortfall is not the same as the gross salary or full cost the business must fund.',
    },
    {
      title: 'Look beyond advertised SDE',
      group: 'financials', icon: '≋', minutes: 4,
      description: 'Examine add-backs and understand which expenses will return after the sale.',
      intro: 'Seller’s discretionary earnings (SDE) can be a useful starting point, but an advertised figure is a claim, not accepted cash flow. Lenders rebuild cash flow from filed tax returns and current financial statements.',
      points: [
        'Reconcile the advertised earnings with financial statements, tax returns, and supporting records.',
        'Ask for documentation of each proposed add-back.',
        'Identify the cost of replacing owners or family members who perform essential work.',
        'Account for continuing expenses, your own pay, and new operating costs without deducting the same item twice.',
      ],
      lender: [
        'Expect each add-back to face four tests: Is it documented? Will it really stop? Will you avoid an equivalent cost? Is it counted only once?',
        'A “one-time” expense that shows up in more than one year is usually treated as recurring.',
        'Owner compensation is generally added back only above the salary you will need to draw.',
        'A broker’s summary or recast does not replace filed returns and current interim financials.',
      ],
      documents: [
        'Three years of business tax returns',
        'A current-year profit and loss statement and balance sheet',
        'Support for each add-back, such as invoices, payroll records, or statements',
      ],
      action: 'Classify each add-back as supported, partially supported, conflicting, or unknown. Record whether the cost would continue under your ownership.',
      takeaway: 'An expense disappearing for the seller does not mean it disappears for the buyer.',
    },
    {
      title: 'Understand debt service and coverage',
      group: 'financials', icon: '%', minutes: 4,
      description: 'See how available cash flow compares with the payments a deal would require.',
      intro: 'Debt service coverage compares the cash flow available to pay debt with the debt payments due over the same period. It is one of the first numbers a lender tests in an acquisition.',
      points: [
        'Use the same period for cash flow and debt service, such as one year.',
        'Include principal and interest on all debt in the deal, including seller-note payments that are not on full standby.',
        'Specify which expenses and owner compensation are already reflected in your cash-flow figure.',
        'Explore how the result changes if earnings fall or borrowing costs increase.',
      ],
      lender: [
        'Under ' + SOP + ', a typical first-time acquisition must show at least $1.25 of cash flow for every $1 of annual debt payments (1.25×).',
        'The test uses historical results: the last fiscal year or the average of the last two. Projections alone cannot meet the minimum.',
        'Coverage is measured after a reasonable owner salary. Seller debt that is not on full standby is counted, on no more than a 10-year repayment schedule.',
        'The minimum is a floor, not an approval. Lenders may set higher requirements and weigh many other factors.',
      ],
      documents: [
        'A business debt schedule listing each loan, balance, payment, and maturity',
        'The proposed terms of any seller note',
      ],
      action: 'Try the debt coverage tool with documented annual cash flow and annual debt service. Review the underlying definitions before relying on the result.',
      takeaway: 'Meeting a coverage minimum keeps a deal in the conversation. It does not guarantee financing.',
    },
    {
      title: 'Plan for working capital',
      group: 'financials', icon: '↻', minutes: 3,
      description: 'Prepare for the gap between paying expenses and collecting customer cash.',
      intro: 'A profitable business can still run short of cash. The timing of collections, inventory purchases, payroll, and vendor payments matters as much as the annual earnings figure.',
      points: [
        'Map receivable collection periods, inventory needs, and vendor payment terms.',
        'Identify payroll timing, seasonal swings, and customer deposits.',
        'Confirm which cash, receivables, payables, and inventory transfer in the sale.',
        'Keep operating working capital separate from your personal reserves.',
      ],
      lender: [
        'Working capital you finance becomes part of total project cost, so it also raises the equity you need to contribute.',
        'Lenders expect the amount to tie to a documented operating need, typically over the first 12 months, rather than a round number.',
        'How the letter of intent treats working capital, receivables, and inventory is one of the terms lenders compare with your financing request.',
      ],
      action: 'Build a weekly cash schedule for the transition period using the business’s actual collection and payment patterns.',
      takeaway: 'The business needs enough operating cash to bridge the period between expenses and receipts.',
    },
    {
      title: 'Evaluate contracts and recurring revenue',
      group: 'evaluate', icon: '▤', minutes: 3,
      description: 'Understand what revenue may continue through a change of ownership.',
      intro: '“Recurring revenue” is a claim to verify. Signed contracts, repeat customers, backlog, and a sales pipeline are different things. Understand what supports each revenue stream and what changes when the owner changes.',
      points: [
        'Review renewal, termination, assignment, and change-of-control provisions with counsel.',
        'Identify customer and landlord consent requirements and who is responsible for obtaining them.',
        'Evaluate pricing obligations and profitability, not just contract revenue.',
        'Separate contracted revenue, backlog, repeat purchases, and prospective sales.',
      ],
      lender: [
        'Revenue claims are checked against contracts, customer reports, and tax returns.',
        'A lease assignment or landlord consent is a standard requirement when the business operates from leased space.',
        'Under ' + SOP + ', earnouts are not permitted in SBA 7(a) acquisitions. If you want part of the price to depend on future performance, raise the structure with your lender before you sign anything.',
      ],
      documents: [
        'Copies of material customer contracts and the lease',
        'A revenue report by customer for the last two to three years',
      ],
      action: 'Create a contract register showing expiration dates, consent requirements, renewal terms, and the person responsible for each customer relationship.',
      takeaway: 'Do not assume a contract or recurring customer relationship will automatically remain in place after closing.',
    },
    {
      title: 'Understand customer concentration',
      group: 'evaluate', icon: '◉', minutes: 3,
      description: 'Examine how much the business depends on its largest customer relationships.',
      intro: 'A small number of major customers can have a large effect on a business. Understanding the relationships behind those sales is essential to judging how durable they are.',
      points: [
        'Calculate the revenue share of the largest customer and of the top five and ten customers.',
        'Review customer retention, buying trends, and the seller’s personal involvement.',
        'Distinguish contractual commitments from informal relationships.',
        'Model the effect of losing a major customer on margin, overhead coverage, and debt payments.',
      ],
      lender: [
        'Lenders commonly ask for a customer concentration schedule with the financial package.',
        'There is no single percentage that decides the question. What matters is how the relationship is secured and what happens to debt coverage if it ends.',
      ],
      documents: ['A customer concentration schedule: revenue by customer, by year'],
      action: 'Build a customer concentration schedule and a downside scenario that considers cost behavior as well as lost revenue.',
      takeaway: 'Concentration requires investigation and a retention plan. A percentage alone does not explain the full risk.',
    },
    {
      title: 'Identify licensing requirements',
      group: 'evaluate', icon: '✓', minutes: 3,
      description: 'Find the permissions and qualifications the business needs to keep operating.',
      intro: 'Licenses and certifications may belong to the company, the seller, or an employee. The acquisition plan must identify who holds each one and how the business will keep operating lawfully.',
      points: [
        'Inventory required licenses, permits, and certifications for the specific business and jurisdiction.',
        'Confirm ownership, transferability, qualification requirements, and timing with the relevant authority or counsel.',
        'Identify dependence on licensed employees and what happens if they leave.',
        'Resolve the operating plan before closing instead of assuming existing approvals will carry over.',
      ],
      lender: [
        'Licensing is reviewed as a condition of the purchase agreement and of financing. An unresolved license gap can delay or condition a closing.',
        'Licensing rules vary by state and industry. Your lender will rely on the issuing authority and your counsel, not on assumptions.',
      ],
      documents: ['Copies of current business licenses, permits, and certifications'],
      action: 'Build a licensing register with the issuing authority, current holder, renewal date, transfer steps, and responsible person.',
      takeaway: 'The business needs a confirmed path to lawful operation from the first day of ownership.',
    },
    {
      title: 'Assess key people and owner dependency',
      group: 'evaluate', icon: '♧', minutes: 3,
      description: 'Find the people, relationships, and knowledge that keep the business running.',
      intro: 'The seller may be the business’s lead salesperson, estimator, technical expert, or main customer contact. Understanding those roles makes the transition plan concrete.',
      points: [
        'Map responsibilities across active owners, managers, and key employees.',
        'Assess compensation, tenure, customer relationships, and willingness to stay.',
        'Estimate replacement and hiring needs and reflect them in the operating plan.',
        'Define seller training, knowledge transfer, and transition milestones.',
      ],
      lender: [
        'Dependence on a single person, undefined seller support, and a missing key-employee plan are common reasons a lender asks for more before moving forward.',
        'Write the transition plan in three parts: what must be in place before closing, what happens in the first 30 days, and what the seller must hand over before their support ends.',
        'Define seller support specifically: services, hours, duration, access, and compensation.',
      ],
      documents: ['An employee list with roles and tenure', 'A draft transition or consulting agreement'],
      action: 'Draft a transition responsibility map and identify the roles that need a backup plan.',
      takeaway: 'Continuity depends on preserving the people and knowledge that support revenue and operations.',
    },
    {
      title: 'Get ready before submitting an LOI',
      group: 'forward', icon: '☑', minutes: 4,
      description: 'Bring your financial, operational, and continuity questions into one checklist.',
      intro: 'A pre-offer review surfaces unanswered questions before you invest more time and money in a transaction. A letter of intent (LOI) is often nonbinding, but its terms shape everything that follows, including your financing.',
      points: [
        'Review funding sources, personal reserves, and household income needs.',
        'Identify operational experience gaps, licensing dependencies, and critical employees.',
        'Assess financial evidence, earnings adjustments, debt coverage, working capital, and equipment needs.',
        'Review major customer relationships, material contracts, and the ownership transition plan.',
      ],
      lender: [
        'Lenders compare the LOI with your financing request: price, asset or stock purchase, seller-note terms, equity injection, working capital, inventory, real estate, transition, and closing conditions.',
        'A later change to the price, the buying entity, or the seller note can reopen requirements you thought were settled.',
        'The path after an LOI is application, underwriting, diligence, conditions, closing, and transition. A prequalification or a complete checklist at any step is not an approval.',
      ],
      documents: [
        'About you: personal financial statement (SBA Form 413), personal tax returns, resume, and proof of your equity source',
        'About the business: three years of tax returns, current profit and loss statement and balance sheet, debt schedule, and bank statements',
        'About the deal: the LOI, sources and uses of funds, seller-note terms, and transition terms',
      ],
      action: 'Complete the readiness checklist and bring the unresolved items to your lender and transaction advisors.',
      takeaway: 'A completed checklist is preparation for further review, not a substitute for due diligence or financing approval.',
    },
  ];

  var checkpoints = [
    { name: 'Personal financial readiness', items: [
      'Equity source identified and traceable with statements',
      'Personal financial statement, tax returns, and resume ready',
      'Personal post-closing reserves planned',
      'Minimum household income needs estimated',
    ] },
    { name: 'Operational readiness', items: [
      'Relevant experience mapped to the business',
      'Seller transition and consulting terms defined',
      'Licensing requirements and solutions identified',
      'Critical employees and retention needs assessed',
    ] },
    { name: 'Business financial readiness', items: [
      'Three years of tax returns, current financials, and debt schedule requested',
      'Each add-back tested and documented',
      'Coverage tested on historical cash flow after owner salary',
      'Working capital and equipment needs evaluated',
    ] },
    { name: 'Business continuity', items: [
      'Customer concentration reviewed',
      'Contract and lease transfer requirements reviewed',
      'Seller’s customer relationships understood',
      'LOI terms aligned with the financing plan',
    ] },
  ];

  /* Which module each checkpoint's "Learn more" opens (0-based). */
  var checkLesson = [0, 3, 1, 3, 2, 10, 9, 10, 4, 4, 5, 6, 8, 7, 8, 11];

  /* Which calculator a module links to (module index -> tool key). */
  var lessonTool = { 1: 'budget', 3: 'salary', 5: 'debt' };

  var tools = {
    budget: {
      name: 'purchasing power tool',
      kicker: 'PURCHASING POWER',
      title: 'What could your budget look like?',
      resultLabel: 'Illustrative project budget',
      note: 'Formula: (liquid funds − personal reserves) ÷ equity rate = total project cost. Project cost includes working capital and transaction expenses, not only the price. The 10% example is the SBA minimum for a typical first-time acquisition under SOP 50 10 8.1; lenders may require more. This tool does not test cash flow, valuation, or loan-size limits.',
      fields: [
        { id: 'cash', label: 'Available liquid funds ($)', example: 150000, min: 0, max: 100000000, hint: 'Your own funds, before setting reserves aside.' },
        { id: 'reserve', label: 'Personal cash reserves ($)', example: 50000, min: 0, max: 100000000, hint: 'Kept outside the project for after closing.' },
        { id: 'equity', label: 'Assumed equity contribution (%)', example: 10, min: 1, max: 100, hint: 'Share of total project cost you contribute. Confirm with your lender.' },
      ],
    },
    debt: {
      name: 'debt coverage tool',
      kicker: 'DEBT COVERAGE',
      title: 'How does cash flow cover debt?',
      resultLabel: 'Illustrative coverage ratio',
      note: 'Formula: annual cash available for debt ÷ annual debt service. Under SOP 50 10 8.1 the SBA minimum for a typical first-time acquisition is 1.25×, tested on historical results. Lenders define cash flow in their own way and may require more. This ratio does not determine eligibility.',
      fields: [
        { id: 'flow', label: 'Annual cash available for debt ($)', example: 250000, min: 0, max: 100000000, hint: 'Historical cash flow after ongoing expenses and a reasonable owner salary.' },
        { id: 'service', label: 'Total annual debt payments ($)', example: 200000, min: 0, max: 100000000, positive: true, hint: 'Principal and interest on all debt, including seller-note payments.' },
      ],
    },
    salary: {
      name: 'personal income tool',
      kicker: 'PERSONAL INCOME NEEDS',
      title: 'What must your household cover?',
      resultLabel: 'Annual household income gap',
      note: 'Taxes, payroll costs, benefits, and business obligations are not included, so this is not a gross salary. Lenders also review household and business cash flow together.',
      fields: [
        { id: 'living', label: 'Monthly living costs ($)', example: 6000, min: 0, max: 1000000, hint: 'Exclude debt payments entered separately below.' },
        { id: 'personalDebt', label: 'Monthly personal debt payments ($)', example: 2000, min: 0, max: 1000000, hint: 'Do not count an expense already included above.' },
        { id: 'outside', label: 'Monthly continuing net income ($)', example: 3000, min: 0, max: 1000000, hint: 'After-tax outside income expected to continue.' },
      ],
    },
  };

  var meta = {
    reviewed: 'December 2026',
    sop: SOP,
    moduleNote: 'Educational overview, last reviewed December 2026. SBA figures reflect SOP 50 10 8.1, effective October 1, 2026. Requirements vary by lender and transaction; your lender makes all credit decisions.',
    checklistDisclaimer: 'Completion is not financing approval, a prequalification, or a substitute for due diligence.',
  };

  lessons.forEach(function (l) {
    ['points', 'lender', 'documents'].forEach(function (k) { if (l[k]) l[k] = l[k].filter(Boolean); });
  });

  var api = { groups: groups, lessons: lessons, checkpoints: checkpoints, checkLesson: checkLesson, lessonTool: lessonTool, tools: tools, meta: meta };
  root.BRC = root.BRC || {};
  root.BRC.content = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* Buyer Resource Center: input parsing and planning formulas.
   Pure functions with no DOM access, so they run in the browser and in Node tests. */
(function (root) {
  'use strict';

  var GROUPED = /^\d{1,3}(,\d{3})+(\.\d+)?$/;
  var PLAIN = /^(\d+(\.\d*)?|\.\d+)$/;

  /** Parses what a person types into a money or percent field.
   *  Accepts "150000", "150,000", "$150,000.50", "10%", " 10 ".
   *  Returns { ok: true, value } or { ok: false, reason: 'required' | 'negative' | 'number' }. */
  function parseAmount(raw) {
    var text = String(raw == null ? '' : raw).trim();
    if (text === '') return { ok: false, reason: 'required' };
    var negative = /^[-−(]/.test(text);
    text = text.replace(/^[-−]/, '').replace(/^\((.*)\)$/, '$1');
    text = text.replace(/^\$\s*/, '').replace(/\s*%$/, '').replace(/\s+/g, '');
    if (!(GROUPED.test(text) || PLAIN.test(text))) return { ok: false, reason: 'number' };
    var value = Number(text.replace(/,/g, ''));
    if (!Number.isFinite(value)) return { ok: false, reason: 'number' };
    if (negative && value !== 0) return { ok: false, reason: 'negative' };
    return { ok: true, value: value };
  }

  /** Validates one field against its spec { label, min, max, positive }.
   *  Returns { value, error } where error is '' when the value is usable. */
  function validateField(spec, raw) {
    var parsed = parseAmount(raw);
    var name = spec.label.replace(/ \(.*\)$/, '');
    if (!parsed.ok) {
      if (parsed.reason === 'required') return { value: null, error: name + ' is required.' };
      if (parsed.reason === 'negative') return { value: null, error: name + ' cannot be negative.' };
      return { value: null, error: name + ' must be a number, for example 150000 or 150,000.' };
    }
    var n = parsed.value;
    if (spec.positive && n <= 0) return { value: null, error: name + ' must be greater than zero.' };
    if (n < spec.min) return { value: null, error: name + ' must be at least ' + spec.min.toLocaleString('en-US') + '.' };
    if (n > spec.max) return { value: null, error: name + ' must be ' + spec.max.toLocaleString('en-US') + ' or less.' };
    return { value: n, error: '' };
  }

  /** Illustrative total project budget supported by a cash contribution.
   *  total = (liquid funds - personal reserves) / (equity % / 100) */
  function projectBudget(cash, reserve, equityPercent) {
    if (reserve > cash) return { ok: false, reason: 'reserves-exceed-funds' };
    var contribution = cash - reserve;
    var total = contribution / (equityPercent / 100);
    return { ok: true, contribution: contribution, total: total, financed: total - contribution };
  }

  /** Coverage ratio = annual cash available for debt / annual debt service. */
  function debtCoverage(cashFlow, debtService) {
    if (!(debtService > 0)) return { ok: false, reason: 'no-debt-service' };
    var ratio = cashFlow / debtService;
    return { ok: true, ratio: ratio, cushion: cashFlow - debtService };
  }

  /** Annual household cash gap = max(0, living + personal debt - continuing net income) x 12. */
  function householdGap(living, personalDebt, outsideIncome) {
    var monthly = Math.max(0, living + personalDebt - outsideIncome);
    return { ok: true, monthlyCosts: living + personalDebt, monthlyGap: monthly, annualGap: monthly * 12 };
  }

  function formatMoney(n) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
  }

  /** Formats a parsed number back into a field: grouped thousands, up to 2 decimals. */
  function formatInput(n) {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n);
  }

  var api = {
    parseAmount: parseAmount,
    validateField: validateField,
    projectBudget: projectBudget,
    debtCoverage: debtCoverage,
    householdGap: householdGap,
    formatMoney: formatMoney,
    formatInput: formatInput,
  };
  root.BRC = root.BRC || {};
  root.BRC.calc = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* Buyer Resource Center: progress storage.
   Everything stays in the visitor's browser. Works without storage (private mode, blocked cookies)
   by falling back to memory, and reports that through `persistent`. */
(function (root) {
  'use strict';

  var KEY = 'loanbud-buyer-center-v1';
  var LEGACY_KEY = 'loanbud-buyer-demo-v1';
  var SCHEMA = 1;

  function cleanIndexList(list, limit) {
    if (!Array.isArray(list)) return [];
    var seen = {};
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (Number.isInteger(n) && n >= 0 && n < limit && !seen[n]) {
        seen[n] = true;
        out.push(n);
      }
    }
    return out;
  }

  /** Turns anything read from storage into a valid state object. Never throws. */
  function sanitize(raw, limits) {
    var data = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    var inputs = {};
    if (data.inputs && typeof data.inputs === 'object' && !Array.isArray(data.inputs)) {
      Object.keys(data.inputs).slice(0, 40).forEach(function (k) {
        var v = data.inputs[k];
        if (/^[a-zA-Z]{1,24}$/.test(k) && typeof v === 'string' && v.length <= 24) inputs[k] = v;
      });
    }
    return {
      v: SCHEMA,
      viewed: cleanIndexList(data.viewed, limits.modules),
      checked: cleanIndexList(data.checked, limits.checkpoints),
      inputs: inputs,
    };
  }

  function parse(text) {
    try {
      return JSON.parse(text);
    } catch (e) {
      return null;
    }
  }

  /** Creates a store. `storage` is injectable for tests; defaults to window.localStorage. */
  function createStore(limits, storage) {
    var backend = null;
    try {
      backend = storage === undefined ? root.localStorage : storage;
      if (backend) {
        backend.setItem(KEY + ':probe', '1');
        backend.removeItem(KEY + ':probe');
      }
    } catch (e) {
      backend = null;
    }

    var state = sanitize(null, limits);
    if (backend) {
      try {
        var current = backend.getItem(KEY);
        if (current !== null) {
          state = sanitize(parse(current), limits);
        } else {
          var legacy = backend.getItem(LEGACY_KEY);
          if (legacy !== null) {
            state = sanitize(parse(legacy), limits);
            backend.setItem(KEY, JSON.stringify(state));
            backend.removeItem(LEGACY_KEY);
          }
        }
      } catch (e) {
        backend = null;
      }
    }

    var store = {
      key: KEY,
      state: state,
      persistent: !!backend,
      save: function () {
        if (!backend) return false;
        try {
          backend.setItem(KEY, JSON.stringify(store.state));
          return true;
        } catch (e) {
          store.persistent = false;
          backend = null;
          return false;
        }
      },
      /** Re-reads state written by another tab. Returns true when something changed. */
      reload: function (text) {
        var next = sanitize(parse(text), limits);
        var changed = JSON.stringify(next) !== JSON.stringify(store.state);
        store.state = next;
        return changed;
      },
    };
    return store;
  }

  var api = { KEY: KEY, LEGACY_KEY: LEGACY_KEY, sanitize: sanitize, createStore: createStore };
  root.BRC = root.BRC || {};
  root.BRC.store = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* Buyer Resource Center: visitor registration (name, email, phone).
   Validates the three fields and builds the HubSpot Forms submission.
   The only data this site sends anywhere is this one submission to LoanBud's HubSpot form. */
(function (root) {
  'use strict';

  /* Set formId to the HubSpot form GUID. If it is empty the registration window is not shown. */
  var config = {
    portalId: '8634938',
    formId: 'fc8dbb76-d419-46b5-98f1-08cb3764bb7a',
    endpoint: 'https://api.hsforms.com/submissions/v3/integration/submit/',
    privacyUrl: 'https://loanbud.com/privacy-policy/',
    flagKey: 'loanbud-buyer-center-registered',
    pageName: 'Buyer Resource Center',
  };

  function clean(value, max) {
    return String(value === null || value === undefined ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
  }

  function validateName(raw) {
    var value = clean(raw, 80);
    if (!value) return { value: '', error: 'Enter your name.' };
    if (value.length < 2 || !/[A-Za-zÀ-ɏ]/.test(value)) return { value: value, error: 'Enter your first and last name.' };
    if (/[<>@\/\\]|https?:/i.test(value)) return { value: value, error: 'Use letters only in your name.' };
    return { value: value, error: '' };
  }

  function validateEmail(raw) {
    var value = clean(raw, 120).toLowerCase();
    if (!value) return { value: '', error: 'Enter your email address.' };
    if (!/^[^\s@<>()"',;:\\]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(value) || value.indexOf('..') !== -1) {
      return { value: value, error: 'Enter a valid email address, like name@example.com.' };
    }
    return { value: value, error: '' };
  }

  function validatePhone(raw) {
    var text = clean(raw, 30);
    if (!text) return { value: '', error: 'Enter your phone number.' };
    if (!/^\+?[0-9 ().\-]+$/.test(text)) return { value: text, error: 'Use digits only in your phone number.' };
    var digits = text.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) return { value: text, error: 'Enter a phone number with 10 to 15 digits, including area code.' };
    return { value: (text.charAt(0) === '+' ? '+' : '') + digits, error: '' };
  }

  function splitName(full) {
    var parts = clean(full, 80).split(' ');
    return { first: parts[0] || '', last: parts.slice(1).join(' ') };
  }

  /** Checks all three fields. Returns { ok, values, errors } and never throws. */
  function validate(input) {
    var data = input || {};
    var name = validateName(data.name), email = validateEmail(data.email), phone = validatePhone(data.phone);
    return {
      ok: !name.error && !email.error && !phone.error,
      values: { name: name.value, email: email.value, phone: phone.value },
      errors: { name: name.error, email: email.error, phone: phone.error },
    };
  }

  /** Body for the HubSpot Forms v3 submission endpoint. */
  function buildSubmission(values, pageUri) {
    var n = splitName(values.name);
    var fields = [
      { objectTypeId: '0-1', name: 'firstname', value: n.first },
      { objectTypeId: '0-1', name: 'email', value: values.email },
      { objectTypeId: '0-1', name: 'phone', value: values.phone },
    ];
    if (n.last) fields.splice(1, 0, { objectTypeId: '0-1', name: 'lastname', value: n.last });
    return { fields: fields, context: { pageUri: String(pageUri || '').split('#')[0].split('?')[0], pageName: config.pageName } };
  }

  function submitUrl() {
    return config.endpoint + encodeURIComponent(config.portalId) + '/' + encodeURIComponent(config.formId);
  }

  var api = {
    config: config, validate: validate, validateName: validateName, validateEmail: validateEmail,
    validatePhone: validatePhone, splitName: splitName, buildSubmission: buildSubmission, submitUrl: submitUrl,
  };
  root.BRC = root.BRC || {};
  root.BRC.lead = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* Buyer Resource Center: user interface.
   Depends on BRC.content (content.js), BRC.calc (calc.js), BRC.store (store.js) and BRC.lead (lead.js). */
(function () {
  'use strict';

  var content = window.BRC.content;
  var calc = window.BRC.calc;
  var lessons = content.lessons;
  var groups = content.groups;
  var checkpoints = content.checkpoints;
  var tools = content.tools;
  var TOTAL_MODULES = lessons.length;
  var TOTAL_CHECKS = checkpoints.reduce(function (n, g) { return n + g.items.length; }, 0);

  var store = window.BRC.store.createStore({ modules: TOTAL_MODULES, checkpoints: TOTAL_CHECKS });
  var state = store.state;

  var category = 'all';
  var opener = null;
  var activeTool = 'budget';

  function $(selector) { return document.querySelector(selector); }
  function $all(selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); }
  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function list(items) { return '<ul>' + items.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>'; }
  function persist() {
    var saved = store.save();
    var note = $('#storage-note');
    if (note) note.hidden = saved;
    return saved;
  }

  /* ---------- Learning center ---------- */

  function searchText(l) {
    return [l.title, groups[l.group], l.description, l.intro, l.points.join(' '), (l.lender || []).join(' '), (l.documents || []).join(' '), l.action, l.takeaway]
      .join(' ').toLowerCase();
  }

  function renderModules() {
    var q = $('#search').value.trim().toLowerCase().replace(/\s+/g, ' ');
    var filtered = lessons
      .map(function (l, i) { return { l: l, id: i }; })
      .filter(function (x) { return (category === 'all' || x.l.group === category) && searchText(x.l).indexOf(q) !== -1; });

    $('#modules').innerHTML = filtered.map(function (x) {
      var l = x.l, viewed = state.viewed.indexOf(x.id) !== -1;
      return '<article class="module-card"><div class="card-top"><span class="card-icon" aria-hidden="true">' + esc(l.icon) +
        '</span><span class="card-meta">MODULE ' + String(x.id + 1).padStart(2, '0') + '</span></div><div class="card-body"><span class="card-type">' +
        esc(groups[l.group]) + '</span><h3>' + esc(l.title) + '</h3><p>' + esc(l.description) + '</p><div class="card-bottom"><span class="' +
        (viewed ? 'viewed' : '') + '">' + (viewed ? '✓ Explored' : esc(l.minutes ? l.minutes + ' min read' : 'Learning brief')) +
        '</span><button type="button" class="read-module" data-lesson="' + x.id + '" aria-label="Read module ' + (x.id + 1) + ': ' + esc(l.title) +
        '">Read module</button></div></div></article>';
    }).join('');

    $('#result-count').textContent = filtered.length + ' module' + (filtered.length === 1 ? '' : 's');
    $('#empty').hidden = filtered.length > 0;

    var next = -1;
    for (var i = 0; i < TOTAL_MODULES; i++) { if (state.viewed.indexOf(i) === -1) { next = i; break; } }
    var button = $('#next-unread');
    if (button) {
      button.dataset.lesson = next;
      button.textContent = next < 0 ? 'All modules explored' : (state.viewed.length ? 'Continue: module ' + (next + 1) : 'Read the first module');
      button.disabled = next < 0;
    }
    $('#lesson-progress').textContent = state.viewed.length + ' of ' + TOTAL_MODULES + ' modules explored';
  }

  function setCategory(key) {
    category = key;
    $all('[data-category]').forEach(function (b) {
      var on = b.dataset.category === key;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    renderModules();
  }

  function openLesson(id) {
    var l = lessons[id];
    if (!l) return;
    var toolKey = content.lessonTool[id];
    var html = '<div class="eyebrow">' + esc(groups[l.group]) + ' · MODULE ' + (id + 1) + ' OF ' + TOTAL_MODULES + '</div>' +
      '<h2 id="lesson-title">' + esc(l.title) + '</h2><p>' + esc(l.intro) + '</p>' +
      '<h3>What to consider</h3>' + list(l.points);
    if (l.lender && l.lender.length) html += '<h3>How lenders look at this</h3>' + list(l.lender);
    if (l.documents && l.documents.length) html += '<h3>What to have ready</h3>' + list(l.documents);
    html += '<h3>Put it into practice</h3><p>' + esc(l.action) + '</p>' +
      '<div class="takeaway"><strong>The key takeaway</strong><p>' + esc(l.takeaway) + '</p></div>' +
      '<p class="small-label">' + esc(content.meta.moduleNote) + '</p>';
    if (toolKey) html += '<p><button type="button" class="button dark" data-goto-tool="' + toolKey + '">Try the ' + esc(tools[toolKey].name) + '</button></p>';
    html += '<div class="dialog-actions">' +
      (id > 0 ? '<button type="button" class="button outline" data-lesson="' + (id - 1) + '">Previous module</button>' : '') +
      (id < TOTAL_MODULES - 1 ? '<button type="button" class="button dark" data-lesson="' + (id + 1) + '">Next module</button>' : '') +
      '<button type="button" class="button green" id="lesson-checklist">Open readiness checklist</button></div>';
    $('#lesson-body').innerHTML = html;

    history.replaceState(null, '', '#module-' + (id + 1));
    if (state.viewed.indexOf(id) === -1) {
      state.viewed.push(id);
      persist();
      renderModules();
    }
    var dialog = $('#lesson-dialog');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  function restoreFocus() {
    var o = opener;
    opener = null;
    if (!o) return;
    var target = o.el && o.el.isConnected ? o.el : (o.id !== undefined ? document.querySelector('.read-module[data-lesson="' + o.id + '"]') : null);
    (target || $('#search')).focus();
  }

  function openFromHash() {
    if (!registered) return;
    var m = /^#module-(\d+)$/.exec(location.hash);
    if (m) {
      var n = Number(m[1]) - 1;
      if (n >= 0 && n < TOTAL_MODULES) openLesson(n);
    }
  }

  /* ---------- Calculators ---------- */

  function fieldValue(id, fallback) {
    return Object.prototype.hasOwnProperty.call(state.inputs, id) ? state.inputs[id] : calc.formatInput(fallback);
  }

  function selectTool(key) {
    if (!tools[key]) return;
    activeTool = key;
    var t = tools[key];
    $all('[data-tool]').forEach(function (b) {
      var on = b.dataset.tool === key;
      b.classList.toggle('selected', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $('#calc-kicker').textContent = t.kicker;
    $('#calc-title').textContent = t.title;
    $('#result-label').textContent = t.resultLabel;
    $('#calc-fields').innerHTML = t.fields.map(function (f) {
      return '<div class="field"><label for="' + f.id + '">' + esc(f.label) + '</label>' +
        '<input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" maxlength="24" id="' + f.id + '" name="' + f.id +
        '" value="' + esc(fieldValue(f.id, f.example)) + '" aria-describedby="' + f.id + '-hint" aria-invalid="false">' +
        '<small id="' + f.id + '-hint">' + esc(f.hint) + '</small>' +
        '<small class="field-error" id="' + f.id + '-err" role="alert" hidden></small></div>';
    }).join('');
    calculate();
  }

  function setFieldError(id, message) {
    var input = $('#' + id), holder = $('#' + id + '-err');
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.setAttribute('aria-describedby', id + '-hint' + (message ? ' ' + id + '-err' : ''));
    holder.textContent = message;
    holder.hidden = !message;
  }

  function showInvalid(message, title) {
    $('#calc-result').textContent = title || 'Check your inputs';
    $('#result-explanation').textContent = message;
    $('#result-details').textContent = '';
    $('#result-note').textContent = '';
  }

  function calculate() {
    var t = tools[activeTool];
    var v = {}, errors = [];
    t.fields.forEach(function (f) {
      var raw = $('#' + f.id).value;
      state.inputs[f.id] = raw.slice(0, 24);
      var checked = calc.validateField(f, raw);
      setFieldError(f.id, checked.error);
      if (checked.error) errors.push(checked.error); else v[f.id] = checked.value;
    });
    if (errors.length) { showInvalid(errors.join(' ')); return; }

    var money = calc.formatMoney, result, explanation, lines, r;
    if (activeTool === 'budget') {
      r = calc.projectBudget(v.cash, v.reserve, v.equity);
      if (!r.ok) {
        setFieldError('reserve', 'Personal cash reserves cannot be more than available liquid funds.');
        showInvalid('Personal reserves exceed available liquid funds. Reduce reserves or increase funds to explore a project budget.', 'Reserves exceed funds');
        return;
      }
      result = money(r.total);
      explanation = r.contribution === 0
        ? 'All available funds are held as reserves, so this scenario supports no cash contribution to a project.'
        : 'Total project cost supported by your assumed cash contribution. This is not a purchase price or an approved borrowing limit.';
      lines = [['Buyer contribution', money(r.contribution)], ['Personal reserves', money(v.reserve)], ['Remaining funding need', money(r.financed)]];
    } else if (activeTool === 'debt') {
      r = calc.debtCoverage(v.flow, v.service);
      result = r.ratio.toFixed(2) + '×';
      explanation = (r.ratio < 1 ? 'Available cash flow is below annual debt payments in this scenario (under 1.00×). ' : '') +
        'For each $1 of annual debt service, this scenario has $' + r.ratio.toFixed(2) + ' in defined available cash flow.';
      lines = [['Annual available cash', money(v.flow)], ['Annual debt service', money(v.service)],
        [r.cushion >= 0 ? 'Cash after debt service' : 'Shortfall after debt service', money(r.cushion)]];
    } else {
      r = calc.householdGap(v.living, v.personalDebt, v.outside);
      result = money(r.annualGap);
      explanation = r.annualGap === 0
        ? 'Continuing outside income covers the household costs entered, so no income gap is shown. This is not a gross salary calculation.'
        : 'The remaining household cash need after continuing outside income. This is not a gross salary calculation.';
      lines = [['Monthly household costs', money(r.monthlyCosts)], ['Continuing monthly income', money(v.outside)], ['Monthly income gap', money(r.monthlyGap)]];
    }
    $('#calc-result').textContent = result;
    $('#result-explanation').textContent = explanation;
    $('#result-details').innerHTML = lines.map(function (line) {
      return '<div class="result-line"><span>' + esc(line[0]) + '</span><b>' + esc(line[1]) + '</b></div>';
    }).join('');
    $('#result-note').textContent = t.note;
  }

  function resetTool() {
    tools[activeTool].fields.forEach(function (f) { delete state.inputs[f.id]; });
    persist();
    selectTool(activeTool);
    $('#' + tools[activeTool].fields[0].id).focus();
  }

  /* ---------- Readiness checklist ---------- */

  function renderChecklist() {
    var openGroups = $all('#checklist details').map(function (d) { return d.open; });
    var id = 0;
    $('#checklist').innerHTML = checkpoints.map(function (g, i) {
      var isOpen = openGroups.length ? openGroups[i] : i === 0;
      return '<details' + (isOpen ? ' open' : '') + '><summary>' + esc(g.name) + '<span id="group-count-' + i + '">0 / ' + g.items.length + '</span></summary><div class="checks">' +
        g.items.map(function (text) {
          var n = id++;
          var lesson = content.checkLesson[n];
          return '<div class="check-row"><label><input type="checkbox" data-check="' + n + '"' + (state.checked.indexOf(n) !== -1 ? ' checked' : '') +
            '><span>' + esc(text) + '</span></label><button type="button" class="learn-link" data-lesson="' + lesson + '" aria-label="Learn more: ' + esc(text) +
            ' (module ' + (lesson + 1) + ')">Learn more</button></div>';
        }).join('') + '</div></details>';
    }).join('');
    updateProgress();
  }

  function updateProgress() {
    var n = state.checked.length, percent = Math.round(n / TOTAL_CHECKS * 100) + '%';
    $('#check-total').textContent = n + ' of ' + TOTAL_CHECKS + ' checkpoints';
    $('#check-percent').textContent = percent;
    $('#check-bar').value = n;
    $('#check-bar').textContent = percent;
    var start = 0;
    checkpoints.forEach(function (g, i) {
      var end = start + g.items.length;
      var done = state.checked.filter(function (c) { return c >= start && c < end; }).length;
      $('#group-count-' + i).textContent = done + ' / ' + g.items.length;
      start = end;
    });
  }

  function checklistText() {
    var id = 0;
    var date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    var body = checkpoints.map(function (g) {
      return g.name.toUpperCase() + '\n' + g.items.map(function (t) { return (state.checked.indexOf(id++) !== -1 ? '[x] ' : '[ ] ') + t; }).join('\n');
    }).join('\n\n');
    return 'LOANBUD | BUYER READINESS CHECKLIST\nEducational planning aid\nPrepared ' + date + '\n\n' +
      state.checked.length + ' of ' + TOTAL_CHECKS + ' checkpoints marked\n\n' + body + '\n\n' +
      'Open items: ' + (TOTAL_CHECKS - state.checked.length) + '. Bring unresolved items to your lender and transaction advisors.\n\n' +
      content.meta.checklistDisclaimer + '\nPrepared in your browser with the LoanBud Buyer Resource Center. Your checklist was not sent to LoanBud.\n';
  }

  function downloadChecklist() {
    var url = URL.createObjectURL(new Blob([checklistText()], { type: 'text/plain;charset=utf-8' }));
    var a = document.createElement('a');
    a.href = url;
    a.download = 'LoanBud-Buyer-Readiness-Checklist.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- Registration ---------- */

  var lead = window.BRC.lead;
  var registered = false;
  var gateFailures = 0;
  var GATE_FIELDS = ['name', 'email', 'phone'];

  function hasRegistered() {
    try { return window.localStorage.getItem(lead.config.flagKey) === '1'; } catch (e) { return false; }
  }

  function setGateError(id, message) {
    var input = $('#gate-' + id), holder = $('#gate-' + id + '-err');
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (message) input.setAttribute('aria-describedby', 'gate-' + id + '-err'); else input.removeAttribute('aria-describedby');
    holder.textContent = message;
    holder.hidden = !message;
  }

  function setGateStatus(message) {
    var status = $('#gate-status');
    status.textContent = message;
    status.hidden = !message;
  }

  /** Opens the site. Only a flag is remembered; the contact details are never stored in the browser. */
  function finishGate(remember) {
    registered = true;
    if (remember) { try { window.localStorage.setItem(lead.config.flagKey, '1'); } catch (e) { /* storage blocked: ask again next visit */ } }
    var dialog = $('#gate-dialog');
    if (dialog.open) dialog.close();
    $('#gate-form').reset();
    $('#gate-submit').disabled = false;
    $('#gate-submit').textContent = 'Continue to the Resource Center';
    openFromHash();
  }

  function submitGate(e) {
    e.preventDefault();
    var button = $('#gate-submit');
    if (button.disabled) return;
    var checked = lead.validate({ name: $('#gate-name').value, email: $('#gate-email').value, phone: $('#gate-phone').value });
    GATE_FIELDS.forEach(function (id) { setGateError(id, checked.errors[id]); });
    setGateStatus('');
    if (!checked.ok) {
      $('#gate-' + GATE_FIELDS.filter(function (id) { return checked.errors[id]; })[0]).focus();
      return;
    }
    button.disabled = true;
    button.textContent = 'Sending…';
    var rejected = false;
    window.fetch(lead.submitUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead.buildSubmission(checked.values, location.href)),
      credentials: 'omit',
    }).then(function (response) {
      if (response.ok) { finishGate(true); return; }
      rejected = response.status >= 400 && response.status < 500;
      throw new Error('registration status ' + response.status);
    }).catch(function () {
      button.disabled = false;
      button.textContent = 'Continue to the Resource Center';
      if (rejected) {
        setGateStatus('We could not accept those details. Check your email address and phone number, then try again.');
        return;
      }
      gateFailures += 1;
      // If the registration service cannot be reached twice, let the visitor in and ask again next visit.
      if (gateFailures >= 2) { finishGate(false); return; }
      setGateStatus('We could not save your details. Check your connection and try again.');
    });
  }

  function openGate() {
    var dialog = $('#gate-dialog');
    $('#gate-form').addEventListener('submit', submitGate);
    $('#gate-form').addEventListener('input', function (e) {
      var id = e.target.id ? e.target.id.replace('gate-', '') : '';
      if (GATE_FIELDS.indexOf(id) !== -1 && e.target.getAttribute('aria-invalid') === 'true') setGateError(id, '');
    });
    // Registration is required: Escape and outside clicks do not dismiss this window.
    dialog.addEventListener('cancel', function (e) { e.preventDefault(); });
    dialog.addEventListener('close', function () { if (!registered) dialog.showModal(); });
    dialog.showModal();
    $('#gate-name').focus();
  }

  /* ---------- Events ---------- */

  function onClick(e) {
    var target = e.target;
    var cat = target.closest('[data-category]');
    if (cat) setCategory(cat.dataset.category);

    var lesson = target.closest('[data-lesson]');
    if (lesson && !lesson.disabled) {
      var id = Number(lesson.dataset.lesson);
      if (!$('#lesson-dialog').open) opener = { el: lesson, id: id };
      openLesson(id);
    }
    if (target.closest('#clear-filters')) {
      $('#search').value = '';
      setCategory('all');
      $('#search').focus();
    }
    var gotoTool = target.closest('[data-goto-tool]');
    if (gotoTool) {
      opener = null;
      $('#lesson-dialog').close();
      selectTool(gotoTool.dataset.gotoTool);
      location.hash = 'tools';
    }
    if (target.closest('#lesson-checklist')) {
      opener = null;
      $('#lesson-dialog').close();
      location.hash = 'readiness';
    }
    var advisor = target.closest('[data-advisor]');
    if (advisor) {
      opener = { el: advisor };
      $('#advisor-dialog').showModal();
    }
    var close = target.closest('.close');
    if (close) close.closest('dialog').close();
    var tool = target.closest('[data-tool]');
    if (tool) selectTool(tool.dataset.tool);
    if (target.closest('#calc-reset')) resetTool();
    if (target.closest('#download')) downloadChecklist();
    if (target.closest('#print')) {
      $all('#checklist details').forEach(function (d) { d.open = true; });
      window.print();
    }
    if (target.closest('#reset')) {
      if (state.checked.length && !window.confirm('Reset all ' + TOTAL_CHECKS + ' checkpoints? This only clears progress stored in this browser.')) return;
      state.checked = [];
      persist();
      renderChecklist();
    }
  }

  function showFailure() {
    var box = $('#app-error');
    if (box) box.hidden = false;
  }

  function init() {
    document.documentElement.classList.add('js');
    document.addEventListener('click', onClick);
    $('#search').addEventListener('input', renderModules);
    $('#calc-form').addEventListener('input', function () { calculate(); persist(); });
    $('#calc-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $('#calc-form').addEventListener('focusout', function (e) {
      // Tidy a valid number into grouped form when the visitor leaves the field.
      if (!e.target.matches || !e.target.matches('input')) return;
      var parsed = calc.parseAmount(e.target.value);
      if (parsed.ok) {
        e.target.value = calc.formatInput(parsed.value);
        state.inputs[e.target.id] = e.target.value;
        persist();
      }
    });
    $('#checklist').addEventListener('change', function (e) {
      if (!e.target.matches('[data-check]')) return;
      var id = Number(e.target.dataset.check);
      state.checked = state.checked.filter(function (x) { return x !== id; });
      if (e.target.checked) state.checked.push(id);
      persist();
      updateProgress();
    });
    $all('dialog').forEach(function (d) {
      d.addEventListener('close', function () {
        if (d.id === 'lesson-dialog' && location.hash.indexOf('#module-') === 0) history.replaceState(null, '', location.pathname + location.search);
        setTimeout(restoreFocus, 0);
      });
      d.addEventListener('click', function (e) {
        if (e.target !== d || d.id === 'gate-dialog') return;
        var r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
      });
    });
    window.addEventListener('hashchange', openFromHash);
    window.addEventListener('storage', function (e) {
      // Another tab changed progress: mirror it here without touching what is being typed.
      if (e.key === lead.config.flagKey && e.newValue === '1' && !registered) { finishGate(false); return; }
      if (e.key !== store.key || e.newValue === null) return;
      if (!store.reload(e.newValue)) return;
      state = store.state;
      renderModules();
      renderChecklist();
    });

    renderModules();
    selectTool('budget');
    renderChecklist();
    var note = $('#storage-note');
    if (note) note.hidden = store.persistent;
    if (lead.config.formId && !hasRegistered()) {
      openGate();
    } else {
      registered = true;
      openFromHash();
    }
  }

  window.addEventListener('error', showFailure);
  window.addEventListener('unhandledrejection', showFailure);
  try {
    init();
  } catch (error) {
    showFailure();
    throw error;
  }
})();
