// Data for the area + service landing pages.
//
// The build script generates one static page per area/service pair listed here.
// The set is deliberately capped (4 areas x 6 services = 24 pages; Hull itself is left to the main service pages so the two do not compete) so each page
// can carry its own copy instead of reading as a template swap. To add a page,
// add the area and/or service below and write a `summary` and `detail` for each
// new pair in `pairCopy`. The build fails if a pair is missing copy.
//
// Every claim in `pairCopy` must already be true on the main site: the services
// and what they include, the office on Bond Street, and the route, remote-working
// and client-type notes on each area page.

export const pageAreas = [
  "accountants-willerby",
  "accountants-cottingham",
  "accountants-beverley",
  "accountants-hessle"
];

// `path` is the short URL segment used under /locations/<area>/ (kept short so
// URLs stay under 75 characters).
export const pageServices = [
  { slug: "limited-company-accounts", path: "ltd-accounts" },
  { slug: "sole-trader-accounts", path: "sole-trader" },
  { slug: "personal-tax-returns", path: "tax-returns" },
  { slug: "bookkeeping", path: "bookkeeping" },
  { slug: "vat-returns", path: "vat" },
  { slug: "payroll", path: "payroll" }
];

export const pairCopy = {
  "accountants-willerby|limited-company-accounts": {
    summary: "Limited company accounts for Willerby directors and consultants, with the Bond Street office reachable via west Hull and the A164 corridor.",
    detail: "Year-end accounts, Corporation Tax and Companies House filing reminders are covered, with remote working available for routine items."
  },
  "accountants-willerby|sole-trader-accounts": {
    summary: "Sole trader accounts and Self Assessment support for self-employed people in Willerby.",
    detail: "Income and expense reviews, allowable expense guidance and payment on account planning are included, and records can be shared remotely."
  },
  "accountants-willerby|personal-tax-returns": {
    summary: "Personal tax returns for Willerby landlords, directors and consultants with additional income.",
    detail: "Jordan reviews income sources and reliefs, prepares the return and submits it to HMRC, with tax payment planning so the bill is expected."
  },
  "accountants-willerby|bookkeeping": {
    summary: "Bookkeeping for Willerby businesses, with regular work managed remotely.",
    detail: "Sales and purchase records, bank reconciliation and cloud software support keep the books ready for tax, VAT and management reporting."
  },
  "accountants-willerby|vat-returns": {
    summary: "VAT returns for Willerby businesses, managed remotely alongside regular bookkeeping.",
    detail: "Making Tax Digital support, scheme review and HMRC submission reminders are included."
  },
  "accountants-willerby|payroll": {
    summary: "Payroll for Willerby employers, managed remotely from the Hull office.",
    detail: "Weekly or monthly runs, payslips, RTI submissions and pension duties are covered, and the A164 corridor is a simple route to Bond Street for meetings."
  },

  "accountants-cottingham|limited-company-accounts": {
    summary: "Year-end accounts and Corporation Tax for limited companies in Cottingham, close to the Bond Street office via Beverley Road.",
    detail: "Local contractors and company directors can drop records in by appointment or share them remotely."
  },
  "accountants-cottingham|sole-trader-accounts": {
    summary: "Straightforward annual accounts and Self Assessment support for Cottingham sole traders and local contractors.",
    detail: "Records can be dropped at Bond Street by appointment or shared remotely, and allowable expense guidance is included."
  },
  "accountants-cottingham|personal-tax-returns": {
    summary: "Personal tax returns for Cottingham landlords, contractors and sole traders.",
    detail: "Jordan reviews income sources, checks reliefs and allowances and submits the return, with tax payment planning so you know what to set aside."
  },
  "accountants-cottingham|bookkeeping": {
    summary: "Bookkeeping for Cottingham businesses, using an agreed bookkeeping and document process.",
    detail: "Records can be shared remotely or brought to the office by appointment, and bank reconciliation and regular tidy-up reviews keep the books current."
  },
  "accountants-cottingham|vat-returns": {
    summary: "VAT return support for Cottingham businesses, including Making Tax Digital submissions.",
    detail: "A review of flat rate or standard scheme options is included, and records can be shared remotely to keep trips to Hull to a minimum."
  },
  "accountants-cottingham|payroll": {
    summary: "Payroll for Cottingham employers, covering payslips, RTI submissions and workplace pension coordination.",
    detail: "Starters and leavers are processed for you, and Beverley Road makes meeting at the Hull office easy when you want to talk it through."
  },

  "accountants-beverley|limited-company-accounts": {
    summary: "Limited company accounts for Beverley owner-managed businesses, mostly handled remotely.",
    detail: "The Hull office is a direct drive via the A1079, and cloud records and secure document exchange keep Companies House filing and Corporation Tax on track without unnecessary journeys."
  },
  "accountants-beverley|sole-trader-accounts": {
    summary: "Beverley's established independents and new ventures can get sole trader accounts and Self Assessment support without travelling.",
    detail: "Calls and cloud records handle most of the work, with meetings at the Hull office when they help."
  },
  "accountants-beverley|personal-tax-returns": {
    summary: "Self Assessment for Beverley landlords and individuals with additional income.",
    detail: "Most of the preparation can be done by call and secure document exchange, and the A1079 gets you to the Bond Street office if you prefer to meet."
  },
  "accountants-beverley|bookkeeping": {
    summary: "Cloud bookkeeping for Beverley businesses, set up to cut down on journeys to Hull.",
    detail: "Sales and purchase records, receipts and expenses are kept organised, and regular reviews catch problems early."
  },
  "accountants-beverley|vat-returns": {
    summary: "VAT returns for Beverley businesses, with Making Tax Digital support and checks before submission.",
    detail: "Remote document exchange means returns can be prepared without you leaving town, whether you are an established independent or a new venture."
  },
  "accountants-beverley|payroll": {
    summary: "Payroll for Beverley employers, including RTI submissions, payslips and pension duties.",
    detail: "Calls and remote document exchange cover most routine runs, and the Hull office is a direct drive via the A1079 when you want to meet."
  },

  "accountants-hessle|limited-company-accounts": {
    summary: "Limited company accounts for Hessle's owner-managed companies and professional services businesses.",
    detail: "The A63 gives a straightforward route to the Bond Street office, while routine filings such as Companies House reminders can be handled remotely."
  },
  "accountants-hessle|sole-trader-accounts": {
    summary: "Sole trader accounts for Hessle trades and self-employed professionals.",
    detail: "An income and expense review and allowable expense guidance are included, with meetings available in Hull and routine work handled remotely."
  },
  "accountants-hessle|personal-tax-returns": {
    summary: "Personal tax returns for Hessle landlords, directors and sole traders.",
    detail: "Jordan checks reliefs and allowances and files with HMRC, and you can meet at the Bond Street office via the A63 or work remotely."
  },
  "accountants-hessle|bookkeeping": {
    summary: "Bookkeeping for Hessle trades, landlords and professional services firms.",
    detail: "Records are reconciled and tidied regularly, with routine bookkeeping handled remotely and meetings available in Hull."
  },
  "accountants-hessle|vat-returns": {
    summary: "VAT returns for Hessle businesses, prepared with Making Tax Digital support and input and output VAT checks.",
    detail: "Routine filings are handled remotely, with office meetings a straightforward A63 journey into Hull."
  },
  "accountants-hessle|payroll": {
    summary: "Payroll for Hessle employers: weekly or monthly runs, payslips, RTI submissions and workplace pension coordination.",
    detail: "Routine payroll can be handled remotely, with meetings in Hull whenever you want to review it."
  }
};

// Extra per-page sections: who it suits locally, how to get started from the area,
// and what to have ready. Written separately for every pair.
export const pairExtras = {
  "accountants-willerby|limited-company-accounts": {
    "suits": "Willerby directors and consultants who run their business through a limited company often want accounts that also answer a practical question: how much to take as salary and dividends. That conversation is part of the year-end review.",
    "start": "Send over last year's accounts if you have them, or tell Jordan when the company year ends. From there the Companies House and Corporation Tax dates are mapped out so nothing is left to the last month.",
    "ready": [
      "Last filed accounts and the company year-end date",
      "Bank statements for the period",
      "Details of salary and dividends already paid"
    ]
  },
  "accountants-willerby|sole-trader-accounts": {
    "suits": "Self-employed people in Willerby range from consultants working from home to those serving local customers, and the common thread is wanting a clear view of profit and tax well before the January deadline.",
    "start": "Tell Jordan what you do and roughly how your income arrives. Records can be shared remotely, so there is no need to travel unless you would rather meet at the Bond Street office.",
    "ready": [
      "Sales invoices or a record of income",
      "Receipts for business costs",
      "Last year's Self Assessment return, if you have one"
    ]
  },
  "accountants-willerby|personal-tax-returns": {
    "suits": "Directors, consultants and landlords in Willerby often have income from more than one place, such as a salary, dividends and rent. Putting it all on one return, with the right reliefs applied, is where a review pays off.",
    "start": "Gather your income details and any HMRC letters, then get in touch. Jordan will confirm what else is needed and when the return must be filed.",
    "ready": [
      "Your Unique Taxpayer Reference and any HMRC letters",
      "Payslips, dividend vouchers or rental statements",
      "Details of any pension or charity payments"
    ]
  },
  "accountants-willerby|bookkeeping": {
    "suits": "Employers, consultants and small firms in Willerby tend to value bookkeeping that runs quietly in the background and is ready whenever VAT, payroll or the year end needs it.",
    "start": "Choose how you want to share records, whether through cloud software or a regular handover, and Jordan will agree a routine with you. Most of it can be done remotely.",
    "ready": [
      "Online access to your business bank account",
      "Sales and purchase invoices",
      "A note of any loans, assets or personal spending run through the business"
    ]
  },
  "accountants-willerby|vat-returns": {
    "suits": "Willerby businesses that already use regular bookkeeping can fold VAT into the same routine, so the end of each VAT period is a check rather than a scramble.",
    "start": "Tell Jordan which VAT scheme you use and when your returns fall due. He will review the records, flag anything unusual and prepare the return for your approval before it is submitted.",
    "ready": [
      "Your VAT number and return deadlines",
      "Sales and purchase records for the period",
      "Details of any VAT scheme you use"
    ]
  },
  "accountants-willerby|payroll": {
    "suits": "Employers in Willerby need payroll that runs on time every pay period, whether that is a weekly run for a few staff or a monthly salary run for a larger team.",
    "start": "Share your employees' details, pay dates and pension arrangements and Jordan will set up the run. Starters and leavers can be passed over by email, so day-to-day payroll rarely needs a visit.",
    "ready": [
      "Employee names, pay rates and start dates",
      "Pension provider details",
      "Your PAYE reference, if payroll already exists"
    ]
  },
  "accountants-cottingham|limited-company-accounts": {
    "suits": "Limited companies in Cottingham include contractors who operate through their own company and small businesses with a few directors. Both benefit from accounts that are filed on time and a tax position that is explained before it is due.",
    "start": "Call to arrange a time to bring in your records, or share them remotely. Jordan will confirm the company's year end and the Companies House and Corporation Tax dates.",
    "ready": [
      "Bank statements and any loan or lease agreements",
      "Invoices raised and costs paid",
      "Payroll and dividend records, if any"
    ]
  },
  "accountants-cottingham|sole-trader-accounts": {
    "suits": "Cottingham sole traders and contractors often work for a handful of regular customers, so the priority is tracking income and expenses simply and knowing what to set aside for tax.",
    "start": "Bring or send your records for the year and Jordan will prepare the accounts and Self Assessment return from there. You can drop paperwork at Bond Street by appointment.",
    "ready": [
      "Bank statements for the tax year",
      "Mileage or vehicle costs, if you claim them",
      "Receipts for tools, materials and subscriptions"
    ]
  },
  "accountants-cottingham|personal-tax-returns": {
    "suits": "Landlords and contractors in Cottingham often file a return because of rental or additional income. Getting the property or self-employment figures right is what keeps the return accurate.",
    "start": "Send over your income and expense details, or drop them into Bond Street by appointment. Jordan will prepare the return, explain the bill and file before the deadline.",
    "ready": [
      "Rental statements and property costs",
      "Records of any self-employment income",
      "HMRC letters or your Unique Taxpayer Reference"
    ]
  },
  "accountants-cottingham|bookkeeping": {
    "suits": "A Cottingham business with a busy week and a pile of receipts is exactly who this helps. The aim is up-to-date records without the end-of-month catch-up.",
    "start": "Agree the bookkeeping and document process with Jordan, then share records remotely or drop them in by appointment. Regular tidy-up reviews keep everything current.",
    "ready": [
      "Bank feed or statement access",
      "Sales invoices and supplier bills",
      "Receipts, or photos of them"
    ]
  },
  "accountants-cottingham|vat-returns": {
    "suits": "Cottingham limited companies and sole traders who are VAT registered can have returns prepared from their regular records, with Making Tax Digital support.",
    "start": "Tell Jordan which VAT scheme you use and when your returns fall due. He will check the records, prepare the return for your sign-off and submit it.",
    "ready": [
      "VAT number and scheme details",
      "Sales and purchase records for the period",
      "Any notices or letters from HMRC about VAT"
    ]
  },
  "accountants-cottingham|payroll": {
    "suits": "Small employers in Cottingham use payroll to pay staff correctly and meet RTI and pension duties without having to learn the rules themselves.",
    "start": "Send employee details, pay dates and pension information. Jordan will set up the payroll, run it each period and handle starters and leavers as they come up.",
    "ready": [
      "Employee details and rates of pay",
      "Pension scheme information",
      "Your PAYE reference and last payroll report, if you have them"
    ]
  },
  "accountants-beverley|limited-company-accounts": {
    "suits": "Beverley's owner-managed companies range from long-established independents to newer ventures, and both want year-end accounts filed accurately and tax that is planned rather than discovered.",
    "start": "Share last year's accounts and the current bank statements through secure document exchange. Jordan will take it from there and keep you updated by phone or email.",
    "ready": [
      "Previous accounts and filing dates",
      "Bank and card statements",
      "Loan, lease and asset purchase documents"
    ]
  },
  "accountants-beverley|sole-trader-accounts": {
    "suits": "Beverley sole traders, whether established or just starting, can keep their records in cloud software and have the accounts and Self Assessment return prepared remotely.",
    "start": "Tell Jordan when you started trading and how you keep your records now. If you are new, he can help set up a simple process before the first year end.",
    "ready": [
      "Sales and income records",
      "Receipts and invoices for expenses",
      "Your start date and any earlier tax returns"
    ]
  },
  "accountants-beverley|personal-tax-returns": {
    "suits": "Landlords and people with additional income in Beverley often want to file once, correctly, and understand what they owe. Rental income and expenses are the most common items to sort out.",
    "start": "Send rental statements, income details and any HMRC letters by secure exchange. Jordan will prepare the return and talk you through the figures before it is filed.",
    "ready": [
      "Rental income and agent statements",
      "Receipts for repairs and property costs",
      "Any pension, Gift Aid or other relief details"
    ]
  },
  "accountants-beverley|bookkeeping": {
    "suits": "Independent retailers and service businesses in Beverley who do not want to travel to Hull for routine bookkeeping can use cloud software and remote exchange instead.",
    "start": "Choose the software or process that suits you, and Jordan will agree how often records are reviewed. Regular reviews catch errors before they reach tax or VAT.",
    "ready": [
      "Access to your bank feed or statements",
      "Sales and purchase records",
      "Details of how customers pay you"
    ]
  },
  "accountants-beverley|vat-returns": {
    "suits": "A Beverley business that is VAT registered, or about to be, can have its returns handled with Making Tax Digital support and checks before submission.",
    "start": "Share your VAT details and records for the period. Jordan will review them, prepare the return and send it to HMRC once you have approved the figures.",
    "ready": [
      "VAT registration details",
      "Sales and purchase records for the period",
      "Notes on any unusual or one-off transactions"
    ]
  },
  "accountants-beverley|payroll": {
    "suits": "Beverley employers can have payroll run remotely, with pay runs, RTI submissions and pension duties covered, and the Hull office available if a meeting helps.",
    "start": "Send your employees' details, pay dates and pension arrangements. Jordan will set up the run, then handle each period, including starters and leavers.",
    "ready": [
      "Employee details and pay rates",
      "Start and leaver dates",
      "Pension provider information"
    ]
  },
  "accountants-hessle|limited-company-accounts": {
    "suits": "Hessle owner-managed companies and professional services firms need accounts that stand up to scrutiny and a clear picture of tax. Routine filings can be handled remotely while the bigger conversations happen in Hull.",
    "start": "Get in touch with the company year end and your latest records. Jordan will outline what is needed and put the Companies House and Corporation Tax dates in the diary.",
    "ready": [
      "Company bank statements",
      "Records of salary, dividends and expenses paid",
      "Previous accounts and your Companies House authentication code, if you have it"
    ]
  },
  "accountants-hessle|sole-trader-accounts": {
    "suits": "Trades and self-employed professionals in Hessle often have mixed income, materials and mileage to account for, so a clear expenses routine matters.",
    "start": "Share your records for the year and Jordan will sort the accounts and the return. For anything complex you can meet at Bond Street via the A63.",
    "ready": [
      "Bank statements and income records",
      "Receipts for materials, tools and travel",
      "Previous Self Assessment returns"
    ]
  },
  "accountants-hessle|personal-tax-returns": {
    "suits": "Hessle landlords, directors and sole traders usually have more than one source of income to bring together on a single return.",
    "start": "Pull together your income and property details and send them across. Jordan will review them, prepare the return and explain the tax before filing.",
    "ready": [
      "Rental, dividend and salary details",
      "Records of expenses and reliefs",
      "Your Unique Taxpayer Reference"
    ]
  },
  "accountants-hessle|bookkeeping": {
    "suits": "Hessle trades and landlords with several jobs or properties on the go benefit from records that are reconciled regularly, not once a year.",
    "start": "Agree a routine with Jordan, whether that is cloud software or a regular handover. Bookkeeping can be done remotely, with meetings in Hull when you want one.",
    "ready": [
      "Bank access or statements",
      "Invoices and bills by job or property",
      "Receipts and expense claims"
    ]
  },
  "accountants-hessle|vat-returns": {
    "suits": "VAT-registered Hessle businesses can have returns prepared from their bookkeeping, with Making Tax Digital support and input and output VAT checks.",
    "start": "Confirm your scheme and your return dates. Jordan will review the records, flag anything that needs a decision and prepare the return for your approval.",
    "ready": [
      "VAT scheme and return dates",
      "Sales and purchase records",
      "A list of unusual transactions this period"
    ]
  },
  "accountants-hessle|payroll": {
    "suits": "Hessle employers, from small trades teams to professional practices, can hand payroll to Jordan and know pay runs and pension duties are covered.",
    "start": "Send staff details, pay dates and pension information. Jordan will set up the payroll and run it each period, with changes handled as they happen.",
    "ready": [
      "Employee details and pay rates",
      "Pension information",
      "PAYE reference and previous payroll reports"
    ]
  }
};

// Deeper per-page content, written separately for every pair: a paragraph on what
// matters most for that service and client type in that area, three "worth knowing"
// points, and two pair-specific questions that lead the FAQ list.
//
// Tax dates, rates and thresholds below were checked against GOV.UK in December 2026
// (2026 to 2027 tax year). Review them each April, and have Jordan check any change.
export const factsCheckedLabel = "December 2026";

export const pairDepth = {
  "accountants-willerby|limited-company-accounts": {
    focus: "For a Willerby consultant or director, the accounts are only half of the job. The other half is the decisions around them: how the company pays you, what the Corporation Tax bill will be and when it falls due, and whether the Companies House record is in order. Jordan works through these with you at the year end, not in the last week before a filing deadline.",
    points: [
      "Annual accounts are due at Companies House 9 months after the company's year end. A new company's first accounts are due 21 months after it was registered.",
      "Corporation Tax is payable 9 months and 1 day after the accounting period ends, which is three months before the Company Tax Return itself is due.",
      "Since 18 November 2025, new directors have had to verify their identity with Companies House before acting. Existing directors were asked to verify when their company filed its next confirmation statement."
    ],
    faqs: [
      ["I am the only director. Do I still need to verify my identity with Companies House?", "Yes. Identity verification applies to every director, including the sole director of a small consultancy company. It can be done online with Companies House free of charge. If you are not sure whether yours has been done, mention it when you send your year-end records."],
      ["When will my company's Corporation Tax be due?", "Nine months and one day after the end of the company's accounting period. Because payment comes before the return deadline, the figures are worked out early so you can plan for the bill."]
    ]
  },
  "accountants-willerby|sole-trader-accounts": {
    focus: "Making Tax Digital for Income Tax is the biggest change most Willerby sole traders will face in the next couple of years. If your gross income from self-employment and property together was over £30,000 in the 2025 to 2026 tax year, quarterly digital updates start from 6 April 2027. Moving your records into compatible software now means the first quarter is routine rather than a rush.",
    points: [
      "Making Tax Digital for Income Tax looks at gross self-employment and property income before expenses. Over £50,000 in 2024 to 2025 meant starting in April 2026, over £30,000 in 2025 to 2026 means April 2027, and over £20,000 in 2026 to 2027 means April 2028.",
      "The online return for the 2025 to 2026 tax year, and any tax owed, are due by 31 January 2027.",
      "Payments on account are due on 31 January and 31 July, unless last year's bill was under £1,000 or more than 80% of your tax was collected at source."
    ],
    faqs: [
      ["Will I have to send HMRC quarterly updates?", "If your qualifying income is over the threshold for the relevant year, yes. Quarterly updates are short summaries of income and expenses sent through compatible software, not extra tax returns. HMRC writes to people it expects to be affected, but it is still your responsibility to check, so Jordan reviews your figures against each threshold."],
      ["Why is my January bill bigger than I expected?", "Once payments on account apply, the January payment can include the balance for last year plus the first payment towards this year. Jordan sets out both figures in advance so you know what to put aside."]
    ]
  },
  "accountants-willerby|personal-tax-returns": {
    focus: "Willerby clients who file a return usually have income from more than one place: a salary or director's pay, dividends from their own company, perhaps rent from a property. Each type is taxed in its own way, and the return is where they are brought together. Jordan checks that allowances and bands are applied correctly across all of it and that nothing is missed or counted twice.",
    points: [
      "The online return for the 2025 to 2026 tax year, and any tax owed, are due by 31 January 2027.",
      "Payments on account are each half of last year's bill, due on 31 January and 31 July. They do not apply if last year's bill was under £1,000 or more than 80% of your tax was collected at source.",
      "Salary and dividends do not count towards Making Tax Digital for Income Tax. Only gross self-employment and property income does."
    ],
    faqs: [
      ["Does my salary or dividend income bring me into Making Tax Digital?", "No. The thresholds are based on qualifying income, which is gross income from self-employment and property. Salary and dividends are still reported on your return, but they do not count towards the threshold."],
      ["Why do I have to pay towards next year's tax in advance?", "Payments on account apply when last year's Self Assessment bill was £1,000 or more and less than 80% of your tax was collected at source. Each payment is half of last year's bill. If your income has fallen, Jordan can look at whether asking HMRC to reduce them makes sense."]
    ]
  },
  "accountants-willerby|bookkeeping": {
    focus: "Good bookkeeping makes every other deadline easier. For a Willerby business that runs payroll or is VAT registered, the same records feed the VAT return, the payroll costs and the year-end accounts. Keeping them reconciled each month means the work is done once, not three times.",
    points: [
      "VAT-registered businesses must keep VAT records digitally and submit returns through compatible software under Making Tax Digital for VAT.",
      "Sole traders and landlords whose gross self-employment and property income was over £30,000 in 2025 to 2026 will need digital records and quarterly updates from 6 April 2027.",
      "Limited companies must file accounts at Companies House within 9 months of their year end, which is far easier when the books are current all year."
    ],
    faqs: [
      ["Do I need bookkeeping software?", "If you are VAT registered, or you will come into Making Tax Digital for Income Tax, your records need to be kept in compatible software. Jordan can help you choose software that fits how you work and get it set up before the date that applies to you."],
      ["How often should my books be updated?", "Monthly suits most small businesses and matches the rhythm of payroll. If you send VAT returns or will send quarterly updates under Making Tax Digital, the records need to be complete at least every quarter."]
    ]
  },
  "accountants-willerby|vat-returns": {
    focus: "For Willerby businesses close to the VAT threshold, registration is a decision to plan for, not just a form. Once registered, the choice of scheme matters too: the Flat Rate Scheme, cash accounting and standard accounting each suit different businesses, depending on your costs and how quickly customers pay.",
    points: [
      "You must register for VAT if taxable turnover for the last 12 months goes over £90,000, or you expect it to go over £90,000 in the next 30 days. You can ask to deregister if it falls below £88,000.",
      "Returns are usually quarterly. The return and payment are both due one calendar month and 7 days after the period ends.",
      "You can join the Flat Rate Scheme if you expect taxable turnover of £150,000 or less in the next 12 months, and must leave if it goes above £230,000."
    ],
    faqs: [
      ["My turnover is close to £90,000. What should I do?", "Watch the rolling 12-month total, not just the figure for the tax year, because registration is triggered by the last 12 months. Jordan can review your sales month by month so you know when registration is due and can plan prices and invoices around it."],
      ["Is the Flat Rate Scheme worth it?", "It depends on what you spend. The scheme can make VAT simpler, but it is not right for every business, and once you leave you cannot rejoin for 12 months. Jordan compares it with standard accounting using your own figures before you switch."]
    ]
  },
  "accountants-willerby|payroll": {
    focus: "Payroll is a deadline that comes round every week or month and cannot slip. For Willerby employers the routine is the same each period: pay calculated, payslips issued, the Full Payment Submission sent to HMRC on or before payday, and PAYE paid by the 22nd of the following tax month.",
    points: [
      "The Full Payment Submission must reach HMRC on or before payday. PAYE is due by the 22nd of the next tax month, or the 19th if you pay by post.",
      "For 2026 to 2027, employer National Insurance is 15% on earnings above £5,000 a year, and eligible employers can claim up to £10,500 of Employment Allowance.",
      "The National Living Wage is £12.71 an hour for workers aged 21 and over from 1 April 2026."
    ],
    faqs: [
      ["Can I claim the Employment Allowance?", "Many employers can reduce their employer National Insurance by up to £10,500 in the 2026 to 2027 tax year. There are eligibility conditions, so Jordan checks whether it applies to your business before it is claimed through payroll."],
      ["What happens when the National Living Wage goes up?", "Rates change each April. From 1 April 2026 the National Living Wage is £12.71 an hour for workers aged 21 and over. Pay rates are checked at each change so staff on or near the minimum are paid correctly from the first pay run."]
    ]
  },

  "accountants-cottingham|limited-company-accounts": {
    focus: "Many Cottingham limited companies are contractors working through their own company, or small firms with two or three directors. The questions are usually about timing: when the accounts are due, when the Corporation Tax must be paid, and how much to keep aside so the bill is never a surprise.",
    points: [
      "Corporation Tax is due 9 months and 1 day after the accounting period ends, so a company with a 31 March year end pays by 1 January.",
      "The Company Tax Return is due 12 months after the period ends, and the accounts must reach Companies House within 9 months of the year end.",
      "Every director must verify their identity with Companies House, including each director of a small family company."
    ],
    faqs: [
      ["We have three directors. Does each of us need to verify our identity?", "Yes. Identity verification is personal to each director. New directors must verify before they act, and existing directors were asked to do so when the company filed its next confirmation statement after 18 November 2025."],
      ["I contract through my own company. What do you need at the year end?", "The company bank statements, the invoices you raised, costs paid by the company and records of any salary and dividends. If you use your own car for company journeys, a mileage log as well."]
    ]
  },
  "accountants-cottingham|sole-trader-accounts": {
    focus: "Cottingham sole traders and contractors often run a car or van for work, buy materials and tools, and invoice a small number of regular customers. Claiming those costs correctly, and knowing your profit before the year ends, is what makes the tax bill predictable.",
    points: [
      "Under HMRC's simplified expenses, the flat rate for cars and vans is 55p a mile for the first 10,000 business miles and 25p after that for 2026 to 2027. The first-tier rate rose from 45p on 6 April 2026.",
      "If you started working for yourself, you need to register for Self Assessment by 5 October after the end of the tax year you started in.",
      "From 6 April 2027, sole traders with gross self-employment and property income over £30,000 in 2025 to 2026 must send quarterly updates under Making Tax Digital."
    ],
    faqs: [
      ["Should I claim mileage or my actual vehicle costs?", "You can use HMRC's flat rate per business mile or claim the business share of actual running costs. Which works out better depends on the vehicle and how much you drive, so Jordan compares both using your own figures before the first claim."],
      ["What can I claim for tools and materials?", "Materials used on jobs and tools bought for the business are normally allowable costs. Keep the receipt or invoice for each one, even small items, because they add up over a year."]
    ]
  },
  "accountants-cottingham|personal-tax-returns": {
    focus: "If you let property in or around Cottingham, whether a whole house or a room in your own home, the rental figures are usually the part of the return that needs most care. Contractors with self-employed income alongside rent have a second set of figures to bring in, and both now count towards Making Tax Digital.",
    points: [
      "Under the Rent a Room scheme, up to £7,500 a year from letting furnished accommodation in your own home is tax-free, or £3,750 if the income is shared. You only need a return if you earn more.",
      "Landlords and sole traders with gross property and self-employment income over £30,000 in 2025 to 2026 will send quarterly updates from 6 April 2027.",
      "The online return for the 2025 to 2026 tax year, and any tax owed, are due by 31 January 2027."
    ],
    faqs: [
      ["Do I need to file if I rent out a room in my home?", "Not if the rent stays within the Rent a Room scheme's £7,500 tax-free threshold, or £3,750 if you share the income with someone else. The relief is automatic below that level. If you earn more, you need to complete a return."],
      ["I let a property and work as a contractor. Does Making Tax Digital apply to me?", "It can. The threshold adds together your gross self-employment and property income before expenses. If the total was over £30,000 in the 2025 to 2026 tax year, quarterly updates start from 6 April 2027."]
    ]
  },
  "accountants-cottingham|bookkeeping": {
    focus: "A Cottingham business with a busy week tends to leave the paperwork until the weekend. A simple routine, with receipts captured as they arrive and the bank reconciled monthly, keeps the records usable at any point in the year instead of only after a catch-up.",
    points: [
      "Sole traders must keep records for at least 5 years after the 31 January submission deadline for the tax year they relate to.",
      "VAT-registered businesses must keep VAT records digitally under Making Tax Digital for VAT.",
      "Sole traders and landlords with gross income over £30,000 in 2025 to 2026 will need digital records from 6 April 2027."
    ],
    faqs: [
      ["How long do I need to keep my records?", "If you are self-employed, for at least 5 years after the 31 January deadline for that year's return. Records for the 2025 to 2026 tax year, filed by 31 January 2027, need keeping until at least January 2032."],
      ["Can I drop paperwork in rather than scanning it?", "Yes. Cottingham clients can bring records to the Bond Street office by appointment or share them remotely, whichever suits the routine you agree with Jordan."]
    ]
  },
  "accountants-cottingham|vat-returns": {
    focus: "VAT-registered sole traders and small companies in Cottingham often have a mix of sales and costs where VAT can or cannot be reclaimed. The quarterly return is where that mix has to be right, so the records are checked before anything is submitted, and the scheme you use is reviewed against how your customers pay.",
    points: [
      "Under the Cash Accounting Scheme you account for VAT when customers pay you, not when you invoice. You can join if taxable turnover is £1.35 million or less.",
      "VAT returns and payments are usually due one calendar month and 7 days after the end of each quarter.",
      "All VAT-registered businesses must keep digital records and file through compatible software, unless HMRC has agreed an exemption."
    ],
    faqs: [
      ["Would cash accounting help my business?", "It can help cash flow if customers take a while to pay, because you do not pay VAT on a sale until you have been paid for it. It also means you reclaim VAT on purchases only when you pay for them. Jordan looks at your own invoices and payment times before recommending it."],
      ["What if a VAT return is late?", "HMRC can charge penalties and interest on late returns and late payments. Returns are prepared well ahead of the deadline, which is usually one month and 7 days after the quarter ends, so there is time to check the figures with you."]
    ]
  },
  "accountants-cottingham|payroll": {
    focus: "For a small Cottingham employer taking on a first or second member of staff, payroll brings new duties straight away: running payroll from the first payday, reporting each payment to HMRC and assessing every worker for a workplace pension.",
    points: [
      "Staff aged between 22 and State Pension age who earn over £10,000 a year must be automatically enrolled into a workplace pension.",
      "Every three years, employers must re-enrol eligible staff who have left the pension scheme or reduced their contributions.",
      "The Full Payment Submission must reach HMRC on or before each payday."
    ],
    faqs: [
      ["Do I have to put my staff in a pension?", "Workers aged 22 to State Pension age earning over £10,000 a year must be enrolled automatically. Others may have the right to join. Jordan assesses each employee when they start and each pay period after that."],
      ["What is re-enrolment?", "Every three years, employers must put eligible staff who have opted out or reduced their contributions back into the scheme, and confirm to The Pensions Regulator that they have done so. Jordan keeps track of the date for you."]
    ]
  },

  "accountants-beverley|limited-company-accounts": {
    focus: "Beverley's owner-managed companies range from long-established independents to businesses in their first year. A new company has its own first deadlines to learn, while an established one should have a pattern that is predictable. Either way, most of the work is done by phone and secure document exchange, without a trip into Hull.",
    points: [
      "A new company's first accounts are due at Companies House 21 months after it was registered. After that, accounts are due 9 months after each year end.",
      "Corporation Tax is payable 9 months and 1 day after the accounting period ends, and the Company Tax Return is due 12 months after it.",
      "Anyone appointed as a director must now verify their identity with Companies House before they act."
    ],
    faqs: [
      ["We formed a company this year. When are our first accounts due?", "First accounts are due at Companies House 21 months after the date the company was registered. Corporation Tax for the first accounting period is due 9 months and 1 day after it ends. Jordan maps out both dates as soon as you get in touch."],
      ["Can the whole job be done without coming to Hull?", "Most of it, yes. Records can be shared securely, questions handled by phone or email, and the accounts approved before filing. The Bond Street office is a direct drive via the A1079 if you would rather meet."]
    ]
  },
  "accountants-beverley|sole-trader-accounts": {
    focus: "Starting out as a sole trader in Beverley means registering with HMRC, choosing how to keep records and getting used to the Self Assessment calendar. With Making Tax Digital for Income Tax reaching more people from April 2027, it makes sense to keep records in compatible software from the first day of trading.",
    points: [
      "You need to register for Self Assessment by 5 October after the end of the tax year in which you started trading.",
      "Quarterly updates under Making Tax Digital apply from 6 April 2027 if gross self-employment and property income was over £30,000 in 2025 to 2026, and from April 2028 if it was over £20,000 in 2026 to 2027.",
      "The online return for the 2025 to 2026 tax year, and any tax owed, are due by 31 January 2027."
    ],
    faqs: [
      ["When do I need to register as self-employed?", "By 5 October after the end of the tax year in which you started. If you started trading in the 2026 to 2027 tax year, that means by 5 October 2027. Jordan can handle the registration with you."],
      ["Is it worth using software from the start?", "Usually, yes. As the Making Tax Digital threshold falls to £20,000 from April 2028, more sole traders will need digital records anyway, and starting that way avoids having to change systems later."]
    ]
  },
  "accountants-beverley|personal-tax-returns": {
    focus: "For Beverley landlords and people with income alongside a salary, the aim is to file once, correctly, and understand the bill before it arrives. Rental income is the most common thing to sort out: which costs can be deducted, which cannot, and how the result sits with your other income.",
    points: [
      "The online return for the 2025 to 2026 tax year, and any tax owed, are due by 31 January 2027.",
      "Landlords with gross property and self-employment income over £30,000 in 2025 to 2026 will need to send quarterly updates from 6 April 2027.",
      "Payments on account are due on 31 January and 31 July unless last year's bill was under £1,000 or more than 80% of your tax was collected at source."
    ],
    faqs: [
      ["What property costs can I deduct?", "Day-to-day costs of running the let, such as agent fees, insurance, repairs and maintenance, can normally be deducted. Mortgage interest is treated differently, and improvements are not treated the same way as repairs, so Jordan goes through your list item by item."],
      ["Will Making Tax Digital affect me as a landlord?", "If your gross rental income, plus any self-employment income, was over £30,000 in the 2025 to 2026 tax year, you will need digital records and quarterly updates from 6 April 2027. The test uses income before expenses, so it can apply even if your profit is much lower."]
    ]
  },
  "accountants-beverley|bookkeeping": {
    focus: "Independent retailers and service businesses in Beverley take payment in several ways: card terminals, online orders, invoices and some cash. Bookkeeping that matches each payout to the sales behind it is what keeps the VAT return and the year-end accounts accurate.",
    points: [
      "Payouts from card and online payment providers usually arrive with fees already taken off, so the gross sales and the fees are recorded separately.",
      "VAT-registered businesses must keep VAT records digitally and file through compatible software.",
      "Sole traders with gross income over £30,000 in 2025 to 2026 will need digital records and quarterly updates from 6 April 2027."
    ],
    faqs: [
      ["Can you work with card terminal and online payouts?", "Yes. Each payout is matched to the sales it covers, with the provider's fees recorded as a cost, so your takings and your bank balance agree."],
      ["Do I need to come into Hull for bookkeeping?", "No. Beverley clients usually share records through cloud software or secure document exchange, with regular reviews by phone or email. Meetings at Bond Street are there if you want one."]
    ]
  },
  "accountants-beverley|vat-returns": {
    focus: "A Beverley business that is about to pass the VAT threshold, or is thinking about registering early, needs to know when registration is triggered and what it will do to prices. Once registered, returns are prepared with checks before anything goes to HMRC.",
    points: [
      "You must register if taxable turnover for the last 12 months goes over £90,000, or if you expect it to go over £90,000 in the next 30 days.",
      "You can register voluntarily below the threshold.",
      "Returns are usually quarterly, with the return and payment due one calendar month and 7 days after the period ends."
    ],
    faqs: [
      ["When exactly do I have to register?", "When your taxable turnover for the last 12 months goes over £90,000, or when you expect it to go over £90,000 in the next 30 days alone. The test runs on a rolling basis, so it is worth checking every month as you get close."],
      ["Should I register voluntarily?", "It can make sense if most of your customers are VAT registered and you pay VAT on your costs. It is less attractive if you sell mainly to the public, who cannot reclaim the VAT you add. Jordan works through the numbers with you first."]
    ]
  },
  "accountants-beverley|payroll": {
    focus: "Beverley employers can have payroll run entirely remotely. Starter details, hours and changes come through by email, the run is processed, and payslips and HMRC reports go out on time without anyone needing to travel.",
    points: [
      "PAYE must be paid to HMRC by the 22nd of the next tax month, or by the 19th if you pay by post.",
      "The National Living Wage is £12.71 an hour for workers aged 21 and over from 1 April 2026.",
      "Eligible employers can claim up to £10,500 of Employment Allowance against employer National Insurance in 2026 to 2027."
    ],
    faqs: [
      ["How are starters and leavers handled?", "Send the new starter's details and their P45 or starter information, and they are added from their first payday. Leavers are taken off the payroll with a final payslip and P45."],
      ["When does the payroll tax need to be paid?", "PAYE and National Insurance for each tax month are due by the 22nd of the following month if you pay electronically. Jordan sends the amount due after each run so it can be paid on time."]
    ]
  },

  "accountants-hessle|limited-company-accounts": {
    focus: "For owner-managed companies in Hessle, including professional services firms, the accounts need to stand up to scrutiny from lenders and clients as well as HMRC. Routine filings can be handled remotely, while the conversations about profit, tax and what the directors take out happen in person in Hull or by phone.",
    points: [
      "Accounts are due at Companies House 9 months after the year end, Corporation Tax 9 months and 1 day after it, and the Company Tax Return 12 months after it.",
      "The confirmation statement is separate from the accounts and confirms the company's details on the register.",
      "Directors must have verified their identity with Companies House. New directors must do so before acting."
    ],
    faqs: [
      ["Why do you need our Companies House authentication code?", "It lets the accounts and confirmation statement be filed online on the company's behalf. If you cannot find it, Companies House can post a new one to the registered office address."],
      ["What is the difference between the Companies House and HMRC deadlines?", "Companies House needs the accounts within 9 months of the year end. HMRC needs the Corporation Tax paid 9 months and 1 day after the accounting period ends, and the Company Tax Return within 12 months. Jordan keeps all three dates in the diary."]
    ]
  },
  "accountants-hessle|sole-trader-accounts": {
    focus: "Hessle trades and self-employed professionals often have materials, tools, a van and mixed income to account for. A clear expenses routine through the year is what keeps the profit figure right and the tax bill expected.",
    points: [
      "The simplified expenses flat rate for cars and vans is 55p a mile for the first 10,000 business miles and 25p after that for 2026 to 2027.",
      "Payments on account are due on 31 January and 31 July unless last year's bill was under £1,000 or more than 80% of your tax was collected at source.",
      "Sole traders with gross self-employment and property income over £30,000 in 2025 to 2026 must send quarterly updates from 6 April 2027."
    ],
    faqs: [
      ["Can I claim for tools and workwear?", "Tools and equipment you use for the business, and protective clothing or uniforms, are normally allowable. Everyday clothing is not, even if you only wear it for work."],
      ["How do I claim for my van?", "You can claim a flat rate per business mile or the business share of the actual costs. Which is better depends on the van and the miles you do, so Jordan compares both with your own figures."]
    ]
  },
  "accountants-hessle|personal-tax-returns": {
    focus: "Hessle landlords, directors and sole traders usually have more than one source of income to bring together on a single return. Getting each one right, and knowing the total bill well before 31 January, matters more than anything else on the form.",
    points: [
      "The online return for the 2025 to 2026 tax year, and any tax owed, are due by 31 January 2027.",
      "A return filed late attracts a £100 penalty even if there is no tax to pay, with further charges the longer it is late.",
      "From 6 April 2027, landlords and sole traders with gross qualifying income over £30,000 in 2025 to 2026 will send quarterly updates."
    ],
    faqs: [
      ["I am a director and a landlord. What goes on my return?", "Your salary and any dividends from the company, your rental income and allowable property costs, and anything else such as savings interest or pension contributions. Jordan brings it together and explains the total before filing."],
      ["What happens if I file late?", "There is an initial £100 penalty, even if there is no tax due, and further penalties if it stays outstanding. Interest is also charged on tax paid late. Starting early leaves time to fix any gaps."]
    ]
  },
  "accountants-hessle|bookkeeping": {
    focus: "Hessle trades and landlords with several jobs or properties on the go need to see each one separately. Bookkeeping that tags income and costs to the job or property they belong to shows which work pays, and keeps the records ready for the year end.",
    points: [
      "Most bookkeeping software can track income and costs by job, project or property.",
      "Sole traders must keep records for at least 5 years after the 31 January submission deadline for the year.",
      "Landlords and sole traders with gross income over £30,000 in 2025 to 2026 will need digital records from 6 April 2027."
    ],
    faqs: [
      ["Can costs be tracked by job or property?", "Yes. Income and costs can be tagged to each job or property as they are recorded, so you can see profit by job and landlords can report each property correctly."],
      ["Do I need to keep paper receipts?", "You need to keep records for at least 5 years after the 31 January deadline for that year's return. Clear digital copies kept with your other records are the simplest way to do it."]
    ]
  },
  "accountants-hessle|vat-returns": {
    focus: "For Hessle trades working in construction, the VAT domestic reverse charge can change who accounts for the VAT. Getting it right on each invoice, alongside the usual input and output VAT checks, is what keeps the quarterly return accurate.",
    points: [
      "Since 1 March 2021, the domestic reverse charge applies to most construction services within the Construction Industry Scheme supplied to VAT-registered customers who make onward supplies.",
      "It does not apply to work for customers who are not VAT registered, such as homeowners, or to end users who have confirmed their status in writing.",
      "VAT returns and payments are usually due one calendar month and 7 days after each quarter ends."
    ],
    faqs: [
      ["Does the reverse charge apply to my building work?", "It can. When you supply construction services within the Construction Industry Scheme to a VAT-registered contractor who will pass them on, the contractor accounts for the VAT, not you. It does not apply when your customer is a homeowner or has told you in writing that they are an end user."],
      ["What are input and output VAT checks?", "Output VAT is the VAT on your sales and input VAT is the VAT on your costs. Each quarter, Jordan checks that both are recorded at the right rate, that VAT is only reclaimed where it is allowed, and that reverse charge invoices are treated correctly."]
    ]
  },
  "accountants-hessle|payroll": {
    focus: "Hessle employers range from small trades teams to professional practices. Whatever the size, payroll needs the same things each period: correct pay, payslips, a report to HMRC on or before payday, and pension contributions sent on time.",
    points: [
      "Staff aged between 22 and State Pension age who earn over £10,000 a year must be automatically enrolled into a workplace pension.",
      "For 2026 to 2027, employer National Insurance is 15% on earnings above £5,000 a year.",
      "The Full Payment Submission must reach HMRC on or before payday, and PAYE is due by the 22nd of the next tax month."
    ],
    faqs: [
      ["Do you handle the pension side as well?", "Yes. Each employee is assessed for automatic enrolment, contributions are calculated in the payroll run, and the figures are passed to your pension provider each period."],
      ["We are taking on our first employee. What do we need to do?", "Register as an employer with HMRC before the first payday, then run payroll and report each payment on or before payday. You also need to check the employee's right to work and set up a workplace pension. Jordan takes you through each step."]
    ]
  }
};
