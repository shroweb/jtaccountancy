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
