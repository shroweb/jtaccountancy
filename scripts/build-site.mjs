import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pageAreas, pageServices, pairCopy, pairExtras, pairDepth, factsCheckedLabel } from "./area-service-data.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://jtaccountancy.co.uk";
const siteUpdated = "2026-12-11";
const areaServiceUpdated = "2026-12-21";
const companyNumber = "14191257";
const companiesHouseUrl = "https://find-and-update.company-information.service.gov.uk/company/14191257";
const jordanLinkedInUrl = "https://uk.linkedin.com/in/jordan-taylor-8251b1152";
const phone = "01482 957317";
const email = "jordan@jtaccountancy.co.uk";
const address = "66 Bond Street, Hull, HU1 3EN";
const googleMapsUrl = "https://www.google.com/maps/place/JT+Accountancy+Services+Limited/data=!4m2!3m1!1s0x0:0x4c7b94c6f526f020";
const googleMapEmbedUrl = "https://www.google.com/maps?q=JT%20Accountancy%20Services%20Limited%2066%20Bond%20Street%20Hull%20HU1%203EN&output=embed";
const googleBusinessProfileUrl = googleMapsUrl;
const jordan = {
  "@type": "Person",
  "@id": `${siteUrl}/about/#jordan-taylor`,
  name: "Jordan Taylor",
  jobTitle: "Founder and Accountant",
  description: "Founder of JT Accountancy with more than a decade of experience in accountancy practice.",
  worksFor: { "@id": `${siteUrl}/#business` },
  url: `${siteUrl}/about/`,
  sameAs: [jordanLinkedInUrl]
};
const googleRating = { value: "5.0", count: 85 };
const openingHours = [
  ["Monday", "8:30 AM - 5:00 PM"],
  ["Tuesday", "8:30 AM - 5:00 PM"],
  ["Wednesday", "8:30 AM - 5:00 PM"],
  ["Thursday", "8:30 AM - 5:00 PM"],
  ["Friday", "8:30 AM - 5:00 PM"]
];

const openingHoursSpecification = openingHours.map(([day]) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: day,
  opens: "08:30",
  closes: "17:00"
}));

const services = [
  {
    slug: "limited-company-accounts",
    title: "Limited Company Accounts",
    summary: "Year-end accounts, Companies House filing, Corporation Tax returns and clear director guidance for small limited companies.",
    keywords: "limited company accounts Hull, company accountant Hull",
    image: "/assets/jt-company-tax.jpeg",
    includes: ["Statutory accounts", "Corporation Tax return", "Director salary and dividend planning", "Companies House filing reminders", "Plain-English tax review"],
    audience: "Owner-managed companies, contractors, consultants and growing local businesses that want accounts handled accurately without losing sight of cash flow."
  },
  {
    slug: "sole-trader-accounts",
    title: "Sole Trader Accounts",
    summary: "Straightforward annual accounts and self assessment support for sole traders, freelancers and self-employed people.",
    keywords: "sole trader accountant Hull, self employed accountant Hull",
    image: "/assets/jt-phone-call.jpeg",
    includes: ["Income and expense review", "Self assessment preparation", "Allowable expense guidance", "Payment on account planning", "Simple record keeping advice"],
    audience: "Self-employed people who need their figures organised, deadlines covered and tax explained clearly."
  },
  {
    slug: "management-accounts",
    title: "Management Accounts",
    summary: "Regular reporting that shows how the business is performing before the year end arrives.",
    keywords: "management accounts Hull, business accountant Hull",
    image: "/assets/jt-client-support.jpeg",
    includes: ["Monthly or quarterly profit reports", "Cash-flow commentary", "VAT and payroll checks", "Director-level review", "Action points for the next period"],
    audience: "Business owners who want reliable numbers for decisions, funding conversations or steady growth."
  },
  {
    slug: "bookkeeping",
    title: "Bookkeeping",
    summary: "Accurate bookkeeping support that keeps your records tidy, current and ready for tax, VAT and management reporting.",
    keywords: "bookkeeper Hull, bookkeeping services Hull",
    image: "/assets/jt-accounts-work.jpeg",
    includes: ["Sales and purchase records", "Bank reconciliation", "Cloud software support", "Receipt and expense organisation", "Regular tidy-up reviews"],
    audience: "Businesses that want clean records without spending evenings catching up on admin."
  },
  {
    slug: "vat-returns",
    title: "VAT Returns",
    summary: "VAT return preparation and submission, with checks for common issues before the return goes to HMRC.",
    keywords: "VAT returns Hull, VAT accountant Hull",
    image: "/assets/jt.jpg",
    includes: ["VAT return preparation", "Making Tax Digital support", "Input and output VAT checks", "Flat rate and standard scheme review", "HMRC submission reminders"],
    audience: "VAT-registered businesses that want accurate returns and fewer surprises."
  },
  {
    slug: "payroll",
    title: "Payroll",
    summary: "Payroll processing for small employers, covering payslips, RTI submissions, starters, leavers and pension duties.",
    keywords: "payroll services Hull, small business payroll Hull",
    image: "/assets/jt-office-director.jpeg",
    includes: ["Weekly or monthly payroll", "Payslips and payroll reports", "RTI submissions", "Starter and leaver processing", "Workplace pension coordination"],
    audience: "Small employers that need payroll handled reliably and on time."
  },
  {
    slug: "personal-tax-returns",
    title: "Personal Tax Returns",
    summary: "Self assessment returns for directors, landlords, sole traders and individuals with additional income.",
    keywords: "personal tax return Hull, self assessment Hull",
    image: "/assets/jordan.jpg",
    includes: ["Income source review", "Tax return preparation", "Relief and allowance checks", "HMRC submission", "Tax payment planning"],
    audience: "Individuals who want their return done properly and submitted before the deadline pressure begins."
  },
  {
    slug: "company-tax-returns",
    title: "Company Tax Returns",
    summary: "Corporation Tax return preparation alongside your company accounts, with clear explanations of what is due and when.",
    keywords: "company tax return Hull, corporation tax accountant Hull",
    image: "/assets/jt-branded-office.jpeg",
    includes: ["Corporation Tax computation", "CT600 submission", "Capital allowance review", "Director tax considerations", "Payment deadline reminders"],
    audience: "Limited companies that need compliant filing and practical tax planning."
  },
  {
    slug: "partnership-accounts",
    title: "Partnership Accounts",
    summary: "Accounts and partnership tax return support for trading partnerships and family-run businesses.",
    keywords: "partnership accounts Hull, partnership tax return Hull",
    image: "/assets/jt-bond-street-team.jpeg",
    includes: ["Partnership accounts", "Profit share calculations", "Partnership tax return", "Partner self assessment links", "Record keeping guidance"],
    audience: "Partnerships that need clean accounts and joined-up tax return handling for each partner."
  },
  {
    slug: "company-formations",
    title: "Company Formations",
    summary: "Company setup support, including basic structure guidance and the first accounting deadlines to keep on the radar.",
    keywords: "company formation Hull, start a limited company Hull",
    image: "/assets/jt3.jpg",
    includes: ["Company setup guidance", "Companies House registration support", "Director and shareholder basics", "First tax deadline checklist", "Bookkeeping setup advice"],
    audience: "New businesses deciding whether a limited company is the right structure."
  },
  {
    slug: "cis-returns",
    title: "CIS Returns",
    summary: "Construction Industry Scheme return support for contractors and subcontractors.",
    keywords: "CIS returns Hull, construction accountant Hull",
    image: "/assets/jt-team-laptop.jpeg",
    includes: ["Monthly CIS return preparation", "Subcontractor verification guidance", "Deduction statements", "CIS record checks", "Tax return coordination"],
    audience: "Construction businesses that need CIS handled accurately month by month."
  },
  {
    slug: "tax-planning",
    title: "Tax Planning",
    summary: "Personal and business tax planning before key deadlines, so decisions are made while there is still time to act.",
    keywords: "tax planning Hull, personal tax planning Hull",
    image: "/assets/hull-jt-accountancy.jpg",
    includes: ["Pre-year-end tax review", "Director remuneration planning", "Personal tax allowance review", "Dividend and pension considerations", "Practical next steps"],
    audience: "Business owners and individuals who want proactive guidance rather than last-minute filing."
  }
];

const serviceInternalLinks = {
  "limited-company-accounts": [
    ["Company Tax Returns", "/services/company-tax-returns/"],
    ["Bookkeeping", "/services/bookkeeping/"],
    ["Payroll", "/services/payroll/"],
    ["VAT Returns", "/services/vat-returns/"]
  ],
  "sole-trader-accounts": [
    ["Personal Tax Returns", "/services/personal-tax-returns/"],
    ["Bookkeeping", "/services/bookkeeping/"],
    ["Tax Planning", "/services/tax-planning/"]
  ],
  payroll: [
    ["Bookkeeping", "/services/bookkeeping/"],
    ["Limited Company Accounts", "/services/limited-company-accounts/"]
  ],
  "vat-returns": [
    ["Bookkeeping", "/services/bookkeeping/"],
    ["Management Accounts", "/services/management-accounts/"]
  ],
  "company-formations": [
    ["Limited Company Accounts", "/services/limited-company-accounts/"],
    ["Bookkeeping", "/services/bookkeeping/"],
    ["Payroll", "/services/payroll/"]
  ]
};

const serviceH1BySlug = {
  "personal-tax-returns": "Self Assessment and Personal Tax Returns",
  "limited-company-accounts": "Limited company accounts in Hull",
  "sole-trader-accounts": "Sole trader accounts in Hull",
  payroll: "Payroll services in Hull",
  "vat-returns": "VAT return services in Hull",
  bookkeeping: "Bookkeeping services in Hull",
  "tax-planning": "Tax planning services in Hull",
  "management-accounts": "Management accounts for Hull businesses",
  "company-tax-returns": "Company tax returns in Hull",
  "company-formations": "Company formation services in Hull",
  "cis-returns": "CIS return services in Hull"
};

const serviceSeoTitleBySlug = {
  "limited-company-accounts": "Limited Company Accountant in Hull | JT Accountancy",
  "sole-trader-accounts": "Sole Trader Accountant in Hull | JT Accountancy",
  "personal-tax-returns": "Self Assessment Tax Returns in Hull | JT Accountancy",
  bookkeeping: "Bookkeeping Services in Hull | JT Accountancy",
  "vat-returns": "VAT Accountant in Hull | VAT Returns | JT Accountancy",
  payroll: "Payroll Services in Hull for Small Employers | JT Accountancy",
  "cis-returns": "CIS Accountant in Hull | CIS Returns | JT Accountancy",
  "tax-planning": "Business and Personal Tax Planning in Hull | JT Accountancy"
};

const blogRelatedServices = {
  "tax-return-hull": [["Personal tax returns", "/services/personal-tax-returns/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Tax planning", "/services/tax-planning/"]],
  "hull-accountant": [["Limited company accounts", "/services/limited-company-accounts/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Bookkeeping services", "/services/bookkeeping/"]],
  "hull-accounting": [["Management accounts", "/services/management-accounts/"], ["Limited company accounts", "/services/limited-company-accounts/"], ["VAT returns", "/services/vat-returns/"]],
  "bookkeeping-in-hull": [["Bookkeeping services", "/services/bookkeeping/"], ["VAT returns", "/services/vat-returns/"], ["Management accounts", "/services/management-accounts/"]],
  "payroll-in-hull": [["Payroll services", "/services/payroll/"], ["Bookkeeping services", "/services/bookkeeping/"], ["Limited company accounts", "/services/limited-company-accounts/"]],
  "director-salary-and-dividends": [["Limited company accounts", "/services/limited-company-accounts/"], ["Tax planning", "/services/tax-planning/"], ["Payroll services", "/services/payroll/"]],
  "sole-trader-allowable-expenses": [["Sole trader accounts", "/services/sole-trader-accounts/"], ["Bookkeeping services", "/services/bookkeeping/"], ["Personal tax returns", "/services/personal-tax-returns/"]],
  "corporation-tax-deadlines-guide": [["Company tax returns", "/services/company-tax-returns/"], ["Limited company accounts", "/services/limited-company-accounts/"], ["Tax planning", "/services/tax-planning/"]],
  "companies-house-filing-guide": [["Limited company accounts", "/services/limited-company-accounts/"], ["Company formations", "/services/company-formations/"], ["Company tax returns", "/services/company-tax-returns/"]],
  "how-to-switch-accountants": [["Limited company accounts", "/services/limited-company-accounts/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Bookkeeping services", "/services/bookkeeping/"]],
  "bookkeeping-vs-accounting": [["Bookkeeping services", "/services/bookkeeping/"], ["Management accounts", "/services/management-accounts/"], ["VAT returns", "/services/vat-returns/"]],
  "register-as-self-employed-uk": [["Sole trader accounts", "/services/sole-trader-accounts/"], ["Personal tax returns", "/services/personal-tax-returns/"], ["Bookkeeping services", "/services/bookkeeping/"]],
  "payments-on-account-explained": [["Personal tax returns", "/services/personal-tax-returns/"], ["Tax planning", "/services/tax-planning/"], ["Sole trader accounts", "/services/sole-trader-accounts/"]],
  "small-business-payroll-guide": [["Payroll services", "/services/payroll/"], ["Bookkeeping services", "/services/bookkeeping/"], ["Limited company accounts", "/services/limited-company-accounts/"]],
  "vat-schemes-explained": [["VAT returns", "/services/vat-returns/"], ["Bookkeeping services", "/services/bookkeeping/"], ["Management accounts", "/services/management-accounts/"]],
  "landlord-tax-and-records-guide": [["Personal tax returns", "/services/personal-tax-returns/"], ["Tax planning", "/services/tax-planning/"], ["Bookkeeping services", "/services/bookkeeping/"]],
  "contractor-accountant-guide": [["CIS returns", "/services/cis-returns/"], ["Limited company accounts", "/services/limited-company-accounts/"], ["Sole trader accounts", "/services/sole-trader-accounts/"]],
  "limited-company-formation-checklist-hull": [["Company formations", "/services/company-formations/"], ["Limited company accounts", "/services/limited-company-accounts/"], ["VAT returns", "/services/vat-returns/"]],
  "chartered-accountant-vs-accountant": [["Limited company accounts", "/services/limited-company-accounts/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Tax planning", "/services/tax-planning/"]],
  "how-long-to-keep-business-records": [["Bookkeeping services", "/services/bookkeeping/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Limited company accounts", "/services/limited-company-accounts/"]],
  "self-employment-tax-with-a-full-time-job": [["Self Assessment tax returns", "/services/personal-tax-returns/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Tax planning", "/services/tax-planning/"]],
  "self-assessment-deadlines-and-penalties": [["Personal tax returns", "/services/personal-tax-returns/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Tax planning", "/services/tax-planning/"]],
  "when-do-you-need-to-register-for-vat": [["VAT returns", "/services/vat-returns/"], ["Bookkeeping services", "/services/bookkeeping/"], ["Management accounts", "/services/management-accounts/"]],
  "sole-trader-or-limited-company": [["Sole trader accounts", "/services/sole-trader-accounts/"], ["Limited company accounts", "/services/limited-company-accounts/"], ["Company formations", "/services/company-formations/"]],
  "how-much-does-an-accountant-cost-in-hull": [["Limited company accounts", "/services/limited-company-accounts/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Bookkeeping services", "/services/bookkeeping/"]],
  "self-employed-records-checklist": [["Bookkeeping services", "/services/bookkeeping/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Personal tax returns", "/services/personal-tax-returns/"]],
  "employing-your-children-tax-relief": [["Payroll services", "/services/payroll/"], ["Tax planning", "/services/tax-planning/"], ["Personal tax returns", "/services/personal-tax-returns/"]],
  "holding-companies-for-tax-efficiency": [["Tax planning", "/services/tax-planning/"], ["Limited company accounts", "/services/limited-company-accounts/"], ["Company tax returns", "/services/company-tax-returns/"]],
  "making-tax-digital-income-tax": [["Bookkeeping services", "/services/bookkeeping/"], ["Sole trader accounts", "/services/sole-trader-accounts/"], ["Personal tax returns", "/services/personal-tax-returns/"]]
};

const serviceRelatedGuides = {
  bookkeeping: [["Self-employed records checklist", "/blog/self-employed-records-checklist/"], ["How long to keep business records", "/blog/how-long-to-keep-business-records/"], ["Making Tax Digital guide", "/blog/making-tax-digital-income-tax/"]],
  "sole-trader-accounts": [["Self-employed records checklist", "/blog/self-employed-records-checklist/"], ["How long to keep business records", "/blog/how-long-to-keep-business-records/"], ["Making Tax Digital guide", "/blog/making-tax-digital-income-tax/"]],
  "personal-tax-returns": [["Self-employed records checklist", "/blog/self-employed-records-checklist/"], ["Employing your children and tax relief", "/blog/employing-your-children-tax-relief/"], ["Self-employment tax with a full-time job", "/blog/self-employment-tax-with-a-full-time-job/"]],
  "tax-planning": [["Holding companies and tax efficiency", "/blog/holding-companies-for-tax-efficiency/"], ["Employing your children and tax relief", "/blog/employing-your-children-tax-relief/"], ["Self-employment tax with a full-time job", "/blog/self-employment-tax-with-a-full-time-job/"]],
  "limited-company-accounts": [["Holding companies and tax efficiency", "/blog/holding-companies-for-tax-efficiency/"], ["How long to keep business records", "/blog/how-long-to-keep-business-records/"]]
};

[
  ["bookkeeping", "Bookkeeping in Hull", "/blog/bookkeeping-in-hull/"],
  ["payroll", "Payroll in Hull", "/blog/payroll-in-hull/"],
  ["personal-tax-returns", "Tax return in Hull", "/blog/tax-return-hull/"],
  ["limited-company-accounts", "Hull accounting through the year", "/blog/hull-accounting/"],
  ["sole-trader-accounts", "Hull accounting through the year", "/blog/hull-accounting/"],
  ["sole-trader-accounts", "Choosing a Hull accountant", "/blog/hull-accountant/"],
  ["vat-returns", "When do you need to register for VAT?", "/blog/when-do-you-need-to-register-for-vat/"],
  ["bookkeeping", "When do you need to register for VAT?", "/blog/when-do-you-need-to-register-for-vat/"],
  ["bookkeeping", "How much does an accountant cost in Hull?", "/blog/how-much-does-an-accountant-cost-in-hull/"],
  ["sole-trader-accounts", "Sole trader or limited company?", "/blog/sole-trader-or-limited-company/"],
  ["sole-trader-accounts", "Self Assessment deadlines and penalties", "/blog/self-assessment-deadlines-and-penalties/"],
  ["personal-tax-returns", "Self Assessment deadlines and penalties", "/blog/self-assessment-deadlines-and-penalties/"],
  ["limited-company-accounts", "Sole trader or limited company?", "/blog/sole-trader-or-limited-company/"],
  ["limited-company-accounts", "How much does an accountant cost in Hull?", "/blog/how-much-does-an-accountant-cost-in-hull/"],
  ["company-formations", "Sole trader or limited company?", "/blog/sole-trader-or-limited-company/"],
  ["limited-company-accounts", "Chartered accountant vs accountant", "/blog/chartered-accountant-vs-accountant/"],
  ["sole-trader-accounts", "Chartered accountant vs accountant", "/blog/chartered-accountant-vs-accountant/"],
  ["tax-planning", "Chartered accountant vs accountant", "/blog/chartered-accountant-vs-accountant/"],
  ["company-formations", "Limited company formation checklist", "/blog/limited-company-formation-checklist-hull/"],
  ["limited-company-accounts", "Limited company formation checklist", "/blog/limited-company-formation-checklist-hull/"],
  ["payroll", "Running payroll for a small business", "/blog/small-business-payroll-guide/"],
  ["vat-returns", "VAT schemes explained", "/blog/vat-schemes-explained/"],
  ["bookkeeping", "VAT schemes explained", "/blog/vat-schemes-explained/"],
  ["personal-tax-returns", "Landlord tax and records guide", "/blog/landlord-tax-and-records-guide/"],
  ["tax-planning", "Landlord tax and records guide", "/blog/landlord-tax-and-records-guide/"],
  ["cis-returns", "Contractor accountant guide", "/blog/contractor-accountant-guide/"],
  ["limited-company-accounts", "Director salary and dividends", "/blog/director-salary-and-dividends/"],
  ["tax-planning", "Director salary and dividends", "/blog/director-salary-and-dividends/"],
  ["payroll", "Director salary and dividends", "/blog/director-salary-and-dividends/"],
  ["sole-trader-accounts", "Sole trader allowable expenses", "/blog/sole-trader-allowable-expenses/"],
  ["personal-tax-returns", "Sole trader allowable expenses", "/blog/sole-trader-allowable-expenses/"],
  ["company-tax-returns", "Corporation Tax deadlines guide", "/blog/corporation-tax-deadlines-guide/"],
  ["limited-company-accounts", "Corporation Tax deadlines guide", "/blog/corporation-tax-deadlines-guide/"],
  ["limited-company-accounts", "Companies House filing guide", "/blog/companies-house-filing-guide/"],
  ["company-formations", "Companies House filing guide", "/blog/companies-house-filing-guide/"],
  ["bookkeeping", "Bookkeeping vs accounting", "/blog/bookkeeping-vs-accounting/"],
  ["management-accounts", "Bookkeeping vs accounting", "/blog/bookkeeping-vs-accounting/"],
  ["sole-trader-accounts", "Register as self-employed", "/blog/register-as-self-employed-uk/"],
  ["personal-tax-returns", "Register as self-employed", "/blog/register-as-self-employed-uk/"],
  ["personal-tax-returns", "Payments on account explained", "/blog/payments-on-account-explained/"],
  ["tax-planning", "Payments on account explained", "/blog/payments-on-account-explained/"],
  ["sole-trader-accounts", "Contractor accountant guide", "/blog/contractor-accountant-guide/"]
].forEach(([slug, label, href]) => { (serviceRelatedGuides[slug] ||= []).push([label, href]); });

const locations = [
  {
    slug: "accountants-hull",
    title: "Accountants in Hull city centre",
    seoTitle: "Hull City Centre Accountant on Bond Street",
    place: "Hull",
    localDetails: ["City-centre appointments are available at the Bond Street office.", "Support is available to traders around Hull's city centre, industrial estates and surrounding neighbourhoods.", "Clients can deliver records in person or work remotely."],
    localFaq: ["Where is the Hull office?", "JT Accountancy is based at 66 Bond Street in Hull city centre. Arrange a time before visiting so the right team member is available."],
    summary: "Local accountancy, tax and bookkeeping support for sole traders, limited companies and small employers across Hull.",
    angle: "Hull businesses often need a mix of year-end compliance, VAT, payroll and practical advice that fits around day-to-day trading. JT Accountancy provides direct support from a Hull-based accountant who keeps communication clear and deadlines visible."
  },
  {
    slug: "accountants-kirk-ella",
    title: "Accountants in Kirk Ella",
    place: "Kirk Ella",
    localDetails: ["Kirk Ella is a short journey from the Bond Street office via the A164 and A63.", "Support suits consultants, landlords, directors and family businesses based in the village.", "Meetings can be held in Hull or handled remotely."],
    localFaq: ["Do you meet clients from Kirk Ella in person?", "Yes. Kirk Ella clients can arrange a meeting at the Hull office or send records securely and work remotely."],
    summary: "Friendly accounting support for businesses and individuals in Kirk Ella and the surrounding villages.",
    angle: "JT Accountancy supports Kirk Ella directors, landlords, consultants, sole traders and family businesses that want a Hull accountant with clear communication and practical tax advice."
  },
  {
    slug: "accountants-beverley",
    title: "Accountants in Beverley",
    place: "Beverley",
    localDetails: ["Beverley clients can reach the Hull office directly via the A1079.", "The service covers established independents, new ventures, landlords and owner-managed companies.", "Cloud bookkeeping and remote document exchange reduce unnecessary journeys."],
    localFaq: ["Can Beverley businesses use JT Accountancy remotely?", "Yes. Calls, cloud records and secure document exchange allow most work to be completed remotely, with Hull office meetings available when useful."],
    summary: "Accounts, self assessment, VAT and payroll services for small businesses around Beverley.",
    angle: "For Beverley business owners, the focus is simple: tidy records, accurate returns and useful advice before decisions become urgent. JT Accountancy supports both established businesses and new ventures."
  },
  {
    slug: "accountants-cottingham",
    title: "Accountants in Cottingham",
    place: "Cottingham",
    localDetails: ["Cottingham is close to the Hull office via Beverley Road.", "Support is available for local contractors, landlords, sole traders and limited companies.", "Records can be dropped at Bond Street by appointment or shared remotely."],
    localFaq: ["How do Cottingham clients send their records?", "Records can be brought to the Bond Street office by appointment or shared remotely using the agreed bookkeeping and document process."],
    summary: "Personal tax, bookkeeping and company accounts support for clients in Cottingham.",
    angle: "Cottingham clients can access flexible accountancy support without the formality of a large firm. The service is built around clear answers, reliable filing and practical tax planning."
  },
  {
    slug: "accountants-hessle",
    title: "Accountants in Hessle",
    place: "Hessle",
    localDetails: ["Hessle clients have a straightforward route to the Hull office via the A63.", "JT Accountancy supports local professional services, landlords, trades and owner-managed companies.", "Meetings are available in Hull, while routine filings can be handled remotely."],
    localFaq: ["Is the office convenient from Hessle?", "The Bond Street office is in central Hull and can be reached from Hessle via the A63. Remote appointments are also available."],
    summary: "Accounts, bookkeeping, VAT and tax return support for small businesses and individuals in Hessle.",
    angle: "JT Accountancy supports Hessle business owners, directors, landlords and self-employed clients who want clear advice, tidy records and dependable filing support from a Hull-based practice."
  },
  {
    slug: "accountants-anlaby",
    title: "Accountants in Anlaby",
    place: "Anlaby",
    localDetails: ["Anlaby is within easy reach of the Hull office through west Hull.", "The team supports new businesses, established companies, sole traders and personal tax clients.", "Clients can choose office appointments, calls or remote record sharing."],
    localFaq: ["Do you support new businesses in Anlaby?", "Yes. JT Accountancy can help Anlaby start-ups choose a structure, set up bookkeeping and understand their first filing deadlines."],
    summary: "Accounts, bookkeeping, payroll and tax return support for small businesses and individuals in Anlaby.",
    angle: "Anlaby clients can work with JT Accountancy for year-end accounts, self assessment, payroll, VAT and bookkeeping without needing a large firm. Support is available from the Hull office or remotely."
  },
  {
    slug: "accountants-willerby",
    title: "Accountants in Willerby",
    place: "Willerby",
    localDetails: ["Willerby clients can reach the office via west Hull and the A164 corridor.", "Support is suited to directors, consultants, landlords, employers and self-employed people.", "Regular bookkeeping, VAT and payroll work can be managed remotely."],
    localFaq: ["Can you take over from my current accountant in Willerby?", "Yes. Jordan can explain the process and request professional clearance from your previous accountant once you decide to move."],
    summary: "Friendly accountancy and tax support for directors, sole traders, landlords and employers in Willerby.",
    angle: "JT Accountancy supports Willerby clients who want practical help with accounts, tax returns, payroll, VAT and record keeping, with clear communication from Jordan and the team."
  },
  {
    slug: "accountants-kingswood",
    title: "Accountants in Kingswood",
    place: "Kingswood",
    localDetails: ["Kingswood clients are connected to central Hull via Beverley Road.", "JT Accountancy works with retailers, contractors, landlords and small employers in the area.", "Digital records make it easy to combine remote support with office meetings when needed."],
    localFaq: ["Can you handle payroll and VAT for a Kingswood business?", "Yes. Payroll, VAT returns and bookkeeping can be coordinated with annual accounts so deadlines and records stay joined up."],
    summary: "Local accounts, VAT, payroll, bookkeeping and self assessment support for clients in Kingswood.",
    angle: "For Kingswood business owners and individuals, JT Accountancy provides straightforward accounting support from Hull, helping clients keep records tidy and deadlines under control."
  },
  {
    slug: "accountants-east-yorkshire",
    title: "Accountants in East Yorkshire",
    place: "East Yorkshire",
    localDetails: ["Remote support is available throughout East Yorkshire, backed by the Hull office.", "The practice works with rural businesses, market-town independents, landlords and owner-managed companies.", "Calls and digital records keep routine work moving without frequent travel."],
    localFaq: ["Do I need to travel to Hull from elsewhere in East Yorkshire?", "No. Most records and meetings can be handled remotely, although appointments at the Bond Street office are available."],
    summary: "Accountancy services for small businesses and self-employed clients throughout East Yorkshire.",
    angle: "JT Accountancy works with clients across East Yorkshire, supporting businesses that need dependable compliance and a responsive point of contact throughout the year."
  }
];

const locationGeo = {
  "accountants-hull": [53.7457, -0.3367],
  "accountants-kirk-ella": [53.7357, -0.4410],
  "accountants-beverley": [53.8419, -0.4351],
  "accountants-cottingham": [53.7814, -0.4073],
  "accountants-hessle": [53.7176, -0.4402],
  "accountants-anlaby": [53.7324, -0.4304],
  "accountants-willerby": [53.7627, -0.4380],
  "accountants-kingswood": [53.8036, -0.3018],
  "accountants-east-yorkshire": [53.9000, -0.5000]
};

const locationNearby = {
  "accountants-hull": ["accountants-kingswood", "accountants-cottingham", "accountants-anlaby", "accountants-hessle"],
  "accountants-kirk-ella": ["accountants-anlaby", "accountants-hessle", "accountants-willerby", "accountants-hull"],
  "accountants-beverley": ["accountants-cottingham", "accountants-kingswood", "accountants-east-yorkshire", "accountants-hull"],
  "accountants-cottingham": ["accountants-willerby", "accountants-beverley", "accountants-kingswood", "accountants-hull"],
  "accountants-hessle": ["accountants-anlaby", "accountants-kirk-ella", "accountants-hull", "accountants-east-yorkshire"],
  "accountants-anlaby": ["accountants-kirk-ella", "accountants-hessle", "accountants-willerby", "accountants-hull"],
  "accountants-willerby": ["accountants-kirk-ella", "accountants-cottingham", "accountants-anlaby", "accountants-hull"],
  "accountants-kingswood": ["accountants-hull", "accountants-cottingham", "accountants-beverley", "accountants-east-yorkshire"],
  "accountants-east-yorkshire": ["accountants-beverley", "accountants-hessle", "accountants-hull", "accountants-cottingham"]
};

const locationContext = {
  "accountants-hull": [
    "The Bond Street office sits in the city centre close to Albion Street and Hull New Theatre, which makes it easy to reach on foot from the Old Town, the Fruit Market and the rest of the centre.",
    "Typical work here includes independent shops and hospitality, creative and professional services, tradespeople, port-linked suppliers and landlords with city rental property."
  ],
  "accountants-kirk-ella": [
    "Kirk Ella is a village on the western edge of Hull, close to the A164 and A63, and many local clients commute into the city or run businesses from home.",
    "Typical work includes company directors, contractors, landlords and family-run businesses that want accounts and tax handled without a long trip into the office."
  ],
  "accountants-beverley": [
    "Beverley is a historic market town known for its Minster, Saturday Market and the Flemingate shopping area, with a strong mix of independent traders.",
    "Typical work includes independent retailers, hospitality, professional and creative businesses, landlords and owner-managed companies across the town and surrounding villages."
  ],
  "accountants-cottingham": [
    "Cottingham is a large village north-west of Hull with its own centre around King Street and Hallgate, and it is well connected to Hull and Beverley.",
    "Typical work includes local independents, contractors, healthcare and professional staff with extra income, landlords and small limited companies."
  ],
  "accountants-hessle": [
    "Hessle sits beside the Humber Bridge and the foreshore, with a town centre around Hessle Square and good road links to Hull and the A63.",
    "Typical work includes local trades, independents around the square, professional practices, landlords and self-employed people who live in the town."
  ],
  "accountants-anlaby": [
    "Anlaby lies along the Anlaby Road corridor between Hull and Hessle, and is well placed for businesses that serve both areas.",
    "Typical work includes start-ups, trades, small retailers, landlords and people who need a personal tax return handled alongside a small business."
  ],
  "accountants-willerby": [
    "Willerby is a busy suburb west of Hull with shops around Willerby Square and quick access to the A164 and the Humber Bridge.",
    "Typical work includes directors, consultants, landlords, small employers and self-employed professionals who live or work in the area."
  ],
  "accountants-kingswood": [
    "Kingswood is a large residential and retail area north of Hull, centred on Kingswood Retail Park, with good links back into the city via Beverley Road.",
    "Typical work includes retailers, contractors, small employers, landlords and sole traders who run their business locally."
  ],
  "accountants-east-yorkshire": [
    "East Yorkshire covers market towns such as Driffield, Pocklington and Howden, the Wolds and the coast around Hornsea and Withernsea.",
    "Typical work includes farms and rural businesses, holiday lets, independent traders and self-employed people who prefer to work remotely with a Hull-based accountant."
  ]
};

const locationServiceSlugs = ["limited-company-accounts", "sole-trader-accounts", "personal-tax-returns", "bookkeeping", "vat-returns", "payroll"];

const blogPosts = [
  {
    slug: "tax-return-hull",
    title: "Tax return in Hull: what to gather before 31 January 2027",
    seoTitle: "Self Assessment Checklist, 31 Jan 2027",
    date: "2026-12-08",
    modified: "2026-12-11",
    category: "Self Assessment",
    summary: "Need a tax return done in Hull? What to gather for the 2025/26 Self Assessment return, how the process works and what to do if you are running late.",
    image: "/assets/jt-jordan-desk.jpeg",
    fact: { title: "31 January 2027", text: "The online filing and payment deadline for the 2025/26 tax year. It falls on a Sunday, so plan to finish well before it." },
    sidebar: { title: "Want your return done?", text: "JT Accountancy prepares and submits Self Assessment returns for people in Hull and East Yorkshire.", button: "Ask about your tax return" },
    sources: {
      text: "Deadlines and penalty rules come from HMRC and can change. Check the current position on GOV.UK.",
      links: [
        { label: "GOV.UK: Self Assessment tax returns", href: "https://www.gov.uk/self-assessment-tax-returns" },
        { label: "GOV.UK: check if you need to send a tax return", href: "https://www.gov.uk/check-if-you-need-tax-return" }
      ]
    },
    body: `
      <p><strong>If you need to file a Self Assessment tax return for 2025/26, the online deadline is 31 January 2027, and the tax due is normally payable the same day.</strong> That return covers 6 April 2025 to 5 April 2026. Most of the work is gathering the right records, so start there.</p>
      <h2>Who in Hull usually needs to file</h2>
      <ul class="check-list">
        <li>Sole traders and partners in a business partnership.</li>
        <li>Landlords with rental income to report.</li>
        <li>People with untaxed income, such as side work alongside a job.</li>
        <li>Some company directors, particularly those receiving dividends.</li>
        <li>Anyone HMRC has asked to send a return.</li>
      </ul>
      <p>If you are unsure, use the GOV.UK checker linked below before you assume either way.</p>
      <h2>What to gather</h2>
      <ul class="feature-list">
        <li><strong>Your Unique Taxpayer Reference</strong> and National Insurance number.</li>
        <li><strong>Employment forms:</strong> your P60, plus a P45 or P11D if you have one.</li>
        <li><strong>Business records:</strong> sales, expenses, bank statements and any mileage log.</li>
        <li><strong>Rental records:</strong> rent received, agent statements, repairs, insurance and mortgage interest.</li>
        <li><strong>Other income:</strong> savings interest, dividends and gains on anything you sold.</li>
        <li><strong>Reliefs:</strong> pension contributions and Gift Aid donations.</li>
      </ul>
      <h2>How the process works with us</h2>
      <p>We review your income sources, tell you what is missing, prepare the return and check the allowances and reliefs that apply. You see the figures and the amount to pay before anything goes to HMRC. We then submit it and help you plan the payment.</p>
      <h2>New to Self Assessment?</h2>
      <p>You normally need to tell HMRC by 5 October after the tax year. If you missed that date for 2025/26, register now rather than waiting, because your reference number takes time to arrive. Our guide to <a href="/blog/register-as-self-employed-uk/">registering as self-employed</a> explains the steps.</p>
      <h2>If January is already close</h2>
      <p>A late return normally brings an automatic £100 penalty, even if there is no tax to pay, and further charges build up over time. Interest is charged on late payments. File as early as you can, and read about <a href="/blog/self-assessment-deadlines-and-penalties/">Self Assessment deadlines and penalties</a>. If your bill is higher than expected, <a href="/blog/payments-on-account-explained/">payments on account</a> are often the reason.</p>
      <p>See our <a href="/services/personal-tax-returns/">Self Assessment tax returns in Hull</a>, or <a href="/contact/">get in touch</a> to book a free initial chat at our Bond Street office or remotely.</p>
`
  },
  {
    slug: "hull-accountant",
    title: "Choosing a Hull accountant: what to ask before you decide",
    seoTitle: "Choosing an Accountant: Questions to Ask",
    date: "2026-12-08",
    modified: "2026-12-11",
    category: "Choosing an accountant",
    summary: "How to choose a Hull accountant for your business: the questions to ask, what a good answer sounds like and what to have ready for a first chat.",
    image: "/assets/jt-bond-street-team.jpeg",
    fact: { title: "Ask who you will speak to", text: "Knowing your day-to-day contact tells you more about a firm than a list of services." },
    sidebar: { title: "Looking for a Hull accountant?", text: "Meet Jordan and the team at 66 Bond Street, or talk to us remotely. The first chat is free.", button: "Book a free initial chat" },
    sources: {
      text: "If you want to check an accountant's supervision or credentials, these official pages are a starting point.",
      links: [
        { label: "GOV.UK: money laundering regulations, who needs to register", href: "https://www.gov.uk/guidance/money-laundering-regulations-who-needs-to-register" },
        { label: "GOV.UK: appoint someone to deal with HMRC for you", href: "https://www.gov.uk/appoint-tax-agent" }
      ]
    },
    body: `
      <p><strong>The right Hull accountant is one who handles the work you actually have, answers in plain English and tells you what they need from you before a deadline arrives.</strong> A short first conversation is usually enough to tell.</p>
      <h2>Start with what you need</h2>
      <p>A sole trader with one income stream needs something different from a limited company with staff and VAT. Write down which of these apply: year-end accounts, tax returns, bookkeeping, VAT, payroll, CIS or planning. It makes quotes easier to compare.</p>
      <h2>Questions worth asking</h2>
      <ul class="feature-list">
        <li><strong>Who will be my contact?</strong> You should get a name, not just an inbox.</li>
        <li><strong>What is included in the fee?</strong> Ask what costs extra, such as HMRC queries or catching up old records.</li>
        <li><strong>How will you remind me about deadlines?</strong> Ask when they want your records, not only when the filing is due.</li>
        <li><strong>How do I send records?</strong> Software, email or dropping them in should all be discussed up front.</li>
        <li><strong>Have you worked with businesses like mine?</strong> Construction, property and retail each have their own details.</li>
      </ul>
      <h2>Local or remote?</h2>
      <p>Plenty of work can be done online. A local office helps when you would rather bring paperwork in, talk through a decision face to face or sit down at year end. Ideally you get both.</p>
      <h2>Signs to look elsewhere</h2>
      <ul class="check-list">
        <li>Vague answers about fees or what is covered.</li>
        <li>Promises of a particular tax saving before seeing your figures.</li>
        <li>Slow replies before you have even signed up.</li>
      </ul>
      <h2>Already have an accountant?</h2>
      <p>Changing is usually straightforward. See <a href="/blog/how-to-switch-accountants/">how to switch accountants</a>, and for budgeting read <a href="/blog/how-much-does-an-accountant-cost-in-hull/">how much an accountant costs in Hull</a>.</p>
      <p>JT Accountancy are <a href="/">accountants in Hull</a> supporting small businesses and individuals across Hull and East Yorkshire. <a href="/team/">Meet the team</a> or <a href="/contact/">arrange a free initial chat</a>.</p>
`
  },
  {
    slug: "hull-accounting",
    title: "Hull accounting: a year-round plan for small businesses",
    seoTitle: "Small Business Accounting Year Plan",
    date: "2026-12-08",
    modified: "2026-12-11",
    category: "Small business",
    summary: "What good accounting looks like across the year for a small Hull business: monthly habits, quarterly checks and the year-end jobs that matter.",
    image: "/assets/jt-branded-office.jpeg",
    fact: { title: "Little and often", text: "An hour of record keeping each month saves a scramble at year end." },
    sidebar: { title: "Want help through the year?", text: "JT Accountancy can look after your accounts, tax, VAT and payroll from one office on Bond Street.", button: "Talk to us" },
    sources: {
      text: "Filing dates depend on your business structure and year end. Confirm yours on GOV.UK.",
      links: [
        { label: "GOV.UK: running a limited company", href: "https://www.gov.uk/running-a-limited-company" },
        { label: "GOV.UK: business records if you are self-employed", href: "https://www.gov.uk/self-employed-records" }
      ]
    },
    body: `
      <p><strong>Accounting is not only the once-a-year job of preparing figures. For a small Hull business it works best as a simple routine: keep records monthly, check the position quarterly and plan before the year ends.</strong></p>
      <h2>Every month</h2>
      <ul class="check-list">
        <li>Record sales and costs and keep the receipts.</li>
        <li>Match your records to the business bank account.</li>
        <li>Chase unpaid invoices.</li>
        <li>Run payroll and report it to HMRC if you employ people.</li>
        <li>Move money aside for tax.</li>
      </ul>
      <h2>Every quarter</h2>
      <ul class="feature-list">
        <li><strong>VAT:</strong> prepare and check the return if you are registered. If not, watch your rolling 12 month turnover.</li>
        <li><strong>Profit and cash:</strong> compare what you earned with what is in the bank.</li>
        <li><strong>Making Tax Digital:</strong> if it applies to you for Income Tax, send your quarterly updates. See our <a href="/blog/making-tax-digital-income-tax/">Making Tax Digital guide</a>.</li>
      </ul>
      <h2>Before your year end</h2>
      <p>This is when there is still time to act. Look at equipment you plan to buy, pension contributions and, for companies, how directors are paying themselves. Once the year has closed, many of those choices are gone.</p>
      <h2>After your year end</h2>
      <p>A private limited company normally has nine months to file accounts with Companies House. Corporation Tax is usually due nine months and one day after the accounting period, and the company tax return within twelve months. First-year filings can differ. Sole traders report through Self Assessment, with the online deadline on 31 January after the tax year.</p>
      <h2>When to bring in help</h2>
      <p>If records are slipping, you are close to the VAT threshold, you are taking on staff or you cannot tell whether you are making money, it is worth talking to someone. <a href="/services/management-accounts/">Management accounts</a> give you figures during the year, while <a href="/services/limited-company-accounts/">limited company accounts</a> and <a href="/services/sole-trader-accounts/">sole trader accounts</a> cover the year end.</p>
      <p>JT Accountancy works as a <a href="/">small business accountant in Hull</a> for businesses across Hull and East Yorkshire. <a href="/contact/">Book a free initial chat</a>.</p>
`
  },
  {
    slug: "bookkeeping-in-hull",
    title: "Bookkeeping in Hull: when to hand it over and what to expect",
    seoTitle: "When to Outsource Your Bookkeeping",
    date: "2026-12-08",
    modified: "2026-12-11",
    category: "Bookkeeping",
    summary: "Thinking about getting help with bookkeeping in Hull? The signs it is time, what we need from you and how a catch-up on old records works.",
    image: "/assets/jt-accounts-work.jpeg",
    fact: { title: "Tidy books, better decisions", text: "Up-to-date records show what you are owed, what you owe and what you can afford." },
    sidebar: { title: "Behind on your books?", text: "JT Accountancy can catch up your records and keep them current.", button: "Ask about bookkeeping" },
    sources: {
      text: "Record keeping rules differ for companies and the self-employed. These official pages set them out.",
      links: [
        { label: "GOV.UK: business records if you are self-employed", href: "https://www.gov.uk/self-employed-records" },
        { label: "GOV.UK: company and accounting records", href: "https://www.gov.uk/running-a-limited-company/company-and-accounting-records" }
      ]
    },
    body: `
      <p><strong>It is time to hand over your bookkeeping when it is regularly late, taking up your evenings or leaving you unsure what is in the pot for tax.</strong> Help does not have to mean giving up sight of your own figures.</p>
      <h2>Signs it is time</h2>
      <ul class="check-list">
        <li>Receipts are in the van, your wallet and a drawer.</li>
        <li>The bank account has not been reconciled for months.</li>
        <li>VAT returns are a last-minute rush.</li>
        <li>You are not sure who still owes you money.</li>
      </ul>
      <h2>What bookkeeping support covers</h2>
      <ul class="feature-list">
        <li><strong>Sales and purchase records</strong> entered and organised.</li>
        <li><strong>Bank reconciliation</strong> so the books agree with the account.</li>
        <li><strong>Cloud software support</strong> if you use it or want to start.</li>
        <li><strong>Receipts and expenses</strong> kept where they can be found.</li>
        <li><strong>Regular reviews</strong> to catch gaps before they grow.</li>
      </ul>
      <h2>What we will need from you</h2>
      <p>Bank statements or a bank feed, sales invoices, purchase receipts, details of any cash taken or spent, and a note of anything unusual, such as a loan or a vehicle purchase.</p>
      <h2>Catching up a backlog</h2>
      <p>Do not wait until everything is sorted before asking. Gather what you have, tell us the period that is missing and we can work through it in order, flagging anything that needs your answer. Starting before the year end gives more time to find missing items.</p>
      <h2>Doing some of it yourself</h2>
      <p>Many owners raise invoices and photograph receipts, then leave reconciliation and checking to an accountant. Agree who does what, so nothing is entered twice or missed. For the difference between the two roles, read <a href="/blog/bookkeeping-vs-accounting/">bookkeeping vs accounting</a>.</p>
      <p>See our <a href="/services/bookkeeping/">bookkeeping services in Hull</a> and East Yorkshire, or <a href="/contact/">get in touch</a>.</p>
`
  },
  {
    slug: "payroll-in-hull",
    title: "Payroll in Hull: how outsourcing your pay runs works",
    seoTitle: "Outsourcing Payroll: How It Works",
    date: "2026-12-08",
    modified: "2026-12-11",
    category: "Payroll",
    summary: "What happens when you outsource payroll in Hull: what you send each period, what gets done for you, what stays your responsibility and how to switch.",
    image: "/assets/jt-team-laptop.jpeg",
    fact: { title: "Report on or before payday", text: "HMRC expects a Full Payment Submission on or before the day your staff are paid." },
    sidebar: { title: "Thinking of outsourcing?", text: "JT Accountancy runs weekly and monthly payroll for small employers.", button: "Talk about payroll" },
    sources: {
      text: "Employer rates, thresholds and deadlines change. Check the current rules on GOV.UK.",
      links: [
        { label: "GOV.UK: running payroll", href: "https://www.gov.uk/running-payroll" },
        { label: "GOV.UK: workplace pensions for employers", href: "https://www.gov.uk/workplace-pensions-employers" }
      ]
    },
    body: `
      <p><strong>Outsourcing payroll means you tell your accountant what changed each pay period, and they produce the payslips and send the figures to HMRC.</strong> You remain the employer, so accurate information and paying on time still sit with you.</p>
      <h2>What you send each period</h2>
      <ul class="check-list">
        <li>Hours, overtime, bonuses and commission.</li>
        <li>New starters and leavers.</li>
        <li>Sickness, parental leave and other absence.</li>
        <li>Pay rate changes and agreed deductions.</li>
      </ul>
      <h2>What gets done for you</h2>
      <ul class="feature-list">
        <li><strong>Payslips and payroll reports</strong> for weekly or monthly runs.</li>
        <li><strong>RTI submissions</strong> to HMRC.</li>
        <li><strong>Starter and leaver processing.</strong></li>
        <li><strong>Workplace pension coordination.</strong></li>
      </ul>
      <h2>What stays with you</h2>
      <p>Paying your staff, paying HMRC and the pension provider on time, checking right to work and meeting minimum wage rules remain your responsibility as employer. Agree a cut-off date for changes that leaves time to check the payslips before payday.</p>
      <h2>Moving payroll mid-year</h2>
      <p>You do not have to wait for April. The new provider needs your PAYE references, employee details, tax codes, year-to-date figures and pension scheme information. Pick a clean changeover date so no pay period is reported twice or missed.</p>
      <h2>Directors on their own</h2>
      <p>A one-director company can need payroll too, depending on how the salary is set. Our guide to <a href="/blog/director-salary-and-dividends/">director salary and dividends</a> explains the choice.</p>
      <p>For the steps in each pay run, see <a href="/blog/small-business-payroll-guide/">running payroll for a small business</a>. To hand it over, look at our <a href="/services/payroll/">payroll services in Hull</a> or <a href="/contact/">contact us</a>.</p>
`
  },
  {
    slug: "director-salary-and-dividends",
    title: "Director salary and dividends: how to pay yourself from a limited company",
    seoTitle: "Director Salary vs Dividends",
    date: "2026-11-13",
    modified: "2026-11-13",
    category: "Limited Companies",
    summary: "How limited company directors can take money out through salary and dividends, and what to think about before choosing a mix.",
    image: "/assets/jt-company-tax.jpeg",
    fact: { title: "Salary and dividends are taxed differently", text: "Salary is a business cost taxed through payroll. Dividends come from profits that have already been taxed." },
    sidebar: { title: "Unsure how to pay yourself?", text: "JT Accountancy can work out a sensible salary and dividend mix and keep the paperwork in order.", button: "Talk about director pay" },
    sources: {
      text: "Tax rates, allowances and National Insurance thresholds change each tax year, so check the current figures or ask us before you decide.",
      links: [
        { label: "GOV.UK: running a limited company", href: "https://www.gov.uk/running-a-limited-company" },
        { label: "GOV.UK: tax on dividends", href: "https://www.gov.uk/tax-on-dividends" }
      ]
    },
    body: `
      <p><strong>Most limited company directors take money out as a mix of a small salary and dividends.</strong> The mix matters because salary and dividends are taxed in different ways, and because dividends can only be paid when the company has enough profit to support them.</p>
      <h2>How salary works</h2>
      <p>A director's salary is paid through payroll, so it needs a PAYE scheme and monthly or regular submissions to HMRC. Salary is normally a deductible cost for the company, which reduces Corporation Tax. It may also create National Insurance for you and the company, depending on how much you pay and the thresholds for the year. Some directors choose a salary that is high enough to count towards qualifying National Insurance years without triggering much extra cost. Check the current thresholds before settling on a figure.</p>
      <h2>How dividends work</h2>
      <p>Dividends are paid out of profits the company has already paid Corporation Tax on, so they are not a business expense. You pay Income Tax on dividends above your dividend allowance, at dividend tax rates that depend on your total income. Dividends must be declared properly, with board minutes and a dividend voucher for each payment, and they can only be paid from available retained profits.</p>
      <h2>Why you cannot just take money out</h2>
      <ul class="feature-list">
        <li><strong>Money in the business bank account is not automatically yours.</strong> The company and the director are separate.</li>
        <li><strong>Taking money out without salary or a dividend</strong> is normally recorded in a director's loan account, which can create tax charges if it is overdrawn at the year end.</li>
        <li><strong>Paying dividends without enough profit</strong> can mean the payments are unlawful and may need repaying.</li>
      </ul>
      <h2>Things to consider before choosing a mix</h2>
      <ul class="check-list">
        <li>How much profit the company is expected to make this year.</li>
        <li>Your other income, including a job, rental income or a partner's income.</li>
        <li>Whether you need a mortgage or credit, where lenders may look at salary and dividends differently.</li>
        <li>Whether you want to leave money in the company to grow or cover a slow period.</li>
        <li>Whether you share ownership with anyone else, as dividends follow shareholdings.</li>
      </ul>
      <h2>Keep records as you go</h2>
      <p>Keep payroll records, dividend vouchers and board minutes, and check the director's loan account regularly rather than once a year. Our guide to <a href="/blog/sole-trader-or-limited-company/">sole trader or limited company</a> covers when a company makes sense in the first place.</p>
      <p>If you run a company in Hull or East Yorkshire, our <a href="/services/limited-company-accounts/">limited company accounts service</a> and <a href="/services/tax-planning/">tax planning</a> can help you decide how to draw income, or you can <a href="/contact/">get in touch</a>.</p>
`
  },
  {
    slug: "sole-trader-allowable-expenses",
    title: "Sole trader allowable expenses: what you can and cannot claim",
    seoTitle: "Sole Trader Allowable Expenses",
    date: "2026-11-13",
    modified: "2026-11-13",
    category: "Sole Traders",
    summary: "A plain guide to the business costs sole traders can usually deduct, the costs that are not allowed and the records HMRC expects you to keep.",
    image: "/assets/jt-jordan-desk.jpeg",
    fact: { title: "Claim what is wholly for business", text: "Costs must be incurred for the business. Mixed personal and business costs need to be split." },
    sidebar: { title: "Not sure what you can claim?", text: "JT Accountancy can check your expenses, keep your records tidy and prepare your Self Assessment return.", button: "Ask about expenses" },
    sources: {
      text: "This is general information based on GOV.UK guidance. Allowances and flat rates change, so check current rules or ask us about your own situation.",
      links: [
        { label: "GOV.UK: expenses if you are self-employed", href: "https://www.gov.uk/expenses-if-youre-self-employed" },
        { label: "GOV.UK: simplified expenses", href: "https://www.gov.uk/simpler-income-tax-simplified-expenses" }
      ]
    },
    body: `
      <p><strong>As a sole trader you can deduct the costs of running your business from your income, so you only pay tax on the profit.</strong> The rule of thumb is that a cost must be incurred wholly and exclusively for the business, with a sensible split where a cost is partly personal.</p>
      <h2>Costs you can normally claim</h2>
      <ul class="feature-list">
        <li><strong>Stock and materials</strong> you buy to make or sell your products.</li>
        <li><strong>Premises costs</strong> such as rent, business rates and utilities for a workshop, shop or office.</li>
        <li><strong>Travel</strong> for business journeys, including fuel, parking, fares and mileage, but not normal commuting.</li>
        <li><strong>Phone, internet and software</strong> used for the business, split if you also use them privately.</li>
        <li><strong>Insurance, professional fees and subscriptions</strong> that relate to your trade.</li>
        <li><strong>Marketing</strong> such as advertising, your website and branded stationery.</li>
        <li><strong>Accountancy and bank charges</strong> connected to the business.</li>
      </ul>
      <h2>Costs you cannot claim</h2>
      <ul class="check-list">
        <li>Personal spending, even if you paid for it from the business account.</li>
        <li>Everyday clothing, as opposed to uniforms or protective clothing.</li>
        <li>Client entertainment, which is not allowable for tax.</li>
        <li>Fines and penalties, including parking and speeding fines.</li>
        <li>Buying equipment or vehicles in a way that is not claimed under the capital allowance rules.</li>
      </ul>
      <h2>Working from home</h2>
      <p>If you work from home, you can claim a share of household costs, or use HMRC's flat-rate method based on the hours you work from home. The flat rate is simpler, but it is worth comparing it with a proportion of your actual costs if they are high.</p>
      <h2>Vehicles and mileage</h2>
      <p>HMRC allows you to use simplified mileage rates instead of claiming actual running costs, but you generally need to pick one method for a vehicle and stick to it. Keep a mileage log with dates, destinations and reasons for each journey.</p>
      <h2>The trading allowance</h2>
      <p>There is a trading allowance that can cover a small amount of trading income without needing to report it, or can be used instead of claiming actual expenses. It is mainly useful for people with very small side income. If your costs are higher than the allowance, claiming the actual expenses is normally better.</p>
      <h2>Keep the evidence</h2>
      <p>You need receipts, invoices and bank statements to support what you claim, normally for at least five years after the 31 January deadline. Our <a href="/blog/self-employed-records-checklist/">records checklist</a> and our guide on <a href="/blog/how-long-to-keep-business-records/">how long to keep business records</a> explain what to keep.</p>
      <p>For help with sole trader accounts in Hull and East Yorkshire, see our <a href="/services/sole-trader-accounts/">sole trader accounts service</a>.</p>
`
  },
  {
    slug: "corporation-tax-deadlines-guide",
    title: "Corporation Tax deadlines: when to file and pay for a small company",
    seoTitle: "Corporation Tax Deadlines Guide",
    date: "2026-11-12",
    modified: "2026-11-12",
    category: "Corporation Tax",
    summary: "How the Corporation Tax deadlines work for a small limited company, which dates are different and what can go wrong if you miss them.",
    image: "/assets/jt-company-tax.jpeg",
    fact: { title: "Payment is due before the return", text: "Corporation Tax is normally due nine months and one day after your accounting period ends, earlier than the return itself." },
    sidebar: { title: "Want your company dates tracked?", text: "JT Accountancy can prepare your accounts and Company Tax Return and keep your deadlines visible.", button: "Talk about company tax" },
    sources: {
      text: "Deadlines and penalties are set by HMRC and Companies House. Check your own dates in your company's online accounts, as they depend on your accounting period.",
      links: [
        { label: "GOV.UK: Company Tax Returns", href: "https://www.gov.uk/company-tax-returns" },
        { label: "GOV.UK: prepare your company annual accounts", href: "https://www.gov.uk/prepare-file-annual-accounts-for-limited-company" }
      ]
    },
    body: `
      <p><strong>A small limited company has more than one deadline each year, and the tax payment usually falls due before the tax return.</strong> Missing any of them can mean penalties and interest, so it helps to know which date applies to what.</p>
      <h2>The main dates for a company</h2>
      <ul class="feature-list">
        <li><strong>Pay Corporation Tax:</strong> normally nine months and one day after the end of your accounting period.</li>
        <li><strong>File the Company Tax Return (CT600):</strong> normally 12 months after the end of the accounting period.</li>
        <li><strong>File annual accounts at Companies House:</strong> normally nine months after the end of the financial year for a private company.</li>
        <li><strong>File the confirmation statement:</strong> at least once every 12 months.</li>
      </ul>
      <p>Your first accounts are an exception. The deadline for a first set of accounts at Companies House is based on your incorporation date, so check it as soon as you form the company.</p>
      <h2>Why the payment date catches people out</h2>
      <p>Because the payment is due nine months and one day after your year end, you usually have to pay before you have filed the return. That means the tax bill needs estimating, ideally with the accounts prepared well before the payment date. A company with an unexpected profit can end up scrambling for cash.</p>
      <h2>Larger companies pay differently</h2>
      <p>Companies with higher profits may be required to pay in instalments before the year ends. If your profits are growing, ask whether the instalment rules might apply to you.</p>
      <h2>What happens if you are late</h2>
      <ul class="check-list">
        <li>Late payment of Corporation Tax attracts interest from the due date.</li>
        <li>A late Company Tax Return brings a penalty, which increases the longer it is outstanding.</li>
        <li>Late accounts at Companies House bring automatic penalties that also rise with the delay.</li>
        <li>Repeated lateness can lead to further action against the company and its directors.</li>
      </ul>
      <h2>Keeping on top of it</h2>
      <p>Put every date in a calendar at the start of the year, ask for draft accounts early and set aside money for tax as profits build up. Our guide to <a href="/blog/companies-house-filing-guide/">Companies House filing</a> explains the filings that are separate from HMRC.</p>
      <p>If you need help with company accounts or the return in Hull and East Yorkshire, see our <a href="/services/company-tax-returns/">company tax returns service</a> and <a href="/services/limited-company-accounts/">limited company accounts</a>.</p>
`
  },
  {
    slug: "companies-house-filing-guide",
    title: "Companies House filing: accounts, confirmation statements and changes",
    seoTitle: "Companies House Filing Guide",
    date: "2026-11-12",
    modified: "2026-11-12",
    category: "Limited Companies",
    summary: "What a limited company must file at Companies House, how it differs from HMRC filings and which changes need reporting.",
    image: "/assets/jt-bond-street-team.jpeg",
    fact: { title: "Companies House is separate from HMRC", text: "A company can be up to date with HMRC and still be late with Companies House, and vice versa." },
    sidebar: { title: "Need help with company filings?", text: "JT Accountancy can prepare your accounts and help keep your Companies House records correct.", button: "Ask about company filings" },
    sources: {
      text: "Filing requirements and fees change. Check current guidance on GOV.UK or ask us about your own company.",
      links: [
        { label: "GOV.UK: running a limited company", href: "https://www.gov.uk/running-a-limited-company" },
        { label: "GOV.UK: confirmation statement", href: "https://www.gov.uk/file-your-confirmation-statement-with-companies-house" }
      ]
    },
    body: `
      <p><strong>Every limited company has to keep Companies House up to date, in addition to its tax obligations to HMRC.</strong> The two bodies have different jobs, different deadlines and different penalties, and it is easy to mix them up.</p>
      <h2>Annual accounts</h2>
      <p>A private limited company must file annual accounts with Companies House, which become part of the public record. The filing deadline is normally nine months after the financial year end, and your first accounts have a deadline based on your incorporation date. Small companies can usually file simplified accounts, but you should still keep full records behind them.</p>
      <h2>The confirmation statement</h2>
      <p>The confirmation statement confirms that the information Companies House holds about your company is correct. It must be filed at least once every 12 months and normally covers your registered office, directors, shareholders and the nature of your business. There is a filing fee.</p>
      <h2>Changes you need to report</h2>
      <ul class="feature-list">
        <li><strong>Directors:</strong> appointments, resignations and changes to personal details.</li>
        <li><strong>Registered office address:</strong> if the company moves.</li>
        <li><strong>Shareholders and share capital:</strong> new shares and transfers, usually through the confirmation statement or specific forms.</li>
        <li><strong>People with significant control:</strong> changes to who owns or controls the company.</li>
        <li><strong>Accounting reference date:</strong> if you shorten or extend your financial year.</li>
      </ul>
      <p>Many changes have their own deadline, often within 14 days, so do not wait for the next confirmation statement.</p>
      <h2>Penalties and strike-off</h2>
      <p>Late accounts bring automatic penalties that rise the longer they are outstanding. A company that does not file may be struck off the register, which can leave directors with personal problems and the company's assets in limbo. Do not ignore letters from Companies House.</p>
      <h2>Keep your details current</h2>
      <ul class="check-list">
        <li>Use an address where you can reliably receive post for the registered office.</li>
        <li>Check that your directors' and owners' details are correct.</li>
        <li>Keep company records, including minutes and share records, up to date.</li>
      </ul>
      <p>Our guide to <a href="/blog/limited-company-formation-checklist-hull/">forming a limited company</a> covers the first steps, and the <a href="/blog/corporation-tax-deadlines-guide/">Corporation Tax deadlines guide</a> covers HMRC's side. For help in Hull and East Yorkshire, see our <a href="/services/limited-company-accounts/">limited company accounts service</a>.</p>
`
  },
  {
    slug: "how-to-switch-accountants",
    title: "How to switch accountants without the stress",
    seoTitle: "How to Switch Accountants",
    date: "2026-11-11",
    modified: "2026-11-11",
    category: "Choosing an Accountant",
    summary: "What to check before changing accountant, how the handover works and how to avoid missing a deadline during the move.",
    image: "/assets/jt-office-director.jpeg",
    fact: { title: "Switching is usually simple", text: "The new accountant normally handles the contact with your old one and the HMRC authorisation." },
    sidebar: { title: "Thinking of switching?", text: "JT Accountancy can take over from your current accountant and handle the handover for you.", button: "Talk about switching" },
    sources: {
      text: "Handover practices vary between firms. Ask your new accountant to explain how they handle clearance and records.",
      links: [
        { label: "GOV.UK: appoint someone to deal with HMRC for you", href: "https://www.gov.uk/appoint-tax-agent" }
      ]
    },
    body: `
      <p><strong>Switching accountants is more common than most people think, and it is usually a straightforward process.</strong> The main aim is to avoid a gap in cover, so that no filing or payment is missed while the work moves across.</p>
      <h2>Reasons people switch</h2>
      <ul class="feature-list">
        <li>Slow replies or no named contact.</li>
        <li>Surprise bills or unclear fees.</li>
        <li>Only hearing from the accountant at deadlines.</li>
        <li>Outgrowing the service, for example adding VAT, payroll or a company.</li>
        <li>Wanting advice, not just compliance.</li>
      </ul>
      <h2>Before you make the move</h2>
      <ul class="check-list">
        <li>Check your key dates, including your year end, VAT quarters and the next Self Assessment deadline.</li>
        <li>Check whether you owe your current accountant any fees, and whether they hold any records until paid.</li>
        <li>Ask the new accountant what they will take over and what they will need from you.</li>
        <li>Pick a sensible time. Moving shortly after a year end or before a deadline needs extra care.</li>
      </ul>
      <h2>How the handover works</h2>
      <p>You tell the new accountant who your current accountant is. They normally write to the old accountant to ask for a professional handover, which covers the information they need to take the work on properly. You then authorise the new accountant with HMRC and, for a company, with Companies House authentication details where required. You also tell your old accountant that their appointment has ended.</p>
      <h2>What the new accountant will ask for</h2>
      <ul class="feature-list">
        <li>Previous accounts and tax returns.</li>
        <li>Details of VAT, PAYE and CIS registrations.</li>
        <li>Access to bookkeeping software and bank feeds.</li>
        <li>Details of any open queries with HMRC.</li>
      </ul>
      <h2>Do not leave your own records behind</h2>
      <p>Make sure you hold copies of your own records, receipts and log-ins. Our <a href="/blog/how-long-to-keep-business-records/">guide to keeping business records</a> explains what to keep and for how long.</p>
      <h2>What to look for in the next accountant</h2>
      <p>Look for a named contact, clear pricing and regular communication. Our guide to <a href="/blog/how-much-does-an-accountant-cost-in-hull/">accountant costs in Hull</a> explains what affects fees, and our <a href="/blog/chartered-accountant-vs-accountant/">chartered accountant guide</a> covers qualifications. If you would like to talk about moving to JT Accountancy, <a href="/contact/">get in touch</a>.</p>
`
  },
  {
    slug: "bookkeeping-vs-accounting",
    title: "Bookkeeping vs accounting: what is the difference and which do you need?",
    seoTitle: "Bookkeeping vs Accounting",
    date: "2026-11-11",
    modified: "2026-11-11",
    category: "Bookkeeping",
    summary: "How bookkeeping and accounting differ, what each involves and when a small business needs one, the other or both.",
    image: "/assets/jt-accounts-work.jpeg",
    fact: { title: "Bookkeeping feeds accounting", text: "Tidy day-to-day records make year-end accounts quicker, cheaper and more accurate." },
    sidebar: { title: "Records need catching up?", text: "JT Accountancy can keep your books up to date or tidy them before your accounts are prepared.", button: "Ask about bookkeeping" },
    sources: {
      text: "Where software or filing rules are mentioned, check the latest position on GOV.UK.",
      links: [
        { label: "GOV.UK: keeping your pay and tax records", href: "https://www.gov.uk/keeping-your-pay-tax-records" }
      ]
    },
    body: `
      <p><strong>Bookkeeping is recording your day-to-day transactions. Accounting uses those records to produce accounts, tax figures and advice.</strong> Most small businesses need both, but the balance between them depends on how organised your records are.</p>
      <h2>What bookkeeping covers</h2>
      <ul class="feature-list">
        <li>Recording sales and purchases.</li>
        <li>Matching transactions to the bank account.</li>
        <li>Sorting expenses into categories.</li>
        <li>Chasing and recording invoices and payments.</li>
        <li>Keeping receipts and invoices in order.</li>
        <li>Preparing VAT figures if you are registered.</li>
      </ul>
      <h2>What accounting covers</h2>
      <ul class="feature-list">
        <li>Preparing annual accounts for a limited company, or accounts for a sole trader or partnership.</li>
        <li>Working out the tax you owe and filing the returns.</li>
        <li>Advising on how to structure the business and when to take money out.</li>
        <li>Producing management reports so you can see how the business is doing.</li>
      </ul>
      <h2>Which do you need?</h2>
      <ul class="check-list">
        <li>If you are starting out, you may only need an accountant at year end and a simple record-keeping routine.</li>
        <li>If you are busy, a bookkeeper can keep records current so that you are not catching up at the last minute.</li>
        <li>If you are VAT registered, digital records and regular reconciliation matter more.</li>
        <li>If your records are behind, it is often worth tidying them before the accounts are prepared.</li>
      </ul>
      <h2>Why tidy books save money</h2>
      <p>An accountant who has to sort through missing receipts, unmatched bank entries and unclear transactions will usually spend longer on your accounts. Keeping the records up to date throughout the year can reduce that time and make surprises at year end less likely.</p>
      <h2>Software helps, but does not do it all</h2>
      <p>Cloud bookkeeping software can capture bank feeds and receipts, but someone still needs to check that transactions are coded correctly. Making Tax Digital for VAT also requires digital records for VAT-registered businesses. Our <a href="/blog/self-employed-records-checklist/">records checklist</a> explains what to keep.</p>
      <p>If you would like help with either side, see our <a href="/services/bookkeeping/">bookkeeping service</a> and <a href="/services/management-accounts/">management accounts</a> in Hull and East Yorkshire.</p>
`
  },
  {
    slug: "register-as-self-employed-uk",
    title: "How to register as self-employed in the UK",
    seoTitle: "Register as Self-Employed in the UK",
    date: "2026-11-10",
    modified: "2026-11-10",
    category: "Starting Out",
    summary: "When and how to register as self-employed with HMRC, what the deadline is and the other things to sort out when you start trading.",
    image: "/assets/jt3.jpg",
    fact: { title: "Register by 5 October", text: "If you start trading, you normally need to register for Self Assessment by 5 October following the end of that tax year." },
    sidebar: { title: "Just started trading?", text: "JT Accountancy can register you with HMRC, set up your records and explain what to put aside for tax.", button: "Get started" },
    sources: {
      text: "Registration rules and thresholds can change. Check GOV.UK, or ask us if you are unsure whether you need to register.",
      links: [
        { label: "GOV.UK: set up as a sole trader", href: "https://www.gov.uk/set-up-sole-trader" },
        { label: "GOV.UK: register for Self Assessment", href: "https://www.gov.uk/register-for-self-assessment" }
      ]
    },
    body: `
      <p><strong>If you start working for yourself, you normally need to register with HMRC as self-employed and file a Self Assessment return.</strong> You do not need to register as a company to be a sole trader, but you do need to tell HMRC.</p>
      <h2>When you need to register</h2>
      <p>You normally need to register for Self Assessment by 5 October after the end of the tax year in which you started trading. The tax year runs from 6 April to 5 April. Some people with very small trading income may not need to report it, because of the trading allowance, but you should check the rules before deciding.</p>
      <h2>How to register</h2>
      <ul class="check-list">
        <li>Register for Self Assessment online and choose to be self-employed.</li>
        <li>You will receive a Unique Taxpayer Reference (UTR) in the post, which can take a few weeks.</li>
        <li>Activate your online account when the activation code arrives.</li>
        <li>Make a note of your first filing and payment deadlines.</li>
      </ul>
      <h2>Other things to think about</h2>
      <ul class="feature-list">
        <li><strong>National Insurance:</strong> self-employed people pay Class 2 and Class 4 depending on profits and current rules.</li>
        <li><strong>Records:</strong> keep every sale and expense from day one. Our <a href="/blog/self-employed-records-checklist/">records checklist</a> shows what to hold.</li>
        <li><strong>A separate bank account:</strong> not a legal requirement for sole traders, but it makes record keeping much easier.</li>
        <li><strong>Insurance:</strong> depending on the work, you may need public liability or professional indemnity cover.</li>
        <li><strong>VAT:</strong> you must register if your taxable turnover goes over the threshold. See <a href="/blog/when-do-you-need-to-register-for-vat/">when you need to register for VAT</a>.</li>
      </ul>
      <h2>Set money aside for tax</h2>
      <p>As a sole trader, no tax is taken from your income as you earn it, so the bill arrives later. A common approach is to move a percentage of each payment into a separate account. Your accountant can suggest a figure based on your profit. Read our <a href="/blog/self-assessment-deadlines-and-penalties/">Self Assessment deadlines guide</a> to see when payments are due.</p>
      <h2>Sole trader or company?</h2>
      <p>You can start as a sole trader and move to a limited company later. Our guide to <a href="/blog/sole-trader-or-limited-company/">sole trader or limited company</a> covers the trade-offs. If you are starting in Hull or East Yorkshire, see our <a href="/services/sole-trader-accounts/">sole trader accounts service</a> or <a href="/contact/">get in touch</a>.</p>
`
  },
  {
    slug: "payments-on-account-explained",
    title: "Payments on account explained: why your tax bill is higher in January",
    seoTitle: "Payments on Account Explained",
    date: "2026-11-10",
    modified: "2026-11-10",
    category: "Self Assessment",
    summary: "What payments on account are, why they catch out first-time Self Assessment filers and how to plan for the January and July payments.",
    image: "/assets/hull-jt-accountancy.jpg",
    fact: { title: "Two advance payments, one balancing payment", text: "Payments on account are advance payments towards next year's tax, each normally half of this year's bill." },
    sidebar: { title: "Surprised by a bigger bill?", text: "JT Accountancy can work out your payments on account and help you plan the cash for January and July.", button: "Ask about tax planning" },
    sources: {
      text: "The rules and thresholds for payments on account can change. Check the current position on GOV.UK or ask us about your own figures.",
      links: [
        { label: "GOV.UK: understand your Self Assessment tax bill", href: "https://www.gov.uk/understand-self-assessment-bill" },
        { label: "GOV.UK: Self Assessment payments on account", href: "https://www.gov.uk/understand-self-assessment-bill/payments-on-account" }
      ]
    },
    body: `
      <p><strong>Payments on account are advance payments towards your next Self Assessment tax bill, and they are the reason many people owe far more than expected in January.</strong> They are normally due on 31 January and 31 July.</p>
      <h2>How they work</h2>
      <p>HMRC bases your payments on account on your last tax bill. You normally make two payments, each half of your previous year's bill, one on 31 January during the tax year and one on 31 July after it. When you file your return, any difference is settled with a balancing payment, usually the following 31 January.</p>
      <h2>Why the first year feels so heavy</h2>
      <p>In the first year you pay tax, you owe the full bill for that year, and the first payment on account towards the following year. That can nearly double the amount due on the first 31 January. It is not an additional tax, because it is an advance payment on next year's bill, but it does need cash.</p>
      <h2>An example in plain terms</h2>
      <ul class="feature-list">
        <li>Year one: your tax bill is £4,000. On 31 January you pay £4,000 plus a first payment on account of £2,000, so £6,000 in total.</li>
        <li>On 31 July you pay the second payment on account of £2,000.</li>
        <li>Year two: if your actual bill is again £4,000, the payments on account have covered it and there is nothing more to pay.</li>
      </ul>
      <h2>Who does not have to make them</h2>
      <p>Payments on account are normally not required if your previous Self Assessment bill was below a set amount, or if most of your tax was already deducted at source, for example through PAYE. Check the current limits, because HMRC can change them.</p>
      <h2>If your income drops</h2>
      <ul class="check-list">
        <li>If you expect a lower bill, you can apply to reduce your payments on account.</li>
        <li>Do not reduce them by more than is justified, because HMRC can charge interest and penalties if you underpay.</li>
        <li>Any overpayment is normally refunded or credited after you file.</li>
      </ul>
      <h2>How to plan</h2>
      <p>Put aside a share of each payment you receive throughout the year, and remember that the January bill may include an advance payment as well as the tax for the year just ended. Our guide to <a href="/blog/self-assessment-deadlines-and-penalties/">Self Assessment deadlines and penalties</a> lists the key dates.</p>
      <p>If you would like your bill forecast in advance, see our <a href="/services/personal-tax-returns/">personal tax returns service</a> and <a href="/services/tax-planning/">tax planning</a> in Hull and East Yorkshire.</p>
`
  },
  {
    slug: "small-business-payroll-guide",
    title: "Running payroll for a small business: what each pay run involves",
    seoTitle: "Payroll for Small Businesses: What to Do",
    date: "2026-11-09",
    modified: "2026-11-09",
    category: "Payroll",
    summary: "A plain-English guide to setting up and running payroll for a small employer, from registering with HMRC to RTI, pensions and year-end forms.",
    image: "/assets/jt-phone-call.jpeg",
    fact: { title: "Payroll runs on deadlines", text: "Pay, report to HMRC and pay HMRC on time, every period, or penalties can follow." },
    sidebar: { title: "Want payroll off your plate?", text: "JT Accountancy can run your payroll, submit it to HMRC and handle pensions, starters and leavers.", button: "Talk about payroll" },
    sources: {
      text: "This guide reflects GOV.UK guidance for employers. Rates, thresholds and deadlines change, so check the current figures before you rely on them.",
      links: [
        { label: "GOV.UK: running payroll", href: "https://www.gov.uk/running-payroll" },
        { label: "GOV.UK: register as an employer", href: "https://www.gov.uk/register-employer" },
        { label: "GOV.UK: workplace pensions, what you must do as an employer", href: "https://www.gov.uk/workplace-pensions/what-you-must-do-as-an-employer" }
      ]
    },
    body: `
      <p><strong>Running payroll means paying your staff correctly, reporting each payment to HMRC on or before payday and paying over the tax and National Insurance you owe.</strong> It is not complicated once it is set up, but each step has a deadline, and mistakes tend to show up in your employees' payslips first.</p>
      <h2>Before your first pay run</h2>
      <ul class="feature-list">
        <li><strong>Register as an employer with HMRC</strong> so you have a PAYE scheme and the references you need. This must be done before the first payday.</li>
        <li><strong>Check each employee's right to work</strong> in the UK and keep a record of the checks.</li>
        <li><strong>Collect starter details</strong> such as name, address, National Insurance number, date of birth and any starter information needed to work out their tax code.</li>
        <li><strong>Choose payroll software</strong> that can send reports to HMRC, or hand the whole job to an accountant.</li>
      </ul>
      <h2>What every pay run involves</h2>
      <ul class="check-list">
        <li>Work out gross pay, including any overtime, bonuses or statutory payments.</li>
        <li>Deduct Income Tax and employee National Insurance using each person's tax code.</li>
        <li>Work out employer National Insurance and any pension contributions.</li>
        <li>Send a Full Payment Submission to HMRC on or before payday, using Real Time Information (RTI).</li>
        <li>Give each employee a payslip showing their pay and deductions.</li>
        <li>Pay HMRC what you owe by the deadline, which is normally the 22nd of the following tax month if you pay electronically.</li>
      </ul>
      <h2>Workplace pensions</h2>
      <p>Employers must enrol eligible staff into a workplace pension and pay in contributions. Eligibility depends on age and earnings, so each employee needs assessing when they start and again as their earnings or circumstances change. You also have ongoing duties to pass contributions to the provider on time and to keep records.</p>
      <h2>Starters and leavers</h2>
      <p>When someone starts, you collect their details and set up their pay and tax code. When someone leaves, you give them a P45 and report the leaving date in your next submission. Getting these wrong is a common cause of incorrect tax codes and employee queries.</p>
      <h2>Year-end tasks</h2>
      <ul class="feature-list">
        <li>Make a final submission for the tax year and confirm your figures with HMRC.</li>
        <li>Give each employee a P60 by 31 May.</li>
        <li>Report any expenses and benefits you provided, if they apply to your staff.</li>
        <li>Check your tax code notices and start the new tax year with the correct rates.</li>
      </ul>
      <h2>Directors-only and very small payrolls</h2>
      <p>A limited company with only a director may still need payroll, particularly if the director takes a salary. The rules for paying yourself differ from the rules for paying staff, so it is worth asking before you decide how to run it. Our guide to <a href="/blog/sole-trader-or-limited-company/">sole trader or limited company</a> explains how the structure affects pay.</p>
      <h2>When to hand payroll to an accountant</h2>
      <p>Many small employers hand payroll over once they have more than a couple of staff, or when pensions, statutory pay or starters and leavers start taking up time. A good payroll service runs each period to your pay dates, submits to HMRC, handles pensions and tells you what to pay and when. If you are in Hull or East Yorkshire, see our <a href="/services/payroll/">payroll service</a> or <a href="/contact/">get in touch</a>.</p>
    `
  },
  {
    slug: "vat-schemes-explained",
    title: "VAT schemes explained: standard, flat rate, cash accounting and annual",
    seoTitle: "VAT Schemes Explained",
    date: "2026-11-06",
    modified: "2026-11-06",
    category: "VAT",
    summary: "How the main UK VAT schemes work, who can use them and what to weigh up before choosing between standard accounting, flat rate, cash accounting and annual accounting.",
    image: "/assets/jt-client-support.jpeg",
    fact: { title: "The scheme changes the cash flow", text: "The same business can pay VAT at different times, or different amounts, depending on the scheme it uses." },
    sidebar: { title: "Unsure which scheme fits?", text: "JT Accountancy can compare the schemes for your sales and costs and handle the returns.", button: "Talk about VAT" },
    sources: {
      text: "Eligibility limits, percentages and deadlines change, so check the current figures on GOV.UK before applying to use a scheme.",
      links: [
        { label: "GOV.UK: VAT Flat Rate Scheme", href: "https://www.gov.uk/vat-flat-rate-scheme" },
        { label: "GOV.UK: VAT Cash Accounting Scheme", href: "https://www.gov.uk/vat-cash-accounting-scheme" },
        { label: "GOV.UK: VAT Annual Accounting Scheme", href: "https://www.gov.uk/vat-annual-accounting-scheme" }
      ]
    },
    body: `
      <p><strong>Most VAT-registered businesses use standard accounting, but three optional schemes can simplify returns or help cash flow if you qualify.</strong> The right one depends on how you invoice, how you are paid and how much VAT you pay on your own costs.</p>
      <h2>Standard VAT accounting</h2>
      <p>You charge VAT on your sales, reclaim VAT on your purchases and pay HMRC the difference, normally quarterly. You account for VAT based on invoice dates, even if the customer has not paid yet. It is the default, it works for almost every business and it is the most accurate reflection of the VAT you actually owe.</p>
      <h2>Flat Rate Scheme</h2>
      <p>Under the Flat Rate Scheme you pay HMRC a fixed percentage of your VAT-inclusive turnover. The percentage depends on your trade sector, and you generally cannot reclaim VAT on purchases except for certain large capital items. It can simplify record keeping, and it can save money if you have few VAT-bearing costs. It can cost more if you buy a lot of VAT-rated goods and services. There is a turnover limit for joining and a lower limit for staying in, so check the current figures.</p>
      <h2>Cash Accounting Scheme</h2>
      <p>With cash accounting you pay VAT when your customer pays you, and you reclaim VAT when you pay your supplier. That helps if your customers pay late, because you do not pay VAT to HMRC on money you have not yet received. It also means you cannot reclaim VAT on a purchase until you have paid for it. There is an eligibility limit, so check the current threshold.</p>
      <h2>Annual Accounting Scheme</h2>
      <p>You submit one VAT return a year and make interim payments during the year, instead of four quarterly returns. This can reduce admin and make your payments predictable. It can be harder if your trading is uneven, because your interim payments are based on earlier figures rather than what you are actually earning now.</p>
      <h2>How to compare</h2>
      <ul class="check-list">
        <li>Do your customers pay on time, or late? Cash accounting helps with late payers.</li>
        <li>Do you have significant VAT on costs? That usually points away from the Flat Rate Scheme.</li>
        <li>Would a fixed monthly payment help you budget? That favours annual accounting.</li>
        <li>How much time do you spend on VAT records? Simpler schemes cut the admin.</li>
      </ul>
      <h2>Making Tax Digital still applies</h2>
      <p>Whichever scheme you use, VAT-registered businesses must keep digital records and file returns through Making Tax Digital compatible software. If you are not yet registered, our guide on <a href="/blog/when-do-you-need-to-register-for-vat/">when you need to register for VAT</a> explains the threshold.</p>
      <h2>Changing schemes</h2>
      <p>You can apply to join or leave most schemes, but there are conditions and timing rules. It is worth running the numbers before you switch, rather than after, and reviewing the choice once a year as your business changes. For help comparing schemes or preparing returns in Hull, see our <a href="/services/vat-returns/">VAT returns service</a>.</p>
    `
  },
  {
    slug: "landlord-tax-and-records-guide",
    title: "Landlord tax in the UK: what to report and which records to keep",
    seoTitle: "Landlord Tax and Records Guide",
    date: "2026-11-04",
    modified: "2026-11-04",
    category: "Landlords",
    summary: "What landlords need to report on a Self Assessment return, which expenses are allowable, how mortgage interest relief works and the records to keep.",
    image: "/assets/jordan.jpg",
    fact: { title: "Keep property records separate", text: "Clear rental records make the return quicker and easier to defend if HMRC asks questions." },
    sidebar: { title: "Rental income to report?", text: "JT Accountancy can prepare your landlord Self Assessment return and keep your records organised.", button: "Ask about landlord tax" },
    sources: {
      text: "This is general information based on GOV.UK guidance. Landlord tax rules change, so check the current position or ask us about your own situation.",
      links: [
        { label: "GOV.UK: renting out a property", href: "https://www.gov.uk/renting-out-a-property" },
        { label: "GOV.UK: Self Assessment tax returns", href: "https://www.gov.uk/self-assessment-tax-returns" }
      ]
    },
    body: `
      <p><strong>If you receive rent from a property, you normally need to report that income to HMRC, usually through a Self Assessment return, and pay tax on the profit after allowable expenses.</strong> There are some allowances and reliefs, but also some restrictions that catch landlords out.</p>
      <h2>Who needs to report rental income</h2>
      <p>Whether you have one buy-to-let or a small portfolio, rental income counts as taxable income. Whether you need to file a Self Assessment return depends on how much you earn from property and from other sources. If you are not sure, check GOV.UK or ask your accountant, and register before the deadline if you need to.</p>
      <h2>Allowable expenses</h2>
      <p>You can generally deduct the day-to-day costs of running the property. Common examples include:</p>
      <ul class="feature-list">
        <li>Letting agent and management fees.</li>
        <li>Repairs and maintenance, but not improvements.</li>
        <li>Landlord insurance and ground rent.</li>
        <li>Utilities and council tax, if you pay them rather than the tenant.</li>
        <li>Accountancy fees and legal fees for letting the property.</li>
      </ul>
      <p>Costs that improve the property, such as an extension, are capital costs and are treated differently from repairs.</p>
      <h2>The property allowance</h2>
      <p>There is a property allowance that lets you deduct a fixed amount from your rental income instead of claiming your actual expenses. It can help landlords with small rental income and few costs. You usually cannot use both the allowance and actual expenses, so it is worth comparing the two.</p>
      <h2>Mortgage interest</h2>
      <p>For individual landlords, mortgage interest is not deducted as an expense. Instead, you receive a tax reduction based on a basic rate percentage of your finance costs. This can mean a higher tax bill than you expect, especially for higher-rate taxpayers, so it matters when you plan your borrowing and ownership structure.</p>
      <h2>Records to keep</h2>
      <ul class="check-list">
        <li>Tenancy agreements and rent statements.</li>
        <li>Invoices and receipts for repairs, insurance and other costs.</li>
        <li>Mortgage statements showing interest paid.</li>
        <li>Letting agent statements and fee invoices.</li>
        <li>Dates of purchase, major works and any sale, for capital gains purposes.</li>
      </ul>
      <p>Our guide to <a href="/blog/self-employed-records-checklist/">keeping records</a> explains the general principles, and they apply equally to rental income.</p>
      <h2>Making Tax Digital for landlords</h2>
      <p>Making Tax Digital for Income Tax applies in stages to landlords and sole traders with qualifying income above set levels, starting with higher incomes. Read our <a href="/blog/making-tax-digital-income-tax/">Making Tax Digital guide</a> to see when you may be affected.</p>
      <h2>Selling a property</h2>
      <p>Selling a UK residential property that is not your main home can create a Capital Gains Tax liability, and there are time limits for reporting and paying. Speak to an accountant before you sell so you can plan for the tax and keep the right records. For help with landlord returns in Hull and East Yorkshire, see our <a href="/services/personal-tax-returns/">personal tax returns service</a>.</p>
    `
  },
  {
    slug: "contractor-accountant-guide",
    title: "Contractor accountant guide: CIS, limited company or umbrella?",
    seoTitle: "Contractor Accountant Guide: CIS and Ltd",
    date: "2026-11-02",
    modified: "2026-11-02",
    category: "Contractors",
    summary: "How the Construction Industry Scheme works, how limited company and umbrella contractors differ and what to ask a contractor accountant.",
    image: "/assets/jt-branded-office.jpeg",
    fact: { title: "Your status decides your paperwork", text: "CIS subcontractor, limited company contractor and umbrella employee each have different tax rules and deadlines." },
    sidebar: { title: "Working as a contractor?", text: "JT Accountancy can handle CIS returns, contractor accounts and your tax so deadlines stay covered.", button: "Ask about contractor accounting" },
    sources: {
      text: "CIS rates, IR35 rules and deadlines change, so check the current guidance on GOV.UK or ask us about your own contracts.",
      links: [
        { label: "GOV.UK: what is the Construction Industry Scheme", href: "https://www.gov.uk/what-is-the-construction-industry-scheme" },
        { label: "GOV.UK: understanding off-payroll working (IR35)", href: "https://www.gov.uk/guidance/understanding-off-payroll-working-ir35" }
      ]
    },
    body: `
      <p><strong>Contractors can work as CIS subcontractors, through their own limited company or via an umbrella company, and each route has different tax, paperwork and risk.</strong> The right answer depends on the type of work you do and how your contracts are structured.</p>
      <h2>Construction work and the CIS</h2>
      <p>The Construction Industry Scheme applies to payments between contractors and subcontractors for construction work. If you work as a subcontractor, the contractor normally deducts money from your payments and passes it to HMRC as an advance towards your tax and National Insurance. The standard deduction for a registered subcontractor is lower than for one who has not registered, so registering matters.</p>
      <h2>CIS for subcontractors</h2>
      <ul class="feature-list">
        <li>Register with HMRC for CIS so you are deducted at the lower rate.</li>
        <li>Keep the monthly deduction statements the contractor gives you.</li>
        <li>Report your income and the deductions on your Self Assessment return, and claim back any overpaid tax.</li>
        <li>Consider whether you qualify for gross payment status, which means no deductions at source, subject to HMRC tests.</li>
      </ul>
      <h2>CIS for contractors who hire subcontractors</h2>
      <p>If you pay subcontractors, you must register as a contractor, verify each subcontractor with HMRC, make the correct deductions and file a monthly CIS return. The return is due shortly after each tax month ends, and late returns can bring penalties. Our <a href="/services/cis-returns/">CIS returns service</a> covers the monthly process.</p>
      <h2>Limited company contractors</h2>
      <p>Many contractors outside construction work through their own limited company. The company invoices the client, pays Corporation Tax on its profit and pays the director through salary and dividends. It can offer flexibility on how you draw income, but it comes with company accounts, filing deadlines and responsibility for the company's affairs. Our guide to <a href="/blog/sole-trader-or-limited-company/">sole trader or limited company</a> covers the trade-offs.</p>
      <h2>IR35 and status</h2>
      <p>The off-payroll working rules, often called IR35, look at whether you would be an employee if you were engaged directly. Depending on the client, either the client or your own company is responsible for deciding your status. If you are caught by the rules, tax and National Insurance are calculated much like employment. Take the status question seriously and get advice on your contracts.</p>
      <h2>Umbrella companies</h2>
      <p>An umbrella company employs you and pays you through PAYE. It handles the admin, but takes a fee, and you are taxed as an employee. It is often used when working through an agency, or where limited company work is not suitable.</p>
      <h2>What to ask a contractor accountant</h2>
      <ul class="check-list">
        <li>Do they handle both CIS and limited company contractor work?</li>
        <li>Will they track your deadlines, including CIS returns, accounts and Self Assessment?</li>
        <li>Can they review your contracts for status risk, or point you to someone who can?</li>
        <li>Will they explain how much to set aside for tax each month?</li>
      </ul>
      <p>If you work as a contractor in Hull or East Yorkshire, <a href="/contact/">get in touch</a> and we can talk through which route and which deadlines apply to you.</p>
    `
  },
  {
    slug: "limited-company-formation-checklist-hull",
    title: "Setting up a limited company in Hull: a 2026 checklist",
    seoTitle: "Limited Company Formation Checklist Hull",
    date: "2026-10-28",
    modified: "2026-10-28",
    category: "Company formation",
    summary: "A step-by-step checklist for forming a limited company in Hull, from choosing a name and registered office to HMRC registrations.",
    image: "/assets/jt3.jpg",
    fact: { title: "Plan before you register", text: "Name, share structure and registered office are easy to set up and awkward to change later." },
    sidebar: { title: "Forming a company?", text: "JT Accountancy can register your company, set up your accounting and keep you on top of your first deadlines.", button: "Ask about company formation" },
    sources: {
      text: "This checklist is based on GOV.UK and Companies House guidance. Requirements can change, so check the current rules before you register.",
      links: [
        { label: "GOV.UK: set up a limited company", href: "https://www.gov.uk/set-up-limited-company" },
        { label: "Companies House: company name availability checker", href: "https://find-and-update.company-information.service.gov.uk/company-name-availability" },
        { label: "GOV.UK: register for Corporation Tax", href: "https://www.gov.uk/limited-company-formation/register-for-corporation-tax" },
        { label: "GOV.UK: register as an employer", href: "https://www.gov.uk/register-employer" },
        { label: "GOV.UK: register for VAT", href: "https://www.gov.uk/register-for-vat" }
      ]
    },
    body: `
      <p><strong>Setting up a limited company in Hull is a formal step that gives you limited liability, a more professional image and different tax options, but it also brings extra responsibilities.</strong> This checklist walks you through the process in the order most people need it.</p>
      <h2>1. Assess your business structure</h2>
      <p>Before you register, decide whether a limited company suits your goals, turnover and appetite for risk. A limited company is a separate legal entity, which can protect your personal assets and open up tax planning options, but it also means more paperwork than being a sole trader. Our guide to <a href="/blog/sole-trader-or-limited-company/">sole trader or limited company</a> compares the two.</p>
      <h2>2. Choose and register your company name</h2>
      <p>Your company name must be unique and meet Companies House rules. Use the Companies House name availability checker before you commit to a name, a logo or a domain. Key rules include:</p>
      <ul class="feature-list">
        <li>It cannot be the same as, or too similar to, an existing registered name.</li>
        <li>It must end with "Limited" or "Ltd" if it is a private company.</li>
        <li>Sensitive words may need permission before you can use them.</li>
        <li>It cannot suggest a connection to government or imply a regulated activity without approval.</li>
        <li>It cannot be offensive or contain certain symbols.</li>
      </ul>
      <p><strong>Trading name or company name:</strong> you can trade under a different name from your registered one. For example, "Smith Consulting Ltd" could trade as "Future Focus". You must still show your registered company name on official documents.</p>
      <h2>3. Choose a registered office address</h2>
      <p>The registered office is the official address Companies House and HMRC use for correspondence. It must be a physical address in the part of the UK where the company is registered, and mail sent there must be received and dealt with. It does not have to be your trading address.</p>
      <p>If you would rather not publish your home address on the public register, you can use a professional registered office. JT Accountancy can provide a registered office address in Hull, which keeps your personal address private.</p>
      <h2>4. Appoint directors and shareholders</h2>
      <ul class="feature-list">
        <li><strong>Directors:</strong> you need at least one director who is 16 or over. Directors are legally responsible for running the company under the Companies Act 2006 and for filing accounts and returns on time. A director can also be the sole shareholder.</li>
        <li><strong>Shareholders:</strong> you need at least one. Shareholders hold the company's share capital.</li>
      </ul>
      <p>Think carefully about the share structure, because changing it later can be complicated. If you may bring in co-founders, outside investment or employee share schemes in future, talk to an accountant before you file. Companies House also has identity verification requirements for directors and people with significant control, so check what you need to do when you register.</p>
      <h2>5. Open a business bank account</h2>
      <p>Open an account in the company's name. Although the law does not strictly oblige every company to hold one, keeping company money separate from your own is essential. A company is a separate legal entity, and mixing funds makes record keeping, tax reporting and your own legal position harder. Check any minimum deposit or monthly fees before you choose a bank.</p>
      <h2>6. Register for your HMRC obligations</h2>
      <ul class="feature-list">
        <li><strong>Corporation Tax:</strong> register with HMRC within three months of starting to trade. This is separate from registering at Companies House. HMRC will issue a Unique Taxpayer Reference (UTR), which you will need for Corporation Tax correspondence and each CT600 return.</li>
        <li><strong>PAYE:</strong> set this up if you plan to pay yourself or employees a salary, so that Income Tax and National Insurance can be deducted and reported.</li>
        <li><strong>VAT:</strong> register if your taxable turnover goes over the threshold. You can also register voluntarily if it suits your business. See our guide on <a href="/blog/when-do-you-need-to-register-for-vat/">when you need to register for VAT</a>.</li>
        <li><strong>Making Tax Digital:</strong> VAT-registered businesses must keep digital records and submit VAT returns using compatible software.</li>
      </ul>
      <h2>7. Get formation and accounting support together</h2>
      <p>Some accountancy firms bundle company formation with their ongoing accounting packages, which can be a practical way to get set up with professional support from day one. JT Accountancy offers <a href="/services/company-formations/">company formation</a> as part of its accounting services, including help registering the company, setting up your accounting systems and ongoing support with your filing deadlines.</p>
      <h2>Your quick checklist</h2>
      <ul class="check-list">
        <li>Decide that a limited company is the right structure.</li>
        <li>Check and choose your company name.</li>
        <li>Choose a registered office address.</li>
        <li>Confirm directors, shareholders and the share structure.</li>
        <li>Complete the Companies House registration and any identity checks.</li>
        <li>Open a business bank account.</li>
        <li>Register for Corporation Tax, and PAYE and VAT if needed.</li>
        <li>Set up bookkeeping and diarise your first accounts and filing dates.</li>
      </ul>
      <p>Setting up a limited company in Hull is straightforward when you take it in order. If you would like help choosing the structure, registering the company or setting up your accounting, <a href="/contact/">get in touch</a> for a free initial chat.</p>
    `
  },
  {
    slug: "chartered-accountant-vs-accountant",
    title: "Chartered accountant vs accountant: does it matter?",
    seoTitle: "Do You Need a Chartered Accountant?",
    date: "2026-10-21",
    modified: "2026-10-21",
    category: "Choosing an accountant",
    summary: "What a chartered accountant is, why anyone can call themselves an accountant in the UK, and how to check the person you hire is properly qualified.",
    image: "/assets/jt-office-director.jpeg",
    fact: { title: "Check the credentials", text: "In the UK the title \"accountant\" is not protected, so it is worth asking which professional body someone belongs to." },
    sidebar: { title: "Choosing an accountant?", text: "Talk to JT Accountancy about what you need and how we work before you decide.", button: "Book a free chat" },
    sources: {
      text: "This guide is general information. Professional titles, audit rules and thresholds can change, so check the current position with the relevant body or GOV.UK.",
      links: [
        { label: "ICAEW: Institute of Chartered Accountants in England and Wales", href: "https://www.icaew.com/" },
        { label: "ACCA: Association of Chartered Certified Accountants", href: "https://www.accaglobal.com/" },
        { label: "ICAS: Institute of Chartered Accountants of Scotland", href: "https://www.icas.com/" },
        { label: "CIMA: Chartered Institute of Management Accountants", href: "https://www.aicpa-cima.com/" },
        { label: "GOV.UK: audit exemptions for private limited companies", href: "https://www.gov.uk/audit-exemptions-for-private-limited-companies" }
      ]
    },
    body: `
      <p><strong>In the UK, anyone can call themselves an accountant, but only members of certain professional bodies can use protected titles such as chartered accountant.</strong> Whether that matters depends on the work you need doing and how much you want to rely on a recognised qualification.</p>
      <h2>Can anyone call themselves an accountant in the UK?</h2>
      <p>Yes. "Accountant" is not a legally protected term, so there is no legal bar to using it. Someone with no formal training can advertise as an accountant, and that is why checking credentials is worth the few minutes it takes. Many unqualified people do good bookkeeping work, but you should know what you are buying and who is accountable if something goes wrong.</p>
      <h2>What is a chartered accountant?</h2>
      <p>A chartered accountant is a member of a professional body that holds a Royal Charter and uses a protected title. To qualify, members normally pass demanding exams, complete supervised practical experience, follow a code of ethics and keep their knowledge current through continuing professional development. Members are also subject to disciplinary processes if their standards slip.</p>
      <h2>The main professional bodies</h2>
      <ul class="feature-list">
        <li><strong>ICAEW</strong> (England and Wales), <strong>ICAS</strong> (Scotland) and Chartered Accountants Ireland: members use the title chartered accountant.</li>
        <li><strong>ACCA:</strong> members are chartered certified accountants and work across practice, industry and the public sector.</li>
        <li><strong>CIMA:</strong> members are chartered management accountants, focused mainly on business finance rather than tax compliance.</li>
        <li><strong>AAT:</strong> an accounting technician body that is not chartered, but whose members hold recognised bookkeeping and accounting qualifications.</li>
      </ul>
      <h2>Requirements that come with membership</h2>
      <p>Members of these bodies are expected to follow ethical standards, keep their skills up to date and, where they offer services to the public, hold professional indemnity insurance. Rules vary between bodies, so ask for the details of the one that applies to your accountant rather than assuming.</p>
      <h2>When do you strictly need a chartered accountant?</h2>
      <p>For most small businesses, the answer is not often. A few situations do call for specific credentials:</p>
      <ul class="check-list">
        <li><strong>Statutory audits:</strong> these must be carried out by a registered auditor. Most small companies are exempt from audit, but some businesses, lenders or investors still require one.</li>
        <li><strong>Complex restructuring:</strong> reorganisations, group structures and share-based deals often benefit from specialist qualified advice.</li>
        <li><strong>Lender or investor requirements:</strong> some banks and funders ask for accounts or sign-off from a member of a recognised body.</li>
        <li><strong>Regulated or specialist sectors:</strong> certain industries have their own reporting rules.</li>
      </ul>
      <h2>When is a qualified accountant or bookkeeper enough?</h2>
      <p>For routine work such as bookkeeping, VAT returns, payroll, year-end accounts and Self Assessment, what matters most is competence, accountability and clear communication. A suitably qualified accountant or an AAT-qualified bookkeeper can handle this well, provided they are accountable to a professional body and carry appropriate insurance.</p>
      <h2>Are chartered accountants worth the premium?</h2>
      <p>Fees depend on the size and complexity of the work as much as on the title. A chartered accountant may charge more for the same task, but not always, and a lower fee does not guarantee lower quality. Compare what each quote includes rather than the letters after a name. Our guide to <a href="/blog/how-much-does-an-accountant-cost-in-hull/">how much an accountant costs in Hull</a> explains what to ask.</p>
      <h2>How to check your accountant</h2>
      <ul class="check-list">
        <li>Ask which professional body they belong to and their membership details.</li>
        <li>Look them up in the body's public directory, where one exists.</li>
        <li>Ask whether they hold professional indemnity insurance.</li>
        <li>Check that they are registered for anti-money-laundering supervision, which the law requires of accountancy firms.</li>
        <li>Ask who will actually handle your work day to day.</li>
      </ul>
      <p>You can see who you would be dealing with and how we work on our <a href="/about/">About page</a>, and we are always happy to answer questions about qualifications before you commit.</p>
    `
  },
  {
    slug: "how-long-to-keep-business-records",
    title: "How long do you need to keep business and tax records? (UK guide)",
    seoTitle: "How Long to Keep Business and Tax Records",
    date: "2026-10-19",
    modified: "2026-10-19",
    category: "Record keeping",
    summary: "The retention periods HMRC and Companies House expect for Self Assessment, company, VAT and payroll records, and what happens if records are lost.",
    image: "/assets/jt-client-support.jpeg",
    hideHero: true,
    fact: { title: "Quick answer", text: "Sole traders keep records for at least 5 years after the 31 January filing deadline. Limited companies keep accounting records for at least 6 years from the end of the financial year they relate to." },
    sidebar: { title: "Records piling up?", text: "JT Accountancy can move your records to cloud bookkeeping with a clear retention routine and secure backups.", button: "Ask about record keeping" },
    sources: {
      text: "Retention periods are taken from current GOV.UK guidance for self-employed records, limited company records, PAYE and VAT. Circumstances such as late returns or an HMRC compliance check can extend them, so check the guidance or ask us before destroying anything.",
      links: [
        { label: "GOV.UK: how long to keep self-employed records", href: "https://www.gov.uk/self-employed-records/how-long-to-keep-your-records" },
        { label: "GOV.UK: company and accounting records", href: "https://www.gov.uk/running-a-limited-company/company-and-accounting-records" },
        { label: "GOV.UK: PAYE record keeping", href: "https://www.gov.uk/paye-for-employers/keeping-records" },
        { label: "HMRC: VAT record keeping (Notice 700/21)", href: "https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" }
      ]
    },
    body: `
      <p><strong>Whether you are a self-employed sole trader or run a limited company, keeping accurate financial records is a legal requirement under HMRC and Companies House rules.</strong> Destroying documents too early can leave you exposed during a compliance check or a formal tax enquiry, even when the original return was completely correct.</p>
      <p>The period you need to keep records for depends on your business structure, the tax involved and sometimes on how the return was filed.</p>
      <h2>1. The statutory retention deadlines</h2>
      <h3>Sole traders and self-employed people</h3>
      <ul class="feature-list">
        <li><strong>The rule:</strong> keep your business records for <strong>at least 5 years after the 31 January submission deadline</strong> for the relevant tax year.</li>
        <li><strong>Example:</strong> for the 2024 to 2025 tax year, which was filed by 31 January 2026, keep the supporting documents until at least <strong>31 January 2031</strong>.</li>
        <li><strong>Very late returns:</strong> if you send a return more than 4 years after the deadline, keep the records for 15 months after you send it.</li>
      </ul>
      <h3>Limited companies</h3>
      <ul class="feature-list">
        <li><strong>The rule:</strong> keep accounting records for <strong>at least 6 years from the end of the company financial year</strong> they relate to.</li>
        <li><strong>Longer in some cases:</strong> keep them longer where a transaction covers more than one accounting period, where the company bought something expected to last more than 6 years (such as equipment or machinery), where a Company Tax Return was filed late, or where HMRC has started a compliance check.</li>
      </ul>
      <h2>2. Retention periods by record type</h2>
      <div class="table-wrap">
        <table>
          <caption class="visually-hidden">Minimum record retention periods by record type</caption>
          <thead>
            <tr>
              <th scope="col">Record type</th>
              <th scope="col">Minimum retention period</th>
              <th scope="col">Set by</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Record type"><strong>Self Assessment records</strong></td>
              <td data-label="Retention">5 years after the 31 January filing deadline</td>
              <td data-label="Set by">HMRC</td>
            </tr>
            <tr>
              <td data-label="Record type"><strong>Company accounts and Corporation Tax</strong></td>
              <td data-label="Retention">6 years from the end of the financial year</td>
              <td data-label="Set by">HMRC and Companies House</td>
            </tr>
            <tr>
              <td data-label="Record type"><strong>VAT invoices and records</strong></td>
              <td data-label="Retention">6 years</td>
              <td data-label="Set by">HMRC VAT regulations</td>
            </tr>
            <tr>
              <td data-label="Record type"><strong>Employer PAYE and payroll</strong></td>
              <td data-label="Retention">3 years from the end of the tax year</td>
              <td data-label="Set by">HMRC PAYE guidance</td>
            </tr>
            <tr>
              <td data-label="Record type"><strong>Capital gains and asset receipts</strong></td>
              <td data-label="Retention">Follows the Self Assessment or company rule</td>
              <td data-label="Set by">HMRC</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>3. Which documents to keep</h2>
      <p>HMRC needs clear proof of all money coming into and going out of the business. In practice that means keeping:</p>
      <ul class="feature-list">
        <li><strong>Income records:</strong> till rolls, sales invoices, paying-in slips, credit notes and contracts.</li>
        <li><strong>Expense records:</strong> supplier invoices, receipts, petty cash vouchers and mileage logs.</li>
        <li><strong>Banking documents:</strong> bank statements, card slips and loan or finance agreements.</li>
        <li><strong>Payroll records:</strong> payslips, P60s, P45s, statutory pay records and pension contributions.</li>
        <li><strong>VAT records:</strong> the VAT account, sales and purchase registers and import or export paperwork.</li>
      </ul>
      <h2>4. Digital records and Making Tax Digital</h2>
      <p>Under <a href="/blog/making-tax-digital-income-tax/">Making Tax Digital</a>, qualifying businesses must keep digital records in compatible software. Paper in a shoebox will not meet the requirement.</p>
      <ul class="feature-list">
        <li><strong>Digital copies are accepted:</strong> HMRC generally accepts clear, complete digital scans or photographs of receipts, invoices and statements.</li>
        <li><strong>Originals can usually go:</strong> once an accurate digital copy is safely backed up, most paper originals can be destroyed, provided the digital copy stays readable and accessible for the full retention period.</li>
        <li><strong>Keep the originals where the law requires it:</strong> some documents, such as certain certificates and legal deeds or contracts, are safer kept in their original form.</li>
      </ul>
      <h2>5. What if records are lost, stolen or destroyed?</h2>
      <p>If records are lost to fire, flood, theft or a computer failure, tell HMRC as soon as possible rather than waiting for them to ask:</p>
      <ul class="check-list">
        <li><strong>Reconstruct what you can:</strong> ask suppliers, customers and your bank for duplicate invoices, statements and transaction histories.</li>
        <li><strong>Use estimated or provisional figures:</strong> if the records cannot be recovered, provide your best estimates.</li>
        <li><strong>Say so on the return:</strong> tell HMRC when you file, and explain why the exact records were unavailable. Provisional figures need to be replaced with actual figures once they are available.</li>
      </ul>
      <h2>6. What inadequate records can cost</h2>
      <p>Failing to keep adequate records, or destroying them before the deadline, is a compliance breach. HMRC can charge a penalty of up to <strong>£3,000</strong>, and directors can face disqualification where company records are not kept. HMRC may also disallow expenses you cannot support, which increases the tax bill and can attract interest.</p>
      <h2>Modernise and protect your records</h2>
      <p>Paper files create clutter and a real risk of loss. Moving to cloud bookkeeping gives you a searchable record and automatic backups, so nothing important lives in a single box or on one laptop.</p>
      <ul class="feature-list">
        <li><a href="/services/bookkeeping/">Bookkeeping and cloud record set-up</a> from JT Accountancy.</li>
        <li><a href="/blog/self-employed-records-checklist/">The self-employed records checklist</a> for what to keep month to month.</li>
        <li><a href="/contact/">Talk to Jordan</a> if you are unsure how long a particular document needs to be kept.</li>
      </ul>
    `
  },
  {
    slug: "self-employment-tax-with-a-full-time-job",
    title: "How to manage self-employment tax when you have a full-time job (UK guide)",
    seoTitle: "Self-Employment Tax With a Full-Time Job",
    date: "2026-10-19",
    modified: "2026-12-21",
    category: "Self Assessment",
    summary: "How PAYE and Self Assessment interact when you run a side business, from tax bands and National Insurance to student loans and HMRC deadlines.",
    image: "/assets/jt-branded-office.jpeg",
    hideHero: true,
    fact: { title: "Quick answer", text: "You can be employed and self-employed at the same time. Once gross self-employment income passes £1,000, you must register and file a Self Assessment return." },
    sidebar: { title: "Running a side business?", text: "JT Accountancy can register you as a sole trader, check how PAYE and Self Assessment interact and file your return.", button: "Ask about side-hustle tax" },
    sources: {
      text: "Figures and deadlines are based on GOV.UK guidance for the 2026 to 2027 tax year. Rates, thresholds and allowances change, so check the current guidance or ask us about your own position.",
      links: [
        { label: "GOV.UK: register for Self Assessment", href: "https://www.gov.uk/register-for-self-assessment" },
        { label: "GOV.UK: self-employed National Insurance rates", href: "https://www.gov.uk/self-employed-national-insurance-rates" },
        { label: "GOV.UK: trading allowance", href: "https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income" },
        { label: "GOV.UK: payments on account", href: "https://www.gov.uk/understand-self-assessment-bill/payments-on-account" }
      ]
    },
    body: `
      <p><strong>Running a side business, freelancing or consulting alongside a full-time PAYE job is a popular route to boost income and build a venture.</strong> Combining employment with self-employment creates two income streams, and they are taxed in different ways. The PAYE job is handled through your payslip, while the self-employed side is reported and taxed through Self Assessment.</p>
      <p>These figures are for the 2026 to 2027 tax year. Rates and thresholds change, so check the current position before relying on any number here.</p>
      <h2>1. Can you legally be employed and self-employed at the same time?</h2>
      <p><strong>Yes.</strong> In the UK, it is entirely legal to operate as a sole trader or run a side hustle while maintaining a full-time or part-time job under Pay As You Earn (PAYE).</p>
      <ul class="feature-list">
        <li><strong>Check your contract:</strong> look for non-compete clauses, conflicts of interest or secondary employment restrictions before taking on clients.</li>
        <li><strong>The trading allowance (£1,000):</strong> if your total gross self-employment income (sales before deducting expenses) is <strong>£1,000 or less</strong> in a tax year, it falls under the trading allowance. You do not owe tax and do not need to notify HMRC. Once total self-employed revenue exceeds £1,000, you must register for Self Assessment.</li>
      </ul>
      <h2>2. How PAYE tax codes and Self Assessment interact</h2>
      <p>Your full-time employer deducts Income Tax and Class 1 National Insurance directly from your payslip. Your self-employed income is calculated and taxed separately through an annual <a href="/services/personal-tax-returns/">Self Assessment tax return</a>.</p>
      <ul class="feature-list">
        <li><strong>Tax-free Personal Allowance (£12,570):</strong> your standard tax-free allowance is usually applied to your main PAYE salary.</li>
        <li><strong>Combined income calculation:</strong> HMRC views your personal earnings as a single total. Your self-employed profit is stacked <em>on top</em> of your gross employment salary to determine your tax rate.</li>
        <li><strong>Tax code adjustments:</strong> if your self-employment tax bill is under £3,000, HMRC can collect it by adjusting your PAYE tax code for the following year, spreading the payments across your monthly payslips instead of requiring a single lump sum.</li>
      </ul>
      <h2>3. Calculating your combined tax bracket</h2>
      <p>Because your Personal Allowance is usually used up by your main job, <strong>your self-employment profits are taxed starting from the highest tax band reached by your salary</strong>.</p>
      <div class="table-wrap">
        <table>
          <caption class="visually-hidden">Income Tax bands for combined PAYE and self-employed income</caption>
          <thead>
            <tr>
              <th scope="col">Total income band (PAYE + net profit)</th>
              <th scope="col">UK Income Tax rate</th>
              <th scope="col">How self-employed profit is taxed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Total income band"><strong>Up to £12,570</strong></td>
              <td data-label="Income Tax rate">Personal Allowance (0%)</td>
              <td data-label="How profit is taxed">Covered by the main salary if you work full time.</td>
            </tr>
            <tr>
              <td data-label="Total income band"><strong>£12,571 to £50,270</strong></td>
              <td data-label="Income Tax rate">Basic rate (20%)</td>
              <td data-label="How profit is taxed">Taxed at <strong>20%</strong> if total income stays within the band.</td>
            </tr>
            <tr>
              <td data-label="Total income band"><strong>£50,271 to £125,140</strong></td>
              <td data-label="Income Tax rate">Higher rate (40%)</td>
              <td data-label="How profit is taxed">Taxed at <strong>40%</strong> on any profit pushing past £50,270.</td>
            </tr>
            <tr>
              <td data-label="Total income band"><strong>Over £125,140</strong></td>
              <td data-label="Income Tax rate">Additional rate (45%)</td>
              <td data-label="How profit is taxed">Taxed at <strong>45%</strong>.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="info-card">
        <h3>Example</h3>
        <p>If your PAYE job pays £45,000 a year and your side business generates £10,000 in net profit, your combined income is £55,000. The first £5,270 of profit is taxed at <strong>20%</strong> (up to £50,270), and the remaining £4,730 crosses into the <strong>40%</strong> higher rate band.</p>
      </div>
      <h2>4. National Insurance: PAYE versus self-employed</h2>
      <p>When you are both employed and self-employed, National Insurance is paid through two distinct channels:</p>
      <ul class="feature-list">
        <li><strong>Class 1 NICs (PAYE):</strong> deducted automatically from your salary.</li>
        <li><strong>Class 4 NICs (self-employed):</strong> calculated through Self Assessment based purely on your net trading profit: <strong>0%</strong> up to £12,570, <strong>6%</strong> between £12,570 and £50,270, then <strong>2%</strong> above £50,270.</li>
        <li><strong>Class 2 NICs:</strong> no longer mandatory. If profits are below the Small Profits Threshold (£7,105 for 2026 to 2027), you can pay voluntary Class 2 contributions at £3.65 a week to protect state pension rights. Employees earning over the threshold in their main job already receive National Insurance credits through Class 1.</li>
      </ul>
      <h2>5. Allowable business expenses to deduct</h2>
      <p>To reduce your taxable net profit, you can deduct costs incurred <strong>wholly and exclusively</strong> for your business:</p>
      <ul class="feature-list">
        <li><strong>Working from home:</strong> claim actual apportioned utility costs, or use HMRC's simplified flat-rate expense (£10 to £26 a month based on hours worked).</li>
        <li><strong>Travel and vehicles:</strong> claim standard mileage rates (55p per mile for the first 10,000 miles from 6 April 2026, then 25p) for client visits or business trips, excluding commuting to your main PAYE job.</li>
        <li><strong>Equipment and tools:</strong> laptops, phones, software subscriptions, tools and office consumables.</li>
        <li><strong>Professional costs:</strong> marketing, website hosting, accountancy fees and professional indemnity insurance.</li>
      </ul>
      <p><strong>Note:</strong> you must choose between deducting actual expenses or simplified flat rates, or taking the £1,000 trading allowance. You cannot use both.</p>
      <h2>6. Student Loan repayments across dual incomes</h2>
      <p>If you have an active Student Loan (Plan 1, Plan 2, Plan 5 or Postgraduate), repayments are calculated against your <strong>combined earned income</strong> above the plan's threshold:</p>
      <ul class="feature-list">
        <li>Your employer deducts student loan payments from your PAYE wage based on salary alone.</li>
        <li>When you complete Self Assessment, HMRC recalculates the repayment based on total earnings (salary plus side-business profit).</li>
        <li>Any additional student loan balance owed on your self-employed profits is added to your final 31 January Self Assessment bill.</li>
      </ul>
      <h2>7. HMRC registration deadlines and Self Assessment setup</h2>
      <p>If your self-employed gross income exceeds £1,000 in a tax year, follow these steps to stay compliant:</p>
      <ul class="feature-list">
        <li><strong>Registration deadline:</strong> register as a sole trader with HMRC by <strong>5 October</strong> following the end of the tax year in which you started trading.</li>
        <li><strong>Obtain your UTR:</strong> HMRC issues a 10-digit Unique Taxpayer Reference, which you need to access your Government Gateway account.</li>
        <li><strong>Filing and payment deadlines:</strong> 31 October for paper returns, and 31 January for online returns and payment of the tax bill.</li>
        <li><strong>Payments on account:</strong> if your tax bill exceeds £1,000, HMRC requires advance payments towards the next year's bill (50% by 31 January and 50% by 31 July).</li>
      </ul>
      <h2>Need help structuring your side-hustle finances?</h2>
      <p>Managing multiple income streams, software subscriptions and tax thresholds does not have to be overwhelming. Getting the structure right early avoids surprises in January.</p>
      <ul class="feature-list">
        <li><a href="/services/personal-tax-returns/">Self Assessment and personal tax returns</a> for the annual filing and payment process.</li>
        <li><a href="/services/tax-planning/">Tax planning</a> if you are weighing up a sole trader setup against a limited company.</li>
        <li><a href="/contact/">Book a 15-minute side-hustle tax review</a> with JT Accountancy to talk through your own figures.</li>
      </ul>
    `
  },
  {
    slug: "self-assessment-deadlines-and-penalties",
    title: "Self Assessment deadlines and penalties: what to diarise",
    seoTitle: "Self Assessment Deadlines and Penalties",
    date: "2026-10-09",
    modified: "2026-10-09",
    category: "Self Assessment",
    summary: "The key Self Assessment dates for the 2025 to 2026 tax year, how payments on account work and what late filing or payment can cost.",
    image: "/assets/jt-company-tax.jpeg",
    fact: { title: "Diarise early", text: "Most Self Assessment problems start with a missed date, not a complicated tax position." },
    sidebar: { title: "Behind with your return?", text: "JT Accountancy can prepare and file your Self Assessment return and keep your deadlines in view.", button: "Get help with your return" },
    sources: {
      text: "Dates and penalty rules are taken from GOV.UK guidance for the 2025 to 2026 tax year. Penalties depend on your circumstances, so check the current guidance or ask us about your own position.",
      links: [
        { label: "GOV.UK: Self Assessment deadlines", href: "https://www.gov.uk/self-assessment-tax-returns/deadlines" },
        { label: "GOV.UK: Self Assessment penalties", href: "https://www.gov.uk/self-assessment-tax-returns/penalties" },
        { label: "GOV.UK: payments on account", href: "https://www.gov.uk/understand-self-assessment-bill/payments-on-account" }
      ]
    },
    body: `
      <p><strong>For the 2025 to 2026 tax year, an online Self Assessment return and any tax due are both normally due by 31 January 2027.</strong> Several other dates matter earlier, and missing them can cost money even when no tax is owed.</p>
      <h2>The dates to put in the diary</h2>
      <ul class="feature-list">
        <li><strong>5 October 2026:</strong> the usual deadline to register for Self Assessment if you needed to file for 2025 to 2026 and have not before.</li>
        <li><strong>31 October 2026:</strong> deadline for a paper return.</li>
        <li><strong>31 January 2027:</strong> deadline for filing the online return and paying any balance for 2025 to 2026, plus the first payment on account for 2026 to 2027 if one applies.</li>
        <li><strong>31 July 2027:</strong> second payment on account for 2026 to 2027, if one applies.</li>
      </ul>
      <h2>Payments on account</h2>
      <p>If your Self Assessment bill is above a certain level, HMRC normally asks you to pay in advance towards next year's bill. These are two instalments, each usually half of the previous year's bill, due on 31 January and 31 July. The first January payment can come on top of the balance for the year just ended, which surprises many people. Setting money aside each month makes it far easier to manage.</p>
      <h2>What late filing can cost</h2>
      <p>A late return normally attracts an automatic fixed penalty, even if you owe no tax. The penalties can then grow the longer the return is outstanding, with further charges after three, six and twelve months. The exact amounts are set out on GOV.UK.</p>
      <h2>What late payment can cost</h2>
      <p>Tax paid late also attracts interest, and further penalties can apply the longer a balance stays unpaid. If you cannot pay in full, speak to HMRC or your accountant early, because a payment plan is easier to arrange before a deadline has passed.</p>
      <h2>A simple way to stay ahead</h2>
      <ul class="check-list">
        <li>Keep income and expense records up to date through the year.</li>
        <li>Ask for figures well before the January deadline, not in the final week.</li>
        <li>Put the four key dates in your calendar with a reminder a month earlier.</li>
        <li>Set aside a share of income each month for your tax bill.</li>
      </ul>
      <p>If you are already late, filing sooner is nearly always better than waiting, because penalties build over time.</p>
    `
  },
  {
    slug: "when-do-you-need-to-register-for-vat",
    title: "When do you need to register for VAT?",
    seoTitle: "When Do You Need to Register for VAT?",
    date: "2026-10-07",
    modified: "2026-10-07",
    category: "VAT",
    summary: "How the VAT registration threshold works, how to keep an eye on your turnover and when voluntary registration can make sense.",
    image: "/assets/jt.jpg",
    fact: { title: "Watch turnover monthly", text: "The VAT threshold is based on rolling taxable turnover, not on your tax year or your profit." },
    sidebar: { title: "Close to the VAT threshold?", text: "JT Accountancy can monitor your turnover, register you for VAT and prepare your returns.", button: "Talk about VAT" },
    sources: {
      text: "This guide reflects GOV.UK guidance on VAT registration. Thresholds can change, so check the current figures before relying on them.",
      links: [
        { label: "GOV.UK: when to register for VAT", href: "https://www.gov.uk/vat-registration/when-to-register" },
        { label: "GOV.UK: register for VAT", href: "https://www.gov.uk/register-for-vat" }
      ]
    },
    body: `
      <p><strong>You must normally register for VAT if your taxable turnover goes over the VAT registration threshold in any rolling 12-month period.</strong> At the time of writing that threshold is £90,000, but you should always check GOV.UK for the current figure.</p>
      <h2>Turnover, not profit</h2>
      <p>The test uses taxable turnover, which means sales of goods and services that are subject to VAT, including zero-rated sales. It does not use profit, and it is not tied to your accounting year or tax year. That is why it needs checking regularly rather than once a year.</p>
      <h2>The two tests</h2>
      <ul class="feature-list">
        <li><strong>Looking back:</strong> if your taxable turnover for the last 12 months has gone over the threshold, you generally need to register within 30 days of the end of that month.</li>
        <li><strong>Looking forward:</strong> if you expect your turnover to go over the threshold in a single 30-day period, you need to register by the end of that 30 days.</li>
      </ul>
      <h2>Why late registration is costly</h2>
      <p>If you register late, you may have to pay VAT on sales from the date you should have registered, even if you did not charge it to customers. That can come straight out of your margin, so it is worth monitoring turnover as you approach the threshold.</p>
      <h2>Registering before you have to</h2>
      <p>You can choose to register voluntarily. This can make sense if your customers are VAT-registered businesses that can reclaim the VAT you charge, or if you have significant VAT on your costs that you could recover. It is less attractive if you sell mainly to the public, because charging VAT may make you more expensive.</p>
      <h2>After you register</h2>
      <p>VAT-registered businesses must keep digital records and file returns through Making Tax Digital compatible software. Good bookkeeping from the start makes returns quicker and reduces the risk of errors.</p>
    `
  },
  {
    slug: "sole-trader-or-limited-company",
    title: "Sole trader or limited company: which should you choose?",
    seoTitle: "Sole Trader or Limited Company?",
    date: "2026-10-05",
    modified: "2026-10-05",
    category: "Business structure",
    summary: "A plain-English comparison of sole trader and limited company structures, covering tax, paperwork, liability and when to review the choice.",
    image: "/assets/jt-accounts-work.jpeg",
    fact: { title: "No single right answer", text: "The best structure depends on profit, risk, how you want to take money out and how much admin you will accept." },
    sidebar: { title: "Not sure which suits you?", text: "JT Accountancy can compare the numbers for your situation and set up the structure you choose.", button: "Ask about structure" },
    sources: {
      text: "This guide is general information based on GOV.UK guidance on business structures. Tax rates and allowances change, so the right answer depends on your own figures.",
      links: [
        { label: "GOV.UK: set up as a sole trader", href: "https://www.gov.uk/set-up-sole-trader" },
        { label: "GOV.UK: running a limited company", href: "https://www.gov.uk/running-a-limited-company" },
        { label: "GOV.UK: Corporation Tax rates", href: "https://www.gov.uk/corporation-tax-rates" }
      ]
    },
    body: `
      <p><strong>A sole trader is the simplest way to start trading, while a limited company is a separate legal entity with more paperwork and different tax treatment.</strong> Neither is better in every case, and the right choice can change as the business grows.</p>
      <h2>Being a sole trader</h2>
      <ul class="feature-list">
        <li>You and the business are the same legal person, so you are personally responsible for its debts.</li>
        <li>You report profit on a Self Assessment return and pay Income Tax and National Insurance on it.</li>
        <li>Set-up is quick and the accounts are usually simpler.</li>
        <li>You can take money out whenever you like, because profit is taxed whether you withdraw it or not.</li>
      </ul>
      <h2>Being a limited company</h2>
      <ul class="feature-list">
        <li>The company is a separate legal entity, which can offer some protection from business debts, although lenders may ask for personal guarantees.</li>
        <li>The company pays Corporation Tax on its profits, and you are taxed separately on salary and dividends you take out.</li>
        <li>It must file accounts and a confirmation statement at Companies House, and keep statutory records.</li>
        <li>Payroll and director responsibilities add administration.</li>
      </ul>
      <h2>Where the tax can differ</h2>
      <p>At lower profit levels a sole trader is often simpler and can be just as tax-efficient. As profit rises, a company can offer more control over when and how you extract money, through a mix of salary and dividends. The balance shifts with tax rates and allowances, so it is worth running the figures rather than relying on a rule of thumb.</p>
      <h2>Other things to weigh up</h2>
      <ul class="check-list">
        <li>How much risk the business carries and whether you will sign contracts or lease premises.</li>
        <li>Whether customers, contractors or lenders prefer to deal with a company.</li>
        <li>Whether you want to keep profit in the business or draw most of it out.</li>
        <li>Your appetite for extra paperwork and filing deadlines.</li>
      </ul>
      <h2>Reviewing the decision</h2>
      <p>Many people start as a sole trader and move to a limited company when profit or risk grows. It is sensible to review the position once a year, because the best structure at start-up is not always the best one three years later.</p>
    `
  },
  {
    slug: "how-much-does-an-accountant-cost-in-hull",
    title: "How much does an accountant cost in Hull?",
    seoTitle: "How Much Does an Accountant Cost in Hull?",
    date: "2026-10-02",
    modified: "2026-10-02",
    category: "Choosing an accountant",
    summary: "What affects accountancy fees for small businesses and sole traders in Hull, and what to ask for before you agree a price.",
    image: "/assets/jt-team-laptop.jpeg",
    fact: { title: "Ask for scope in writing", text: "A quote only means something if it says exactly what is included and what is not." },
    sidebar: { title: "Want a clear quote?", text: "Call JT Accountancy for a free initial chat and a clear fee for the work you need.", button: "Ask for a quote" },
    sources: {
      text: "Accountancy fees are not set by any official body, so this guide explains how fees are usually worked out rather than quoting a single price.",
      links: [
        { label: "GOV.UK: set up as a sole trader", href: "https://www.gov.uk/set-up-sole-trader" },
        { label: "GOV.UK: running a limited company", href: "https://www.gov.uk/running-a-limited-company" }
      ]
    },
    body: `
      <p><strong>There is no single price for an accountant in Hull, because fees depend on the type of business, the volume of work and how tidy your records are.</strong> A sole trader with a simple return will pay very differently from a limited company with employees and VAT.</p>
      <h2>What affects the fee</h2>
      <ul class="feature-list">
        <li><strong>Business type:</strong> sole trader, partnership or limited company work is different.</li>
        <li><strong>Turnover and transactions:</strong> more invoices, receipts and bank lines mean more time.</li>
        <li><strong>Extra services:</strong> bookkeeping, payroll, VAT returns and management accounts are priced separately or bundled.</li>
        <li><strong>Quality of records:</strong> neat, up-to-date records are cheaper to work with than a box of receipts.</li>
        <li><strong>Frequency of contact:</strong> monthly support costs more than a single year-end job.</li>
      </ul>
      <h2>Fixed fee or hourly</h2>
      <p>Many small businesses prefer a fixed monthly or annual fee because it avoids surprises and makes budgeting easier. Hourly billing can suit one-off advice, but it makes the final cost harder to predict.</p>
      <h2>Questions to ask before you agree</h2>
      <ul class="check-list">
        <li>What exactly is included, such as accounts, tax return, Companies House filing and VAT?</li>
        <li>What would count as extra work, and how is it charged?</li>
        <li>Who will deal with me day to day, and how quickly are queries answered?</li>
        <li>Will deadlines be tracked for me?</li>
        <li>Is help with HMRC letters or enquiries included?</li>
      </ul>
      <h2>The cheapest quote is not always the best value</h2>
      <p>A very low fee can mean limited contact or work that is rushed, and a missed deadline can cost far more in penalties than the saving. Look for a clear scope, a named person to speak to and honest answers about what is and is not included.</p>
      <h2>Getting a quote in Hull</h2>
      <p>JT Accountancy offers a free initial chat. Tell us what you do, roughly how many transactions you have and what you need help with, and we will explain what is involved and give you a clear price before you commit.</p>
    `
  },
  {
    slug: "self-employed-records-checklist",
    title: "What records should a self-employed person keep?",
    seoTitle: "Self-Employed Records Checklist",
    date: "2026-09-13",
    modified: "2026-09-13",
    category: "Record keeping",
    summary: "A practical checklist of the income, expense and supporting records self-employed people should keep for Self Assessment.",
    image: "/assets/jt-client-support.jpeg",
    fact: { title: "Keep the evidence", text: "Good records support the figures on your tax return and make questions from HMRC easier to answer." },
    sidebar: { title: "Records piling up?", text: "JT Accountancy can organise your bookkeeping and prepare your Self Assessment return.", button: "Ask about your records" },
    sources: {
      text: "This checklist is based on current GOV.UK guidance for self-employed business records. Retention periods and requirements can vary with your circumstances.",
      links: [
        { label: "GOV.UK: what records to keep", href: "https://www.gov.uk/self-employed-records/what-records-to-keep" },
        { label: "GOV.UK: how long to keep records", href: "https://www.gov.uk/self-employed-records/how-long-to-keep-your-records" }
      ]
    },
    body: `
      <p><strong>Self-employed people need accurate records of business income and expenses so their profit or loss can be calculated for Self Assessment.</strong> You do not normally send the underlying records with the return, but HMRC can ask to see them.</p>
      <h2>Your basic records checklist</h2>
      <ul class="feature-list">
        <li>Sales invoices, till records and other evidence of business income.</li>
        <li>Purchase invoices and receipts for business expenses.</li>
        <li>Business bank statements and records that identify each transaction.</li>
        <li>VAT records if the business is VAT registered.</li>
        <li>PAYE and payroll records if you employ people.</li>
        <li>Details of relevant personal income needed for the tax return.</li>
      </ul>
      <h2>Keep proof, not just totals</h2>
      <p>A spreadsheet or bookkeeping report explains the total, but the supporting invoice, receipt or bank record helps demonstrate where the figure came from. Keep business and personal transactions clearly identifiable and reconcile the records regularly.</p>
      <h2>How long should records be kept?</h2>
      <p>For self-employed business records, GOV.UK says records generally need to be kept for at least five years after the 31 January submission deadline for the relevant tax year. Different rules can apply to late returns or missing records, so check the current official guidance for your position.</p>
      <h2>A simple monthly routine</h2>
      <ul class="check-list">
        <li>Upload receipts and invoices while they are still easy to identify.</li>
        <li>Reconcile the bank account and investigate unexplained transactions.</li>
        <li>Separate personal spending and note any mixed-use business proportion.</li>
        <li>Check that sales records match money received.</li>
      </ul>
      <p>Organised records make the year-end accounts and tax return quicker, reduce avoidable queries and give you a clearer picture of how the business is performing.</p>
    `
  },
  {
    slug: "employing-your-children-tax-relief",
    title: "Can you employ your children and claim tax relief?",
    date: "2026-05-13",
    modified: "2026-09-13",
    seoTitle: "Employing Your Children: Tax Relief",
    category: "Tax planning",
    summary: "Yes, but the work must be genuine, the pay must be reasonable and child employment rules still apply.",
    image: "/assets/jt.jpg",
    fact: { title: "Quick answer", text: "Yes, but only where the work is genuine, the pay is reasonable and child employment rules are followed." },
    sidebar: { title: "Need tax advice?", text: "Speak to JT Accountancy before setting up wages for a family member.", button: "Ask about tax advice" },
    sources: {
      text: "For the current child employment rules, check GOV.UK and Hull City Council. For family salary tax treatment, keep records and make sure pay is realistic for the work done.",
      links: [
        { label: "GOV.UK child employment guidance", href: "https://www.gov.uk/child-employment" },
        { label: "Hull child employment guidance", href: "https://www.hull.gov.uk/safeguarding/child-employment" }
      ]
    },
    body: `<p>Can you employ your children in your business and get tax relief on the wages? In principle, yes. The key point is that the arrangement must be real...</p>`
  },
  {
    slug: "holding-companies-for-tax-efficiency",
    title: "Holding companies for tax efficiency",
    date: "2026-04-29",
    modified: "2026-09-25",
    seoTitle: "Holding Companies and UK Tax Efficiency",
    category: "Tax planning",
    summary: "How UK holding-company structures may support reinvestment, risk separation and future exit planning when the relevant tax conditions are met.",
    image: "/assets/jt-jordan-desk.jpeg",
    fact: { title: "Plan before acting", text: "The tax result depends on the companies, shareholdings, transactions and relevant anti-avoidance rules." },
    sidebar: { title: "Scaling up?", text: "If you're building multiple income streams, a holding company could be a strategy worth understanding.", button: "Discuss structures" },
    sources: {
      text: "For more information on corporate structures and share exchanges, see the official HMRC and GOV.UK guidance.",
      links: [
        { label: "GOV.UK Corporation Tax guidance", href: "https://www.gov.uk/corporation-tax" },
        { label: "HMRC Capital Gains Manual: share exchanges", href: "https://www.gov.uk/hmrc-internal-manuals/capital-gains-manual/cg52521" },
        { label: "HMRC Substantial Shareholdings Exemption guidance", href: "https://www.gov.uk/hmrc-internal-manuals/capital-gains-manual/cg53005" }
      ]
    },
    body: `
      <p><strong>A UK holding-company structure can sometimes help a business group reinvest profits, separate activities and plan for a future sale.</strong> The outcome depends on the structure and the detailed tax rules, so advice should be taken before money, shares or assets are moved.</p>
      <p>Dividends paid between UK companies are often exempt from Corporation Tax, but exceptions and anti-avoidance rules can apply. Where the exemption is available, funds may remain within the corporate group rather than being paid immediately to an individual shareholder. The group could then consider how those funds are used, for example to:</p>
      <ul class="feature-list">
        <li><strong>Reinvest in another venture</strong> through an appropriate group company.</li>
        <li><strong>Provide group funding</strong> to a trading subsidiary on properly documented terms.</li>
        <li><strong>Hold investments or assets separately</strong> where commercial, legal and tax advice supports doing so.</li>
      </ul>
      <h2>Asset Protection & Ring-Fencing</h2>
      <p>Separating assets from day-to-day trading risk can be one reason to consider a group structure. It is not an automatic guarantee of protection: existing liabilities, insolvency law, financing arrangements, transactions between connected companies and the way the group is operated all matter. Legal advice may be needed alongside tax advice.</p>
      <h2>Planning for a Future Exit</h2>
      <p>The <strong>Substantial Shareholdings Exemption (SSE)</strong> may mean that a qualifying gain made by a company when it disposes of shares is not chargeable. The exemption has detailed shareholding, timing and company-status conditions, so it should not be assumed to apply to every subsidiary sale.</p>
      <p>It’s not about avoiding tax - it’s about <strong>planning smarter, staying compliant, and structuring your business for long-term growth.</strong></p>
      <p>Even if your trading company is already operating, it may be possible to introduce a holding company through a share-for-share exchange. Professional advice and, where appropriate, advance HMRC clearance should be obtained before implementing the transaction.</p>
    `
  },
  {
    slug: "making-tax-digital-income-tax",
    title: "Making Tax Digital for sole traders and landlords",
    date: "2026-04-23",
    modified: "2026-09-25",
    seoTitle: "Making Tax Digital for Sole Traders",
    category: "Tax compliance",
    summary: "Making Tax Digital for Income Tax now applies in stages to qualifying sole traders and landlords, beginning with income over £50,000.",
    image: "/assets/jt-accounts-work.jpeg",
    fact: { title: "MTD is being phased in", text: "The income thresholds are over £50,000 from April 2026, £30,000 from April 2027 and £20,000 from April 2028." },
    sidebar: { title: "Unsure about MTD?", text: "Don't wait until the deadline. Speak to us about MTD-compliant software and how to prepare.", button: "Ask about MTD" },
    sources: {
      text: "Read the official HMRC rules on Making Tax Digital for Income Tax and check the list of compatible software.",
      links: [
        { label: "GOV.UK: check when you need to use MTD", href: "https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax" },
        { label: "HMRC Find software for MTD", href: "https://www.gov.uk/guidance/find-software-thats-compatible-with-making-tax-digital-for-income-tax" }
      ]
    },
    body: `
      <p><strong>Making Tax Digital for Income Tax began on 6 April 2026 for qualifying sole traders and landlords whose qualifying income was over £50,000.</strong></p>
      <p>HMRC is introducing <strong>Making Tax Digital (MTD)</strong> in stages. Qualifying income is broadly gross income from self-employment and property before expenses, not profit. Eligibility and exemptions depend on the individual circumstances described in HMRC's current guidance.</p>
      <h2>The Rollout Timeline</h2>
      <ul class="feature-list">
        <li><strong>April 2026:</strong> Mandatory for those with a total business and/or property income over £50,000.</li>
        <li><strong>April 2027:</strong> Mandatory for those with a total business and/or property income over £30,000.</li>
        <li><strong>April 2028:</strong> Mandatory for those with a total business and/or property income over £20,000.</li>
      </ul>
      <h2>What MTD Means for You</h2>
      <div class="info-grid">
        <div class="info-card">
          <h3>1. Digital Record Keeping</h3>
          <p>You must use compatible software to create, store and correct digital records of relevant self-employment and property income and expenses.</p>
        </div>
        <div class="info-card">
          <h3>2. Quarterly Updates</h3>
          <p>You’ll need to send <strong>quarterly updates</strong> summarising the digital records for each qualifying business or property income source.</p>
        </div>
        <div class="info-card">
          <h3>3. Final Declaration</h3>
          <p>You will still need to submit the required end-of-year tax return information and pay the tax due by the normal deadline.</p>
        </div>
      </div>
      <h2>How to Prepare Now</h2>
      <p>Moving to MTD doesn't have to be stressful if you start early. We recommend:</p>
      <ul class="check-list">
        <li><strong>Check your qualifying income:</strong> Review the relevant tax return against the £50,000, £30,000 and £20,000 thresholds.</li>
        <li><strong>Choose MTD-compliant software:</strong> Start using cloud accounting software (like Xero or QuickBooks) now to get used to digital record keeping.</li>
        <li><strong>Separate business and personal banking:</strong> This makes digital record keeping much cleaner and faster.</li>
      </ul>
      <p><strong>You need compatible software to maintain the required digital records and send updates to HMRC.</strong></p>
      <p>If you’re unsure how this may affect you, don’t hesitate to contact us. ✉️</p>
    `
  }
];

const testimonials = [
  {
    quote: "I would highly recommend JT Accountancy Services to anyone who needs a fast and professional service. The lads are very friendly.",
    name: "Sam Llad"
  },
  {
    quote: "Jordan is an excellent accountant - professional, knowledgeable, and genuinely easy to work with. He explains things clearly and always makes the process stress-free.",
    name: "Vinny Hutson"
  },
  {
    quote: "Best accountants around! Smashing job every time. No job is too big or too small, and they're always happy to help. Jordan and the team are amazing.",
    name: "Olivia and Matty"
  },
  {
    quote: "I have had only good experiences with the team at JT Accountancy. Very responsive, helpful and friendly. I couldn't recommend them enough.",
    name: "Owen Taylor"
  },
  {
    quote: "Really happy with the service from JT Accountancy. They made sorting my tax return super easy and took all the stress out of it.",
    name: "James Haigh"
  },
  {
    quote: "Jordan and his team are so helpful and actually care about our business. Highly recommended.",
    name: "Marissa Spencer"
  },
  {
    quote: "Jordan has been great throughout the full process. Always gets back to you and gives updates all the time.",
    name: "Shaun Butler"
  }
];

const gaMeasurementId = "G-SFBVHJBN28";
const consentStorageKey = "jt-cookie-consent";

// GA4 only loads once the visitor has accepted analytics cookies. The choice
// lives in localStorage and is handled by assets/main.js.
const analyticsLoader = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.jtLoadAnalytics = function () {
      if (window.jtAnalyticsLoaded) return;
      window.jtAnalyticsLoaded = true;
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}";
      document.head.appendChild(s);
      gtag("js", new Date());
      gtag("config", "${gaMeasurementId}");
    };
    try {
      var c = JSON.parse(localStorage.getItem("${consentStorageKey}") || "null");
      if (c && c.choice === "accepted" && Date.now() - c.at < 31536000000) window.jtLoadAnalytics();
    } catch (e) {}
  `;

const cookieBanner = `<section class="cookie-banner" role="region" aria-label="Cookie choices" data-cookie-banner hidden>
    <div class="cookie-banner-copy">
      <h2>Can we use analytics cookies?</h2>
      <p>We'd like to use Google Analytics cookies to see how people use this site so we can improve it. They're only set if you accept. Read more in our <a href="/privacy/#cookies">privacy policy</a>.</p>
    </div>
    <div class="cookie-banner-actions">
      <button class="button" type="button" data-cookie-accept>Accept analytics</button>
      <button class="button" type="button" data-cookie-reject>Reject analytics</button>
    </div>
  </section>`;

const nav = [
  ["/about/", "About"],
  ["/team/", "Team"],
  ["/services/", "Services"],
  ["/blog/", "Blog"],
  ["/contact/", "Contact"]
];

const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[char]));

const url = (pathName) => `${siteUrl}${pathName}`;
const starIcons = `<i class="fa-solid fa-star" aria-hidden="true"></i><i class="fa-solid fa-star" aria-hidden="true"></i><i class="fa-solid fa-star" aria-hidden="true"></i><i class="fa-solid fa-star" aria-hidden="true"></i><i class="fa-solid fa-star" aria-hidden="true"></i>`;
const inlineLinks = (items) => items.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join(", ");
const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
const imageAlts = {
  "/assets/jt-company-tax.jpeg": "Accountant working at a computer in front of the JT logo wall in the Hull office",
  "/assets/jt-phone-call.jpeg": "JT Accountancy team member taking a client call at the Hull office",
  "/assets/jt-client-support.jpeg": "Two members of the JT Accountancy team going through figures on a laptop",
  "/assets/jt-accounts-work.jpeg": "Accountant checking records at his desk in the JT Accountancy office",
  "/assets/jt.jpg": "Phone showing an incoming JT Accountancy call next to a desk calculator",
  "/assets/jt-office-director.jpeg": "Jordan Taylor in the open-plan JT Accountancy office in Hull",
  "/assets/jordan.jpg": "Accountant in a blue suit reviewing paperwork with a client",
  "/assets/jt-branded-office.jpeg": "Accountant typing at his desk in front of the JT logo",
  "/assets/jt-bond-street-team.jpeg": "JT Accountancy team outside the Bond Street office in Hull",
  "/assets/jt3.jpg": "JT Accountancy shopfront on Bond Street with two team members outside",
  "/assets/jt-team-laptop.jpeg": "Accountant leaning in to help a colleague at a laptop",
  "/assets/hull-jt-accountancy.jpg": "Hull Maritime Museum in the city centre",
  "/assets/jt-jordan-desk.jpeg": "Jordan Taylor working at the JT Accountancy office in Hull"
};
const absoluteImage = (src) => src.startsWith("http") ? src : `${siteUrl}${src}`;
const siteImage = `${siteUrl}/assets/jt-bond-street-team.jpeg`;
const imageDimensions = {
  "/assets/logo.webp": [674, 674],
  "/assets/google.png": [960, 981],
  "/assets/hull-jt-accountancy.jpg": [1600, 1066],
  "/assets/jordan.jpg": [1440, 1440],
  "/assets/jt.jpg": [1170, 1157],
  "/assets/jt3.jpg": [1440, 1920],
  "/assets/jt-accounts-work.jpeg": [2048, 1366],
  "/assets/jt-bond-street-team.jpeg": [1366, 2048],
  "/assets/jt-branded-office.jpeg": [1366, 2048],
  "/assets/jt-client-support.jpeg": [1366, 2048],
  "/assets/jt-company-tax.jpeg": [2048, 1366],
  "/assets/jt-jordan-desk.jpeg": [1366, 2048],
  "/assets/jt-office-director.jpeg": [1366, 2048],
  "/assets/jt-phone-call.jpeg": [1366, 2048],
  "/assets/jt-team-laptop.jpeg": [1366, 2048]
};
const imageAttrs = (src) => {
  const dimensions = imageDimensions[src];
  return dimensions ? ` width="${dimensions[0]}" height="${dimensions[1]}"` : "";
};

// Swap photo JPEGs for responsive WebP files (generated into /assets/img/).
const photoPattern = /src="\/assets\/([a-z0-9-]+)\.(?:jpeg|jpg)"/g;
const responsivePhotos = (html) => html.replace(photoPattern, (match, name) =>
  `src="/assets/img/${name}-1200.webp" srcset="/assets/img/${name}-640.webp 640w, /assets/img/${name}-1200.webp 1200w" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 560px"`);

function metaDescription(text) {
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= 155) return clean;
  return `${clean.slice(0, 152).replace(/\s+\S*$/, "")}...`;
}

function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.label,
        item: url(item.href || "/")
      }))
    ]
  };
}

function faqSchema(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer
      }
    }))
  };
}

function localBusinessSchema(location) {
  return {
    "@type": "Service",
    "@id": `${siteUrl}/locations/${location.slug}/#local-accountancy-service`,
    name: `Accountancy services in ${location.place}`,
    url: url(`/locations/${location.slug}/`),
    serviceType: "Accountancy and tax services",
    areaServed: {
      "@type": location.slug === "accountants-east-yorkshire" ? "AdministrativeArea" : "Place",
      name: location.place,
      geo: { "@type": "GeoCoordinates", latitude: locationGeo[location.slug][0], longitude: locationGeo[location.slug][1] }
    },
    provider: { "@id": `${siteUrl}/#business` }
  };
}

function renderLayout({ title, description, pathName, body, schema = [], socialImage = siteImage, socialType = "website", pageType = "WebPage", robots = "index,follow", canonical = true }) {
  const current = pathName.split("/")[1];
  const pageDescription = metaDescription(description);
  const schemas = {
    "@context": "https://schema.org",
    "@graph": [
    {
      "@type": ["LocalBusiness", "AccountingService"],
      "@id": `${siteUrl}/#business`,
      name: "JT Accountancy",
      legalName: "JT Accountancy Services Limited",
      url: siteUrl,
      telephone: phone,
      email,
      image: `${siteUrl}/assets/logo.webp`,
      logo: `${siteUrl}/assets/logo.webp`,
      hasMap: googleBusinessProfileUrl,
      identifier: companyNumber,
      sameAs: [googleBusinessProfileUrl, companiesHouseUrl],
      address: {
        "@type": "PostalAddress",
        streetAddress: "66 Bond Street",
        addressLocality: "Hull",
        postalCode: "HU1 3EN",
        addressCountry: "GB"
      },
      areaServed: ["Hull", "Kirk Ella", "Beverley", "Cottingham", "Hessle", "Anlaby", "Willerby", "Kingswood", "East Yorkshire"],
      founder: { "@id": jordan["@id"] },
      priceRange: "GBP",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: googleRating.value,
        bestRating: "5",
        worstRating: "1",
        reviewCount: googleRating.count
      },
      openingHoursSpecification,
      knowsAbout: ["Limited company accounts", "Sole trader accounts", "Self Assessment", "Corporation Tax", "VAT returns", "Payroll", "Bookkeeping", "Making Tax Digital"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Accountancy services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            url: url(`/services/${service.slug}/`)
          }
        }))
      }
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "JT Accountancy",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#business` }
    },
    jordan,
    {
      "@type": pageType,
      "@id": `${url(pathName)}#webpage`,
      url: url(pathName),
      name: title,
      description: pageDescription,
      inLanguage: "en-GB",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#business` }
    },
    ...schema
    ]
  };

  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(pageDescription)}">
  <meta name="robots" content="${robots}">
  ${canonical ? `<link rel="canonical" href="${url(pathName)}">` : ""}
  <link rel="icon" type="image/png" href="/favicon.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <meta name="theme-color" content="#214760">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(pageDescription)}">
  <meta property="og:type" content="${socialType}">
  <meta property="og:url" content="${url(pathName)}">
  <meta property="og:image" content="${absoluteImage(socialImage)}">
  <meta property="og:image:alt" content="${esc(title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(pageDescription)}">
  <meta name="twitter:image" content="${absoluteImage(socialImage)}">
  <link rel="preload" href="/assets/fonts/newsreader-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/icons.css">
  <link rel="stylesheet" href="/assets/styles.css">
  <script type="application/ld+json">${JSON.stringify(schemas)}</script>
  <script>${analyticsLoader}</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="/" aria-label="JT Accountancy home">
        <img class="brand-logo" src="/assets/logo.webp" alt="JT Accountancy"${imageAttrs("/assets/logo.webp")}>
      </a>
      <button class="nav-toggle" type="button" aria-label="Open navigation" aria-expanded="false" data-nav-toggle>
        <span></span><span></span><span></span>
      </button>
      <nav class="site-nav" aria-label="Main navigation" data-nav-menu>
        ${nav.map(([href, label]) => `<a href="${href}" ${href.includes(`/${current}/`) ? 'aria-current="page"' : ""}>${label}</a>`).join("")}
        <a class="button" href="tel:${phone.replaceAll(" ", "")}"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call ${phone}</a>
      </nav>
    </div>
  </header>
  <main id="main">${body}</main>
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-grid">
        <div>
          <h2>JT Accountancy</h2>
          <p>Clean, practical accountancy and tax support from Jordan Taylor for small businesses, sole traders and individuals in Hull and East Yorkshire.</p>
        </div>
        <div>
          <h3>Services</h3>
          ${services.map((service) => `<a href="/services/${service.slug}/">${service.title}</a>`).join("")}
        </div>
        <div>
          <h3>Service areas</h3>
          ${locations.map((location) => `<a href="/locations/${location.slug}/">${location.place}</a>`).join("")}
        </div>
        <div>
          <h3>Contact</h3>
          <a href="tel:${phone.replaceAll(" ", "")}"><i class="fa-solid fa-phone" aria-hidden="true"></i> ${phone}</a>
          <a href="mailto:${email}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> ${email}</a>
          <p><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${address}</p>
          <p><i class="fa-regular fa-clock" aria-hidden="true"></i> Mon-Fri: 8:30 AM - 5:00 PM</p>
          <p class="footer-company">JT Accountancy Services Limited · Company no. <a href="${companiesHouseUrl}" target="_blank" rel="noopener">${companyNumber}</a></p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span data-year></span> JT Accountancy. All rights reserved.</span>
        <span class="footer-legal"><a href="/privacy/">Privacy policy</a> <button class="footer-link-button" type="button" data-cookie-settings>Cookie settings</button></span>
        <span>Web design in Hull by <a href="https://swift7.co.uk" target="_blank" rel="noopener">Swift7</a>.</span>
      </div>
    </div>
  </footer>
  <div class="mobile-actions" aria-label="Quick contact">
    <a class="mobile-call" href="tel:${phone.replaceAll(" ", "")}"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call us</a>
    <a class="mobile-book" href="/contact/"><i class="fa-regular fa-calendar-check" aria-hidden="true"></i> Book a chat</a>
  </div>
  ${cookieBanner}
  <script src="/assets/main.js" defer></script>
</body>
</html>`;
}

const stripButtonIcons = (html) => html
  .replace(/(<a class="button[^"]*"[^>]*>)\s*<i class="fa-[^"]*"[^>]*><\/i>\s*/g, "$1")
  .replace(/\s*<i class="fa-[^"]*"[^>]*><\/i>(\s*<\/a>)/g, (match, close, offset, whole) => {
    const open = whole.lastIndexOf("<a ", offset);
    return whole.slice(open, offset).startsWith('<a class="button') ? close : match;
  });

const layout = (options) => stripButtonIcons(responsivePhotos(renderLayout(options)))
  .replace(/(class="blog-hero-image" src="[^"]+" srcset="[^"]+" )sizes="[^"]+"/g, '$1sizes="(max-width: 1100px) 100vw, 1100px"');

function serviceCards(items = services) {
  return `<div class="grid cards-3">${items.map((service) => `
    <article class="card service-card service-card-${esc(service.slug)}">
      <a class="card-media card-media-link" href="/services/${service.slug}/" aria-label="View ${esc(service.title)}">
        <img src="${esc(service.image)}" alt="${esc(service.title)}"${imageAttrs(service.image)} loading="lazy" decoding="async">
      </a>
      <h3><a class="card-title-link" href="/services/${service.slug}/">${esc(service.title)}</a></h3>
      <p>${esc(service.summary)}</p>
      <a class="text-link" href="/services/${service.slug}/">View ${esc(service.title)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </article>`).join("")}</div>`;
}

function locationCards() {
  return `<div class="grid location-grid">${locations.map((location) => `
    <a class="location-card" href="/locations/${location.slug}/">
      <span>${esc(location.place)}</span>
      <h3>${esc(location.title)}</h3>
      <p>${esc(location.summary)}</p>
      <strong>View local page <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></strong>
    </a>`).join("")}</div>`;
}

function blogCards(limit = 3) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return `<div class="grid cards-3 blog-card-grid">${blogPosts.slice(0, limit).map((post) => `
    <article class="card service-card blog-card${post.image ? "" : " blog-card--no-media"}">
      ${post.image ? `<a class="card-media card-media-link" href="/blog/${post.slug}/" aria-label="Read ${esc(post.title)}"><img src="${esc(post.image)}" alt="${esc(post.title)}"${imageAttrs(post.image)} loading="lazy" decoding="async"></a>` : ""}
      <p class="eyebrow">${esc(post.category)}</p>
      <h3><a class="card-title-link" href="/blog/${post.slug}/">${esc(post.title)}</a></h3>
      <p class="muted blog-date">${formatDate(post.date)}</p>
      <p>${esc(post.summary)}</p>
      <a class="text-link" href="/blog/${post.slug}/">Read article <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </article>`).join("")}</div>`;
}

function serviceSummaryStrip() {
  return `<div class="service-summary-strip">
    <div>
      <strong>Accounts</strong>
      <span>Annual accounts, Companies House filings and clear year-end support.</span>
    </div>
    <div>
      <strong>Tax</strong>
      <span>Personal, partnership and company tax returns handled before deadlines bite.</span>
    </div>
    <div>
      <strong>Bookkeeping</strong>
      <span>Practical record keeping that keeps VAT, payroll and accounts moving.</span>
    </div>
  </div>`;
}

function breadcrumbTrail(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a>${items.map((item) => item.href ? ` <span aria-hidden="true">/</span> <a href="${item.href}">${esc(item.label)}</a>` : ` <span aria-hidden="true">/</span> <strong>${esc(item.label)}</strong>`).join("")}</nav>`;
}

function pageHero({ eyebrow, title, summary, fact, breadcrumbs }) {
  const trail = breadcrumbs || [{ label: eyebrow }];
  return `<section class="page-hero">
    <div class="section-inner">
      <div class="page-hero-copy">
        ${breadcrumbTrail(trail)}
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h1>${esc(title)}</h1>
        <p class="page-summary">${esc(summary)}</p>
      </div>
      <aside class="fact-box page-hero-fact">
        <h2>${esc(fact.title)}</h2>
        <p>${esc(fact.text)}</p>
        <a class="button" href="/contact/"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i> ${esc(fact.cta || "Contact JT Accountancy")}</a>
      </aside>
    </div>
  </section>`;
}

function contactHero() {
  return `<section class="page-hero contact-hero">
    <div class="section-inner">
      <div>
        ${breadcrumbTrail([{ label: "Contact" }])}
        <p class="eyebrow">Contact</p>
        <h1>Speak to Jordan about your accounts.</h1>
        <p class="page-summary">Call the Hull office, email Jordan or send a short message. You will get a clear reply on what records are needed and what happens next.</p>
        <div class="section-actions">
          <a class="button" href="tel:${phone.replaceAll(" ", "")}"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call ${phone}</a>
          <a class="button secondary" href="mailto:${email}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Email Jordan</a>
        </div>
      </div>
      <aside class="contact-summary-card">
        <h2>Contact details</h2>
        <ul class="contact-list">
          <li><i class="fa-solid fa-phone" aria-hidden="true"></i><span><strong>Phone</strong><a href="tel:${phone.replaceAll(" ", "")}">${phone}</a></span></li>
          <li><i class="fa-solid fa-envelope" aria-hidden="true"></i><span><strong>Email</strong><a href="mailto:${email}">${email}</a></span></li>
          <li><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span><strong>Office</strong>${address}</span></li>
          <li><i class="fa-regular fa-clock" aria-hidden="true"></i><span><strong>Hours</strong>Monday to Friday, 8:30 AM - 5:00 PM</span></li>
        </ul>
      </aside>
    </div>
  </section>`;
}

const homeFaqs = [
    ["Where is your Hull accountant office?", "JT Accountancy is at 66 Bond Street, Hull HU1 3EN. You can visit Jordan and the team in the city centre, or work with us remotely."],
    ["What can an accountant in Hull help me with?", "Year-end accounts, tax returns, bookkeeping, VAT, payroll, CIS returns, company formations and tax planning, for limited companies, sole traders, partnerships and individuals."],
    ["Do I need to be based in Hull?", "No. Many clients are local to Hull and East Yorkshire, but records can also be sent remotely if that is easier."],
    ["Can JT Accountancy take over from my current accountant?", "Yes. Jordan can explain what is needed and contact your previous accountant for the usual professional clearance once you are ready to move."],
    ["What should I send first?", "Start with the basics: what you need help with, your deadline if you know it, and any recent accounts, tax returns, bookkeeping records or HMRC letters."],
    ["Do you work with both companies and sole traders?", "Yes. JT Accountancy supports limited companies, sole traders, partnerships, landlords and personal tax clients."],
    ["Can you help if I am behind with accounts or tax?", "Yes. Get in touch as soon as you can. Jordan will look at what is outstanding and help you deal with the most urgent deadlines first."]
];

function pickReviews(offset, count = 3) {
  return Array.from({ length: count }, (_, index) => testimonials[(offset + index) % testimonials.length]);
}

function reviewSchema(items) {
  return items.map((item) => ({
    "@type": "Review",
    itemReviewed: { "@id": `${siteUrl}/#business` },
    author: { "@type": "Person", name: item.name },
    reviewBody: item.quote,
    reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5, worstRating: 1 },
    publisher: { "@type": "Organization", name: "Google" }
  }));
}

function reviewsBlock(items, { eyebrow = "Client feedback", heading = "What clients say." } = {}) {
  return `<section class="section reviews-light">
    <div class="section-inner">
      <div class="section-head">
        <div>
          <p class="eyebrow">${esc(eyebrow)}</p>
          <h2>${esc(heading)}</h2>
        </div>
        <a class="google-rating" href="${googleMapsUrl}" target="_blank" rel="noopener" aria-label="View JT Accountancy Google reviews">
          <span class="google-mark" aria-hidden="true"><img src="/assets/google.png" alt="Google"${imageAttrs("/assets/google.png")}></span>
          <span class="google-stars" aria-hidden="true">${starIcons}</span>
          <span class="google-review-count">${googleRating.value} from ${googleRating.count} Google reviews</span>
        </a>
      </div>
      <div class="quote-grid">
        ${items.map((item) => `<figure class="quote"><div class="stars" aria-label="5 star review">${starIcons}</div><blockquote>${esc(item.quote)}</blockquote><figcaption><span class="review-avatar"><img src="/assets/google.png" alt="Google" width="24" height="24"></span><span><cite>${esc(item.name)}</cite><small>Google Review</small></span></figcaption></figure>`).join("")}
      </div>
    </div>
  </section>`;
}

function cta() {
  return `<section class="section navy cta-section">
    <div class="section-inner">
      <div class="cta-band">
        <div>
          <p class="eyebrow">Talk to Jordan</p>
          <h2>Need a hand with your accounts?</h2>
          <p>Call the Hull office or email a short summary of what you need. Jordan will let you know what records are needed and what happens next.</p>
        </div>
        <div class="section-actions">
          <a class="button" href="tel:${phone.replaceAll(" ", "")}"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call ${phone}</a>
          <a class="button secondary" href="mailto:${email}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Email JT Accountancy</a>
        </div>
      </div>
    </div>
  </section>`;
}

function faqSection() {
  const faqs = homeFaqs;

  return `<section class="section faq-section">
    <div class="section-inner faq-wrap">
      <div>
        <p class="eyebrow">FAQ</p>
        <h2>Common questions.</h2>
        <p>Quick answers before you call or email the office.</p>
      </div>
      <div class="faq-list">
        ${faqs.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("")}
      </div>
    </div>
  </section>`;
}

function contactOptions() {
  return `<div class="contact-options" aria-label="Contact options">
    <a class="contact-option" href="tel:${phone.replaceAll(" ", "")}">
      <i class="fa-solid fa-phone" aria-hidden="true"></i>
      <strong>Call the office</strong>
      <span>${phone}</span>
    </a>
    <a class="contact-option" href="mailto:${email}">
      <i class="fa-solid fa-envelope" aria-hidden="true"></i>
      <strong>Email Jordan</strong>
      <span>${email}</span>
    </a>
    <a class="contact-option" href="${googleMapsUrl}" target="_blank" rel="noopener">
      <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
      <strong>Visit Bond Street</strong>
      <span>66 Bond Street, Hull</span>
    </a>
  </div>`;
}

function serviceNextSteps(service) {
  const related = serviceInternalLinks[service.slug] || services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3)
    .map((item) => [item.title, `/services/${item.slug}/`]);

  return `<div class="next-step-panel">
    <div>
      <p class="eyebrow">Often handled together</p>
      <h2>Useful next steps</h2>
      <p>Most accounts jobs touch another deadline. These are the pages clients commonly need next.</p>
    </div>
    <div class="next-step-links">
      ${related.slice(0, 3).map(([label, href]) => `<a href="${href}">${esc(label)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`).join("")}
      <a href="/contact/">Ask about ${esc(service.title)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </div>
  </div>`;
}

function serviceGuides(service) {
  const guides = serviceRelatedGuides[service.slug];
  if (!guides?.length) return "";
  return `
          <div class="card source-note">
    <h2>Related guides</h2>
    <p>Practical background reading related to ${esc(lowerTitle(service.title))}.</p>
    ${guides.map(([label, href]) => `<a class="text-link" href="${href}">${esc(label)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`).join("")}
  </div>`;
}

const serviceFaqBySlug = {
  "limited-company-accounts": [
    ["When are limited company accounts due?", "Companies House accounts are usually due 9 months after the company year end. Corporation Tax is usually due 9 months and 1 day after the period ends."],
    ["Can you file both Companies House accounts and the CT600?", "Yes. JT Accountancy can prepare the year-end accounts, Corporation Tax calculation and CT600 so the filings match."]
  ],
  "sole-trader-accounts": [
    ["Do sole traders need full accounts?", "You usually need reliable profit figures for your Self Assessment tax return. Jordan can turn your records into the figures needed for HMRC."],
    ["Can you help with payment on account?", "Yes. JT Accountancy can explain what payments on account mean and help you plan for the January and July tax payments."]
  ],
  "management-accounts": [
    ["How often should management accounts be prepared?", "Monthly or quarterly usually works best, depending on how quickly you need figures for decisions, cash flow or funding conversations."],
    ["What do management accounts show?", "They can show profit, costs, cash-flow pressure, VAT and payroll checks, and the areas that need attention before the year end."]
  ],
  bookkeeping: [
    ["Can you tidy up old bookkeeping?", "Yes. JT Accountancy can review the records, reconcile the bank and sort missing receipts or unclear transactions before accounts or VAT returns are prepared."],
    ["Do I need cloud bookkeeping software?", "Not always, but it often makes the process easier. Jordan can advise on a practical setup for the size of the business."]
  ],
  "vat-returns": [
    ["Can you submit VAT returns through Making Tax Digital?", "Yes. JT Accountancy can prepare and submit VAT returns using MTD-compatible records."],
    ["Can you check which VAT scheme I should use?", "Yes. Jordan can review whether the standard, flat rate or another VAT approach is suitable for the business."]
  ],
  payroll: [
    ["Can you run monthly payroll for a small team?", "Yes. JT Accountancy can handle payslips, payroll reports, RTI submissions, starters, leavers and pension admin for small employers."],
    ["Do directors need payroll?", "Often, yes. Director salary planning can be part of payroll and wider company tax planning."]
  ],
  "personal-tax-returns": [
    ["Who needs a personal tax return?", "Directors, landlords, sole traders and people with untaxed income often need to complete Self Assessment."],
    ["Can you deal with HMRC on my behalf?", "Yes. Once authorised, JT Accountancy can deal with HMRC for the relevant tax return work."]
  ],
  "company-tax-returns": [
    ["Is the company tax return separate from the accounts?", "Yes. The CT600 is the Corporation Tax return, but it is prepared from the company accounts and tax calculation."],
    ["Can you help reduce Corporation Tax legally?", "Yes. Jordan can check expenses, capital allowances and director planning points before the return is filed."]
  ],
  "partnership-accounts": [
    ["Do partnerships need a separate tax return?", "Yes. A partnership return is usually needed, and each partner may also need their own Self Assessment return."],
    ["Can you split profits between partners?", "Yes. JT Accountancy can prepare the partnership accounts and calculate profit shares for the partners."]
  ],
  "company-formations": [
    ["Can you set up the limited company for me?", "Yes. JT Accountancy can help with formation and explain the first accounting, tax and bookkeeping deadlines."],
    ["Should I be a sole trader or limited company?", "That depends on profit, risk, admin and tax position. Jordan can talk through the pros and cons before you decide."]
  ],
  "cis-returns": [
    ["When are CIS returns due?", "Monthly CIS returns are usually due by the 19th after the tax month ends."],
    ["Can you help verify subcontractors?", "Yes. JT Accountancy can advise on verification, deduction statements and monthly CIS record keeping."]
  ],
  "tax-planning": [
    ["When should tax planning be done?", "Before the year end is usually best, because there is still time to make decisions rather than just report what already happened."],
    ["Can tax planning cover both business and personal tax?", "Yes. Director salary, dividends, pension contributions, allowances and personal income can be reviewed together."]
  ]
};

// Lower-case a service title for use mid-sentence, keeping acronyms such as VAT and CIS.
const lowerTitle = (title) => title.toLowerCase().replace(/\b(vat|cis)\b/g, (word) => word.toUpperCase());

function serviceFaqs(service) {
  return [
    ...(serviceFaqBySlug[service.slug] || []),
    [`Do I need ${lowerTitle(service.title)}?`, `If the records, deadlines or tax questions are taking time away from running things, it is worth getting help before the deadline gets close.`],
    ["Can JT Accountancy work with my existing records?", "Yes. Jordan can look at what you already have, point out any gaps and explain what is needed to finish the work properly."],
    ["How do I get started?", "Call or email Jordan with the basics. He will confirm what records are needed and whether a meeting, phone call or remote handover makes most sense."]
  ];
}

function localServiceLinks(place, areaSlug) {
  const localLinks = [
    ["Limited company accounts", "limited-company-accounts"],
    ["Sole trader accounts", "sole-trader-accounts"],
    ["Bookkeeping", "bookkeeping"],
    ["VAT returns", "vat-returns"],
    ["Payroll", "payroll"],
    ["Personal tax returns", "personal-tax-returns"]
  ];

  return `<div class="local-links" aria-label="Local service links">
    ${localLinks.map(([label, slug]) => `<a href="${areaServiceUrl(areaSlug, slug) || `/services/${slug}/`}"><span>${esc(label)}</span><strong>${esc(label)} in ${esc(place)}</strong></a>`).join("")}
  </div>`;
}

const areaServicePairs = pageAreas.flatMap((areaSlug) => pageServices.map((entry) => {
  const area = locations.find((item) => item.slug === areaSlug);
  const service = services.find((item) => item.slug === entry.slug);
  const copy = { ...pairCopy[`${areaSlug}|${entry.slug}`], ...pairExtras[`${areaSlug}|${entry.slug}`], ...pairDepth[`${areaSlug}|${entry.slug}`] };
  if (!area || !service || !copy.summary || !copy.suits || !copy.focus || copy.points?.length !== 3 || copy.faqs?.length !== 2) throw new Error(`Missing area/service data for ${areaSlug}|${entry.slug}`);
  return { area, service, copy, path: `/locations/${area.slug}/${entry.path}/` };
}));

const areaServiceUrl = (areaSlug, serviceSlug) => areaServicePairs.find((pair) => pair.area.slug === areaSlug && pair.service.slug === serviceSlug)?.path;

const teamMembers = [
  { slug: "jordan-taylor", name: "Jordan Taylor", role: "Founder" },
  { slug: "courtney-jackson", name: "Courtney Jackson" },
  { slug: "matty-thomas", name: "Matty Thomas" },
  { slug: "isaac-bateman", name: "Isaac Bateman" },
  { slug: "demi-leigh-holder-bolton", name: "Demi-Leigh Holder Bolton" },
  { slug: "jake-overton", name: "Jake Overton" },
  { slug: "maisie-robertson", name: "Maisie Robertson" },
  { slug: "terry-willerton", name: "Terry Willerton" }
];

const teamGrid = (members = teamMembers) => `<ul class="team-grid">${members.map((member) => `
      <li class="team-card">
        <div class="team-photo"><img src="/assets/team-${member.slug}.jpg" alt="${esc(member.name)}, JT Accountancy team member in Hull" width="640" height="960" loading="lazy" decoding="async"></div>
        <h3>${esc(member.name)}</h3>
        <p>${esc(member.role || "JT Accountancy team")}</p>
      </li>`).join("")}
    </ul>`;

const teamSection = ({ alt = false, heading = "The people behind your accounts.", intro } = {}) => `<section class="section${alt ? " alt" : ""}">
    <div class="section-inner">
      <div class="section-head">
        <div>
          <p class="eyebrow">Meet the team</p>
          <h2>${heading}</h2>
        </div>
        <p>${intro || `A team of ${teamMembers.length} working together so your accounts, tax and deadlines are always in good hands.`}</p>
      </div>
      ${teamGrid()}
      <div class="section-actions"><a class="button secondary" href="/team/">Meet the team</a></div>
    </div>
  </section>`;

const home = layout({
  title: "Accountants in Hull for Small Businesses | JT Accountancy",
  description: "Small business accountants in Hull. JT Accountancy provides accounts, bookkeeping, payroll, VAT and tax returns for limited companies, sole traders and individuals.",
  pathName: "/",
  schema: [faqSchema(homeFaqs), ...reviewSchema(testimonials.slice(0, 6))],
  body: `<section class="hero">
    <div class="hero-inner">
      <div>
        <h1>Accountants in Hull for small businesses and individuals</h1>
        <p class="hero-subtitle">Certified accountants with a straight-talking approach.</p>
        <p class="hero-copy">JT Accountancy provides limited company accounts, sole trader accounts, tax returns, bookkeeping, VAT and payroll support across Hull and East Yorkshire. Jordan Taylor and the team explain the numbers in plain English and keep your key filing dates visible.</p>
        <div class="hero-actions">
          <a class="button" href="/contact/"><i class="fa-regular fa-calendar-check" aria-hidden="true"></i> Book a free initial chat</a>
          <a class="button secondary" href="/services/"><i class="fa-solid fa-list-check" aria-hidden="true"></i> Explore services</a>
        </div>
        <a class="hero-rating" href="${googleMapsUrl}" target="_blank" rel="noopener" aria-label="View JT Accountancy Google reviews">
          <span class="google-mark" aria-hidden="true"><img src="/assets/google.png" alt="Google"${imageAttrs("/assets/google.png")}></span>
          <span class="google-stars" aria-hidden="true">${starIcons}</span>
          <span>${googleRating.value} from ${googleRating.count} Google reviews</span>
        </a>
      </div>
    </div>
  </section>
  <section class="trust-strip" aria-label="Key services">
    <div class="section-inner">
      <a class="trust-item" href="/services/limited-company-accounts/"><strong>Accounts</strong><span>Company, partnership and sole trader accounts.</span></a>
      <a class="trust-item" href="/services/personal-tax-returns/"><strong>Tax</strong><span>Personal, partnership and company tax returns.</span></a>
      <a class="trust-item" href="/services/payroll/"><strong>Payroll</strong><span>Reliable payroll and employer support.</span></a>
      <a class="trust-item" href="/services/vat-returns/"><strong>VAT</strong><span>MTD-ready VAT return support.</span></a>
    </div>
  </section>
  <section class="section">
    <div class="section-inner">
      <div class="section-head">
        <div>
          <p class="eyebrow">Accountancy services</p>
          <h2>Accounts, tax, payroll and VAT.</h2>
        </div>
        <p>Start with the work you need now, then add <a href="/services/bookkeeping/">bookkeeping</a>, <a href="/services/payroll/">payroll</a>, <a href="/services/vat-returns/">VAT returns</a> or <a href="/services/tax-planning/">tax planning</a> when it becomes useful.</p>
      </div>
      ${serviceCards(services.slice(0, 6))}
      <div class="section-actions"><a class="button secondary" href="/services/"><i class="fa-solid fa-table-cells-large" aria-hidden="true"></i> View all services</a></div>
    </div>
  </section>
  <section class="section alt">
    <div class="section-inner split">
      <div>
        <p class="eyebrow">About JT Accountancy</p>
          <h2>A Hull accountant with personal support.</h2>
        <p>JT Accountancy was founded in June 2022 by Jordan Taylor; a local, certified, well-known accountant with over a decade of experience in the accountancy profession. Jordan has built a reputation for providing an excellent service to all clients, regardless of whether they are a multi-million pound turnover corporate client or an individual personal tax client.</p>
        <p>Over the last few years, Jordan has grown the practice to a team of 8 talented, hard working professionals. Clients deal directly with Jordan and the team for accurate work, clear replies and no last-minute rush around deadlines.</p>
        <div class="section-actions"><a class="button" href="/about/"><i class="fa-solid fa-user-tie" aria-hidden="true"></i> Meet JT Accountancy</a></div>
      </div>
      <div class="portrait"><img src="/assets/jt-jordan-desk.jpeg" alt="Jordan Taylor working at the JT Accountancy office in Hull"${imageAttrs("/assets/jt-jordan-desk.jpeg")} loading="lazy" decoding="async"></div>
    </div>
  </section>
  ${teamSection({ alt: true })}
  <section class="section navy reviews-section">
    <div class="section-inner">
      <div class="section-head quote-head">
        <div>
          <p class="eyebrow">Client feedback</p>
          <h2>What our clients say.</h2>
        </div>
        <a class="google-rating" href="${googleMapsUrl}" target="_blank" rel="noopener" aria-label="View JT Accountancy Google reviews">
          <span class="google-mark" aria-hidden="true"><img src="/assets/google.png" alt="Google"${imageAttrs("/assets/google.png")}></span>
          <span class="google-stars" aria-hidden="true">${starIcons}</span>
          <span class="google-review-count">${googleRating.value} from ${googleRating.count} Google reviews</span>
        </a>
      </div>
      <div class="quote-grid">
        ${testimonials.slice(0, 6).map((item) => `<figure class="quote"><div class="stars" aria-label="5 star review">${starIcons}</div><blockquote>${esc(item.quote)}</blockquote><figcaption><span class="review-avatar"><img src="/assets/google.png" alt="Google" width="24" height="24"></span><span><cite>${esc(item.name)}</cite><small>Google Review</small></span></figcaption></figure>`).join("")}
      </div>
      <div class="section-actions review-actions">
        <a class="button secondary" href="${googleMapsUrl}" target="_blank" rel="noopener"><i class="fa-brands fa-google" aria-hidden="true"></i> Read all Google reviews <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </div>
    </div>
  </section>
  <section class="section navy blog-section">
    <div class="section-inner">
      <div class="section-head quote-head" style="grid-template-columns: 1fr; text-align: center;">
        <div>
          <p class="eyebrow">News & Insights</p>
          <h2>Latest from JT Accountancy</h2>
          <p style="max-width: 800px; margin: 20px auto 0;">We're constantly keeping up-to-date with the latest tax and accountancy news, monitoring latest technology and of course getting involved with all things Hull!</p>
        </div>
      </div>
      ${blogCards()}
      <div class="section-actions review-actions">
        <a class="button secondary" href="/blog/"><i class="fa-solid fa-newspaper" aria-hidden="true"></i> View all articles</a>
      </div>
    </div>
  </section>
  ${faqSection()}
  ${cta()}`
});

const teamPage = layout({
  title: "Meet the Team | JT Accountancy Hull",
  description: "Meet Jordan Taylor and the JT Accountancy team in Hull, the people who look after the accounts, tax returns and deadlines for our clients.",
  pathName: "/team/",
  pageType: "AboutPage",
  schema: [
    breadcrumbSchema([{ label: "About", href: "/about/" }, { label: "Meet the team", href: "/team/" }]),
    ...teamMembers.filter((member) => member.slug !== "jordan-taylor").map((member) => ({
      "@type": "Person",
      name: member.name,
      image: `${siteUrl}/assets/img/team-${member.slug}-1200.webp`,
      worksFor: { "@id": `${siteUrl}/#business` },
      url: `${siteUrl}/team/`
    }))
  ],
  body: `${pageHero({
    eyebrow: "Our team",
    title: "Meet the JT Accountancy team.",
    summary: "Jordan Taylor founded JT Accountancy in 2022 and has built a team of eight in Hull. Here are the people you will speak to when you call, email or pop in to the office.",
    breadcrumbs: [{ label: "About", href: "/about/" }, { label: "Meet the team" }],
    fact: { title: "Friendly, local and easy to reach", text: "Call the Bond Street office or send us a message and one of the team will get back to you.", cta: "Get in touch" }
  })}
  <section class="section">
    <div class="section-inner">
      ${teamGrid()}
    </div>
  </section>
  <section class="section alt">
    <div class="section-inner split">
      <div class="prose">
        <p class="eyebrow">How we work</p>
        <h2>One team, one point of contact for your questions.</h2>
        <p>Clients deal directly with Jordan and the team, so you get accurate work, clear replies and no last-minute rush around deadlines. Read more <a href="/about/">about JT Accountancy</a> or see the <a href="/services/">services we offer</a>.</p>
        <div class="section-actions"><a class="button" href="/contact/">Book a free initial chat</a></div>
      </div>
      <div class="portrait"><img src="/assets/jt-bond-street-team.jpeg" alt="JT Accountancy team outside the Bond Street office in Hull"${imageAttrs("/assets/jt-bond-street-team.jpeg")} loading="lazy" decoding="async"></div>
    </div>
  </section>
  ${cta()}`
});

const about = layout({
  title: "About JT Accountancy | Jordan Taylor, Accountant in Hull",
  description: "Learn about JT Accountancy in Hull, run by Jordan Taylor and supporting small businesses, sole traders and personal tax clients.",
  pathName: "/about/",
  pageType: "AboutPage",
  schema: [breadcrumbSchema([{ label: "About", href: "/about/" }])],
  body: `${pageHero({
    eyebrow: "About",
    title: "A local accountant you can actually speak to.",
    summary: "JT Accountancy is run by Jordan Taylor in Hull, supporting small businesses, sole traders, landlords and personal tax clients with clear advice and reliable deadlines.",
    fact: { title: "Based in Hull", text: "Office on Bond Street, with remote support available when it is easier." }
  })}
  <section class="section">
    <div class="section-inner split">
      <div class="prose" id="jordan-taylor">
        <p class="eyebrow">The practice</p>
        <h2>Clear accounts, plain English replies and no deadline drama.</h2>
        <p>JT Accountancy was founded in June 2022 by Jordan Taylor, a local certified accountant with over a decade of experience in practice. The firm has grown into a team of 8, working with clients who want accurate accounts, straightforward tax advice and someone sensible to call when questions come up.</p>
        <p>The approach is simple: understand what you need, explain the next step, then keep the work moving. No mystery, no unnecessary jargon, and no leaving everything until the last minute.</p>
        <p><strong>Professional background:</strong> Jordan is a certified accountant with more than a decade of accountancy-practice experience. Tax guidance on this site is reviewed against official HMRC and GOV.UK information before publication. View <a href="${jordanLinkedInUrl}" target="_blank" rel="noopener">Jordan's professional profile</a> or verify <a href="${companiesHouseUrl}" target="_blank" rel="noopener">JT Accountancy Services Limited at Companies House</a>.</p>
        <div class="about-points">
          <div><strong>Direct</strong><span>Speak to Jordan and the team, not a faceless helpdesk.</span></div>
          <div><strong>Practical</strong><span>Advice is based around what needs doing now and what can wait.</span></div>
          <div><strong>Local</strong><span>Based on Bond Street in Hull, with remote support available.</span></div>
        </div>
        <h2>Who we work with</h2>
        <ul class="feature-list">
          <li><a href="/services/limited-company-accounts/">Limited company directors</a> who need accounts, Corporation Tax and practical planning.</li>
          <li><a href="/services/sole-trader-accounts/">Sole traders and freelancers</a> who want self assessment handled accurately.</li>
          <li>Partnerships that need joined-up accounts and tax return support.</li>
          <li>Small employers who want <a href="/services/payroll/">payroll</a> and pension admin handled reliably.</li>
          <li>Individuals with rental income, side income or other <a href="/services/personal-tax-returns/">self assessment</a> needs.</li>
        </ul>
      </div>
      <div class="portrait"><img src="/assets/jt-office-director.jpeg" alt="Jordan Taylor at the JT Accountancy office in Hull"${imageAttrs("/assets/jt-office-director.jpeg")} loading="lazy" decoding="async"></div>
    </div>
  </section>
  ${teamSection()}
  <section class="section alt">
    <div class="section-inner">
      <div class="section-head">
        <div>
          <p class="eyebrow">Bond Street office</p>
          <h2>A visible local practice in Hull.</h2>
        </div>
        <p>The office is located on Bond Street in Hull City Centre, providing easy access to clients from all over the city.</p>
      </div>
      <div class="office-feature">
        <div class="office-image">
          <img src="/assets/jt-bond-street-team.jpeg" alt="JT Accountancy team outside the Bond Street office in Hull"${imageAttrs("/assets/jt-bond-street-team.jpeg")} loading="lazy" decoding="async">
        </div>
        <div class="office-copy">
          <p class="eyebrow">Visit or work remotely</p>
          <h3>66 Bond Street, Hull</h3>
          <p>We welcome all our clients to pop in at a mutually convenient time for a catch up and a brew! Alternatively, call for quick questions or work remotely when that is easier.</p>
          <ul class="feature-list compact-list">
            <li>Office appointments available Monday to Friday.</li>
            <li>Support for accounts, tax returns, VAT, payroll and bookkeeping.</li>
            <li>Remote service available for clients across the UK.</li>
          </ul>
          <a class="text-link" href="/contact/">Contact JT Accountancy <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </div>
  </section>
  ${cta()}`
});

const servicesIndex = layout({
  title: "Business Accounting Services in Hull | JT Accountancy",
  description: "Business accounting services in Hull from JT Accountancy: company and sole trader accounts, bookkeeping, VAT, payroll, tax returns and tax planning.",
  pathName: "/services/",
  pageType: "CollectionPage",
  schema: [
    {
      "@type": "ItemList",
      name: "JT Accountancy services",
      itemListElement: services.map((service, index) => ({ "@type": "ListItem", position: index + 1, name: service.title, url: url(`/services/${service.slug}/`) }))
    },
    breadcrumbSchema([{ label: "Services", href: "/services/" }])
  ],
  body: `${pageHero({
    eyebrow: "Services",
    title: "Business accounting services in Hull",
    summary: "Accounts, tax and payroll support without the fuss. Choose the service you need now, or speak to Jordan if you are not sure where to start. JT Accountancy helps with annual accounts, tax returns, bookkeeping, VAT and payroll.",
    fact: { title: "Start where you are", text: "Bring the records you have. Jordan will explain what is missing and what needs doing first." }
  })}
  <section class="section services-intro">
    <div class="section-inner">
      ${serviceSummaryStrip()}
    </div>
  </section>
  <section class="section">
    <div class="section-inner">
      <div class="section-head compact-head">
        <div>
          <p class="eyebrow">What we handle</p>
          <h2>Core services.</h2>
        </div>
        <p>Most clients start with accounts or tax returns, then add bookkeeping, VAT, payroll or planning as the business grows.</p>
      </div>
      ${serviceCards()}
    </div>
  </section>
  <section class="section">
    <div class="section-inner">
      <div class="section-head compact-head">
        <div>
          <p class="eyebrow">Where to start</p>
          <h2>Which business accounting service do you need?</h2>
        </div>
        <p>It depends on how your business is set up and what is coming up next. If you are unsure, <a href="/contact/">book a free initial chat</a> and Jordan will point you to the right place.</p>
      </div>
      <div class="grid cards-3">
        <article class="card">
          <h3>Starting out</h3>
          <p>New sole traders and new companies usually need <a href="/services/sole-trader-accounts/">sole trader accounts</a> or <a href="/services/company-formations/">company formation</a>, plus simple <a href="/services/bookkeeping/">bookkeeping</a> from day one. Our guides on <a href="/blog/register-as-self-employed-uk/">registering as self-employed</a> and a <a href="/blog/limited-company-formation-checklist-hull/">new company checklist</a> cover the first steps.</p>
        </article>
        <article class="card">
          <h3>Running a limited company</h3>
          <p><a href="/services/limited-company-accounts/">Limited company accounts</a> and <a href="/services/company-tax-returns/">company tax returns</a> cover the year end. Many directors add <a href="/services/payroll/">payroll</a> and <a href="/services/tax-planning/">tax planning</a>, and our guide to <a href="/blog/director-salary-and-dividends/">director salary and dividends</a> explains the choice.</p>
        </article>
        <article class="card">
          <h3>Growing or on site</h3>
          <p><a href="/services/management-accounts/">Management accounts</a> show how the business is doing during the year, and <a href="/services/vat-returns/">VAT returns</a> keep a registered business on track. Contractors in construction can use our <a href="/services/cis-returns/">CIS returns</a> service. See <a href="/blog/hull-accounting/">our year-round accounting plan</a> for what to do and when.</p>
        </article>
      </div>
    </div>
  </section>
  ${cta()}`
});

const locationsIndex = layout({
  title: "Accountants in Hull and East Yorkshire | JT Accountancy",
  description: "JT Accountancy supports clients in Hull, Kirk Ella, Beverley, Cottingham, Hessle and East Yorkshire with accounting and tax services.",
  pathName: "/locations/",
  pageType: "CollectionPage",
  schema: [
    {
      "@type": "ItemList",
      name: "Areas served by JT Accountancy",
      itemListElement: [
        ...locations.map((location) => ({ name: location.title, url: url(`/locations/${location.slug}/`) })),
        ...areaServicePairs.map((pair) => ({ name: `${pair.service.title} in ${pair.area.place}`, url: url(pair.path) }))
      ].map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item }))
    },
    breadcrumbSchema([{ label: "Locations", href: "/locations/" }])
  ],
  body: `${pageHero({
    eyebrow: "Locations",
    title: "Accountants across Hull and East Yorkshire.",
    summary: "JT Accountancy works from Hull with local businesses, sole traders, landlords and individuals across East Yorkshire.",
    fact: { title: "Hull office", text: "Meet at Bond Street, call the office or send records remotely." }
  })}
  <section class="section">
    <div class="section-inner">
      ${locationCards()}
    </div>
  </section>
  <section class="section alt">
    <div class="section-inner">
      <div class="section-head">
        <div>
          <p class="eyebrow">Services by area</p>
          <h2>Local pages for the work you need.</h2>
        </div>
        <p>Pick your area to see how each service works for clients there, from accounts and tax returns to bookkeeping, VAT and payroll.</p>
      </div>
      <div class="grid area-service-grid">
        ${pageAreas.map((areaSlug) => { const area = locations.find((item) => item.slug === areaSlug); return `<div class="card area-service-card">
          <h3><a class="card-title-link" href="/locations/${area.slug}/">${esc(area.place)}</a></h3>
          <nav class="mini-nav" aria-label="Services in ${esc(area.place)}">
            ${areaServicePairs.filter((pair) => pair.area.slug === area.slug).map((pair) => `<a href="${pair.path}">${esc(pair.service.title)}</a>`).join("")}
          </nav>
        </div>`; }).join("")}
      </div>
    </div>
  </section>
  ${cta()}`
});

const blogIndex = layout({
  title: "Accountancy Blog | JT Accountancy Hull",
  description: "Read practical accountancy, tax, payroll and bookkeeping articles from JT Accountancy for small businesses and individuals in Hull.",
  pathName: "/blog/",
  pageType: "CollectionPage",
  schema: [breadcrumbSchema([{ label: "Blog", href: "/blog/" }])],
  body: `${pageHero({
    eyebrow: "Blog",
    title: "Useful notes on tax, accounts and business admin.",
    summary: "Short, practical articles from JT Accountancy for small businesses, directors, sole traders and personal tax clients.",
    fact: { title: "A quick note", text: "These articles are general guidance. Ask Jordan before making tax or payroll decisions." }
  })}
  <section class="section blog-index-section">
    <div class="section-inner">
      <div class="section-head compact-head">
        <div>
          <p class="eyebrow">Latest articles</p>
          <h2>Plain English guidance.</h2>
        </div>
        <p>No filler. Just useful answers to the questions clients ask around accounts, tax returns, payroll and planning.</p>
      </div>
      ${blogCards(blogPosts.length)}
    </div>
  </section>
  ${cta()}`
});

const contact = layout({
  title: "Contact JT Accountancy | Accountant in Hull",
  description: "Contact JT Accountancy in Hull to discuss accounts, tax returns, VAT, payroll, bookkeeping or practical support for your business.",
  pathName: "/contact/",
  pageType: "ContactPage",
  schema: [breadcrumbSchema([{ label: "Contact", href: "/contact/" }])],
  body: `${contactHero()}
  <section class="section alt contact-main-section">
    <div class="section-inner contact-grid">
      <div class="card">
        <div class="contact-photo"><img src="/assets/jt-phone-call.jpeg" alt="JT Accountancy team member speaking with a client by phone"${imageAttrs("/assets/jt-phone-call.jpeg")} loading="lazy" decoding="async"></div>
        <p class="eyebrow">Send a message</p>
        <h2>Tell us what you need help with.</h2>
        <p>Share what you need help with, whether it is a tax return, limited company accounts, payroll, VAT, bookkeeping or a new business setup.</p>
        <ul class="check-list">
          <li>Your deadline, if you know it</li>
          <li>The service you need help with</li>
          <li>Whether your records are already prepared</li>
        </ul>
      </div>
      <form class="card form" action="https://api.web3forms.com/submit" method="POST">
        <h2>Enquiry form</h2>
        <input type="hidden" name="access_key" value="bb006b3c-616a-4761-9f1c-db830e94fe39">
        <input type="hidden" name="subject" value="New Enquiry from JT Accountancy">
        <input type="hidden" name="from_name" value="JT Accountancy Website">
        <label>Name <input name="name" autocomplete="name" required></label>
        <label>Email <input type="email" name="email" autocomplete="email" required></label>
        <label>Service <select name="service">${services.map((service) => `<option>${esc(service.title)}</option>`).join("")}</select></label>
        <label>Message <textarea name="message" required></textarea></label>
        <p class="form-note">We'll only use these details to reply to your enquiry. Our form provider, Web3Forms, passes your message to us by email. See our <a href="/privacy/">privacy policy</a> for how we handle your information.</p>
        <button class="button" type="submit"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Send enquiry</button>
      </form>
    </div>
  </section>
  <section class="section">
    <div class="section-inner">
      <div class="section-head">
        <div>
          <p class="eyebrow">Find us</p>
          <h2>JT Accountancy on Bond Street.</h2>
        </div>
        <p>Visit the Hull office or use the map to plan your route to 66 Bond Street, Hull, HU1 3EN.</p>
      </div>
      <div class="hours-strip" aria-label="Opening hours">
        ${openingHours.map(([day, hours]) => `<div><i class="fa-regular fa-clock" aria-hidden="true"></i><strong>${day}</strong><span>${hours}</span></div>`).join("")}
      </div>
      <div class="map-embed">
        <iframe title="Google Map showing JT Accountancy Services Limited in Hull" src="${googleMapEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
      <div class="section-actions">
        <a class="button secondary" href="${googleMapsUrl}" target="_blank" rel="noopener"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Open in Google Maps</a>
      </div>
    </div>
  </section>`
});

function servicePage(service) {
  const relatedLinks = serviceInternalLinks[service.slug] || [];
  const relatedParagraph = relatedLinks.length
    ? `<p>This work often connects with ${inlineLinks(relatedLinks)}, depending on how your records, filings and tax position fit together.</p>`
    : "";
  const faq = serviceFaqs(service);
  const serviceReviews = pickReviews(services.indexOf(service));
  return layout({
    title: serviceSeoTitleBySlug[service.slug] || `${service.title} in Hull | JT Accountancy`,
    description: `${service.summary} Speak directly to JT Accountancy in Hull for clear advice and reliable deadline support.`,
    pathName: `/services/${service.slug}/`,
    socialImage: service.image,
    schema: [
      {
        "@type": "Service",
        "@id": `${siteUrl}/services/${service.slug}/#service`,
        name: service.title,
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: ["Hull", "East Yorkshire"],
        serviceType: service.title,
        description: service.summary,
        url: url(`/services/${service.slug}/`),
        offers: { "@type": "Offer", url: url("/contact/"), description: "Free initial consultation" }
      },
      faqSchema(faq),
      ...reviewSchema(serviceReviews),
      breadcrumbSchema([{ label: "Services", href: "/services/" }, { label: service.title, href: `/services/${service.slug}/` }])
    ],
    body: `${pageHero({
      eyebrow: "Service",
      title: serviceH1BySlug[service.slug] || service.title,
      summary: service.summary,
      fact: { title: "Ideal for", text: service.audience },
      breadcrumbs: [{ label: "Services", href: "/services/" }, { label: service.title }]
    })}
    <section class="section service-page-section">
      <div class="section-inner content-grid service-layout">
        <article class="prose service-detail">
          <div class="service-intro-panel">
            <p class="eyebrow">How it works</p>
            <h2>Clear support from first record to final filing.</h2>
            <div class="service-intro-copy">
              <p>JT Accountancy provides ${esc(serviceH1BySlug[service.slug] ? lowerTitle(serviceH1BySlug[service.slug]) : lowerTitle(service.title))} in Hull and across East Yorkshire. ${esc(service.audience)} Jordan will confirm what is needed, check the figures and keep you updated before anything is filed.</p>
              <p>${esc(service.title)} work is available for clients in <a href="/locations/accountants-hull/">Hull</a> and across <a href="/locations/accountants-east-yorkshire/">East Yorkshire</a>, with remote working available when it suits better.</p>
              <p>Most clients want the same thing: tidy records, no missed dates and a straight answer when they ask a question.</p>
              ${relatedParagraph}
            </div>
          </div>
          <div class="service-includes-panel">
            <div>
              <p class="eyebrow">Included</p>
              <h2>What JT Accountancy can handle.</h2>
            </div>
            <ul class="feature-list">${service.includes.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
          </div>
          <div class="service-proof-panel">
            <p class="eyebrow">Why clients choose JT</p>
            <h2>Reliable deadlines, direct contact and plain English answers.</h2>
            <p>You work directly with Jordan Taylor and the team. Deadlines are tracked, questions are answered and the work is explained in normal language.</p>
          </div>
          ${serviceNextSteps(service)}${serviceGuides(service)}
          <div class="service-faq">
            <h2>Common questions</h2>
            <div class="faq-list">
              ${faq.map(([q, a], index) => `<details${index === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
            </div>
          </div>
        </article>
        <aside class="sidebar service-sidebar">
          <div class="fact-box service-contact-card">
            <h2>Need help?</h2>
            <p>Call ${phone} or send a message to arrange a free initial consultation.</p>
            <a class="button" href="/contact/"><i class="fa-regular fa-calendar-check" aria-hidden="true"></i> Contact JT Accountancy</a>
            <a class="text-link" href="tel:${phone.replaceAll(" ", "")}"><i class="fa-solid fa-phone" aria-hidden="true"></i> ${phone}</a>
          </div>
          ${areaServicePairs.some((pair) => pair.service.slug === service.slug) ? `<nav class="card mini-nav" aria-label="${esc(service.title)} by area">
            <h3>${esc(service.title)} by area</h3>
            ${areaServicePairs.filter((pair) => pair.service.slug === service.slug).map((pair) => `<a href="${pair.path}">${esc(pair.area.place)}</a>`).join("")}
          </nav>` : ""}
          <nav class="card mini-nav" aria-label="Other services">
            <h3>Related services</h3>
            ${services.filter((item) => item.slug !== service.slug).slice(0, 6).map((item) => `<a href="/services/${item.slug}/">${esc(item.title)}</a>`).join("")}
          </nav>
        </aside>
      </div>
    </section>
    ${reviewsBlock(serviceReviews, { heading: "What clients say about working with us." })}
    ${cta()}`
  });
}

function blogPage(post) {
  const relatedServices = blogRelatedServices[post.slug] || [["Tax planning", "/services/tax-planning/"], ["Personal tax returns", "/services/personal-tax-returns/"]];
  return layout({
    title: `${post.seoTitle || post.title} | JT Accountancy`,
    description: `${post.summary} Read practical tax and accountancy guidance from JT Accountancy in Hull.`,
    pathName: `/blog/${post.slug}/`,
    socialImage: post.image || siteImage,
    socialType: "article",
    schema: [{
      "@type": "BlogPosting",
      "@id": `${siteUrl}/blog/${post.slug}/#article`,
      headline: post.title,
      description: post.summary,
      datePublished: post.date,
      dateModified: post.modified || post.date,
      mainEntityOfPage: url(`/blog/${post.slug}/`),
      author: { "@id": jordan["@id"] },
      publisher: {
        "@type": "Organization",
        "@id": `${siteUrl}/#publisher`,
        name: "JT Accountancy",
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/assets/logo.webp`
        }
      },
      ...(post.image ? { image: absoluteImage(post.image) } : {})
    }, breadcrumbSchema([{ label: "Blog", href: "/blog/" }, { label: post.title, href: `/blog/${post.slug}/` }])],
    body: `${pageHero({
      eyebrow: post.category,
      title: post.title,
      summary: post.summary,
      fact: post.fact,
      breadcrumbs: [{ label: "Blog", href: "/blog/" }, { label: post.title }]
    })}
    <section class="section">
      <div class="section-inner content-grid">
        <article class="prose blog-post">
          <div class="article-byline">
            <p><strong>Written by <a href="/about/#jordan-taylor">Jordan Taylor</a></strong>, founder and accountant at JT Accountancy with more than a decade of experience in practice.</p>
            <p>Published <time datetime="${post.date}">${post.date}</time> · Reviewed <time datetime="${post.modified || post.date}">${post.modified || post.date}</time></p>
          </div>
          ${post.body}
          <div class="card source-note">
            <h3>Related accountancy help</h3>
            ${relatedServices.map(([label, href]) => `<a class="text-link" href="${href}">${esc(label)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`).join("")}
            <a class="text-link" href="/">Hull accountant: JT Accountancy <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
            <a class="text-link" href="/locations/accountants-hull/">Accountants in Hull <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div class="card source-note">
            <h3>Useful sources</h3>
            <p>${esc(post.sources.text)}</p>
            ${post.sources.links.map((link) => `<a class="text-link" href="${link.href}" target="_blank" rel="noopener">${esc(link.label)} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`).join("")}
          </div>
          <div class="card source-note">
            <h3>How this guidance is prepared</h3>
            <p>JT Accountancy reviews tax articles against current official guidance and records the latest review date above. Articles provide general information, not advice for an individual tax position.</p>
          </div>
        </article>
        <aside class="sidebar">
          <div class="fact-box">
            <h2>${esc(post.sidebar.title)}</h2>
            <p>${esc(post.sidebar.text)}</p>
            <a class="button" href="/contact/"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i> ${esc(post.sidebar.button)}</a>
          </div>
          <nav class="card mini-nav" aria-label="More articles">
            <h3>More from the blog</h3>
            ${blogPosts.filter((item) => item.slug !== post.slug).map((item) => `<a href="/blog/${item.slug}/">${esc(item.title)}</a>`).join("") || `<a href="/services/tax-planning/">Tax Planning</a><a href="/services/payroll/">Payroll</a>`}
          </nav>
        </aside>
      </div>
    </section>
    ${cta()}`
  });
}

function locationPage(location) {
  const place = esc(location.place);
  const seoTitle = location.seoTitle || `Accountants in ${location.place}`;
  const locationReviews = pickReviews(locations.indexOf(location) * 2 + 1);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${location.place}, UK`)}&destination=${encodeURIComponent(address)}`;
  return layout({
    title: `${seoTitle} | JT Accountancy`,
    description: `${location.summary} Speak directly to JT Accountancy's Hull team for clear advice and reliable deadline support.`,
    pathName: `/locations/${location.slug}/`,
    schema: [
      localBusinessSchema(location),
      faqSchema([location.localFaq]),
      ...reviewSchema(locationReviews),
      breadcrumbSchema([{ label: "Locations", href: "/locations/" }, { label: location.title, href: `/locations/${location.slug}/` }])
    ],
    body: `${pageHero({
      eyebrow: "Location",
      title: location.title,
      summary: location.summary,
      fact: { title: "Local service area", text: `Accountancy support for clients in ${location.place} and nearby areas.` },
      breadcrumbs: [{ label: "Locations", href: "/locations/" }, { label: location.title }]
    })}
    <section class="section">
      <div class="section-inner content-grid">
        <article class="prose">
          <h2>Accountancy support in ${esc(location.place)}</h2>
          <p>${esc(location.angle)}</p>
          ${location.slug === "accountants-hull" ? `<p>For an overview of everything we do, see our <a href="/">accountants in Hull</a> home page.</p>` : ""}
          ${locationContext[location.slug].map((text) => `<p>${esc(text)}</p>`).join("")}
          <p>Services include <a href="/services/limited-company-accounts/">limited company accounts in ${place}</a>, <a href="/services/sole-trader-accounts/">sole trader accounts in ${place}</a>, <a href="/services/personal-tax-returns/">personal tax returns in ${place}</a>, <a href="/services/vat-returns/">VAT returns in ${place}</a>, <a href="/services/payroll/">payroll support in ${place}</a>, <a href="/services/bookkeeping/">bookkeeping in ${place}</a>, partnership accounts, CIS returns and tax planning.</p>
          <h2>Services available locally</h2>
          ${localServiceLinks(location.place, location.slug)}
          <ul class="feature-list">${locationServiceSlugs.map((slug) => services.find((item) => item.slug === slug)).map((service) => `<li><a href="/services/${service.slug}/">${esc(service.title)}</a> - ${esc(service.summary)}</li>`).join("")}</ul>
          <h2>Working with clients in ${esc(location.place)}</h2>
          <ul class="feature-list">${location.localDetails.map((detail) => `<li>${esc(detail)}</li>`).join("")}</ul>
          <h2>A clear process</h2>
          <p>Start by calling or emailing Jordan with the basics. JT Accountancy will confirm what records are needed and how the work can be handled.</p>
          <div class="service-faq">
            <h2>${esc(location.localFaq[0])}</h2>
            <p>${esc(location.localFaq[1])}</p>
          </div>
        </article>
        <aside class="sidebar">
          <div class="fact-box">
            <h2>Based near ${esc(location.place)}</h2>
            <p>${address}</p>
            <a class="button" href="/contact/"><i class="fa-regular fa-calendar-check" aria-hidden="true"></i> Arrange a consultation</a>
            <a class="text-link" href="${directionsUrl}" target="_blank" rel="noopener"><i class="fa-solid fa-route" aria-hidden="true"></i> Directions from ${place}</a>
          </div>
          <div class="map-embed sidebar-map"><iframe title="JT Accountancy office on Bond Street, Hull" src="${googleMapEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
          <nav class="card mini-nav" aria-label="Nearby locations">
            <h3>Nearby areas</h3>
            ${locationNearby[location.slug].map((slug) => locations.find((item) => item.slug === slug)).map((item) => `<a href="/locations/${item.slug}/">${esc(item.place)}</a>`).join("")}
            <a href="/locations/">All service areas</a>
          </nav>
        </aside>
      </div>
    </section>
    ${reviewsBlock(locationReviews, { heading: `Trusted by clients across ${location.place === "East Yorkshire" ? "East Yorkshire" : "Hull and East Yorkshire"}.` })}
    ${cta()}`
  });
}

// Area + service landing pages (data in scripts/area-service-data.mjs).
function areaServicePage(pair) {
  const { area, service, copy, path: pathName } = pair;
  const place = esc(area.place);
  const title = `${service.title} in ${area.place}`;
  const areaIndex = pageAreas.indexOf(area.slug);
  const allFaqs = serviceFaqs(service);
  const serviceIndex = pageServices.findIndex((entry) => entry.slug === service.slug);
  const faqs = [...copy.faqs, allFaqs[(areaIndex + serviceIndex) % allFaqs.length]];
  if (serviceIndex % 3 === 0) faqs.push(area.localFaq);
  const details = [area.localDetails[serviceIndex % 3], area.localDetails[(serviceIndex + 1) % 3]];
  const reviews = pickReviews(areaServicePairs.indexOf(pair) + 2);
  const sameArea = areaServicePairs.filter((item) => item.area.slug === area.slug && item.service.slug !== service.slug);
  const sameService = areaServicePairs.filter((item) => item.service.slug === service.slug && item.area.slug !== area.slug);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${area.place}, UK`)}&destination=${encodeURIComponent(address)}`;
  return {
    file: `${pathName}index.html`,
    html: layout({
      title: `${title} | JT Accountancy`,
      description: `${copy.summary} ${copy.detail}`,
      pathName,
      socialImage: service.image,
      schema: [
        {
          "@type": "Service",
          "@id": `${url(pathName)}#service`,
          name: title,
          serviceType: service.title,
          provider: { "@id": `${siteUrl}/#business` },
          areaServed: { "@type": "Place", name: area.place, geo: { "@type": "GeoCoordinates", latitude: locationGeo[area.slug][0], longitude: locationGeo[area.slug][1] } },
          description: `${copy.summary} ${copy.detail}`,
          url: url(pathName),
          isRelatedTo: { "@id": `${siteUrl}/services/${service.slug}/#service` }
        },
        faqSchema(faqs),
        ...reviewSchema(reviews),
        breadcrumbSchema([
          { label: "Locations", href: "/locations/" },
          { label: area.title, href: `/locations/${area.slug}/` },
          { label: title, href: pathName }
        ])
      ],
      body: `${pageHero({
        eyebrow: "Local service",
        title: service.slug === "payroll" ? `Payroll services in ${area.place}` : title,
        summary: copy.summary,
        fact: { title: `${service.title} support`, text: `Based at 66 Bond Street in Hull, with remote working available for clients in ${area.place}.` },
        breadcrumbs: [{ label: "Locations", href: "/locations/" }, { label: area.title, href: `/locations/${area.slug}/` }, { label: title }]
      })}
      <section class="section">
        <div class="section-inner content-grid">
          <article class="prose">
            <h2>${esc(service.title)} for clients in ${place}</h2>
            <p>${esc(copy.summary)} ${esc(copy.detail)}</p>
            <p>${esc(service.audience)} Our <a href="/services/${service.slug}/">${esc(lowerTitle(service.title))} service</a> works the same way wherever you are based, so you get the same checks and the same direct contact with Jordan.</p>
            <h2>What matters most for ${place} clients</h2>
            <p>${esc(copy.focus)}</p>
            <h2>Who this suits in ${place}</h2>
            <p>${esc(copy.suits)}</p>
            <h2>Worth knowing</h2>
            <ul class="check-list">${copy.points.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
            <p class="small-print">Dates and figures checked against GOV.UK in ${esc(factsCheckedLabel)} for the 2026 to 2027 tax year. Rules change, so ask about your own position before relying on them.</p>
            <h2>What is included</h2>
            <ul class="feature-list">${service.includes.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
            <h2>Getting started from ${place}</h2>
            <p>${esc(copy.start)}</p>
            <h3>Have these ready</h3>
            <ul class="check-list">${copy.ready.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
            <h2>Working with clients in ${place}</h2>
            <ul class="feature-list">${details.map((detail) => `<li>${esc(detail)}</li>`).join("")}</ul>
            <h2>Questions about ${esc(lowerTitle(service.title))} in ${place}</h2>
            <div class="faq-list">
              ${faqs.map(([q, a], index) => `<details${index === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
            </div>
            <h2>More for ${place}</h2>
            <p>See the main <a href="/locations/${area.slug}/">accountants in ${place}</a> page, or the full <a href="/services/${service.slug}/">${esc(lowerTitle(service.title))}</a> service.</p>
          </article>
          <aside class="sidebar">
            <div class="fact-box">
              <h2>Based near ${place}</h2>
              <p>${address}</p>
              <a class="button" href="/contact/"><i class="fa-regular fa-calendar-check" aria-hidden="true"></i> Arrange a consultation</a>
              <a class="text-link" href="${directionsUrl}" target="_blank" rel="noopener"><i class="fa-solid fa-route" aria-hidden="true"></i> Directions from ${place}</a>
            </div>
            <nav class="card mini-nav" aria-label="Other services in ${place}">
              <h3>Other services in ${place}</h3>
              ${sameArea.map((item) => `<a href="${item.path}">${esc(item.service.title)}</a>`).join("")}
            </nav>
            <nav class="card mini-nav" aria-label="${esc(service.title)} in nearby areas">
              <h3>${esc(service.title)} nearby</h3>
              ${sameService.map((item) => `<a href="${item.path}">${esc(item.area.place)}</a>`).join("")}
            </nav>
          </aside>
        </div>
      </section>
      ${reviewsBlock(reviews, { heading: `Trusted by clients across Hull and East Yorkshire.` })}
      ${cta()}`
    })
  };
}

const privacyUpdated = "21 December 2026";

const privacyPage = layout({
  title: "Privacy Policy | JT Accountancy Hull",
  description: "How JT Accountancy Services Limited collects, uses and protects personal information from website visitors and enquiries, including cookies and your rights.",
  pathName: "/privacy/",
  schema: [breadcrumbSchema([{ label: "Privacy policy", href: "/privacy/" }])],
  body: `${pageHero({
    eyebrow: "Privacy policy",
    breadcrumbs: [{ label: "Privacy policy" }],
    title: "How we look after your information.",
    summary: "This policy explains what personal information we collect through this website and when you get in touch, why we need it, who we share it with and the choices you have.",
    fact: { title: "Questions about your data?", text: `Email ${email} or write to us at ${address}.`, cta: "Contact us" }
  })}
  <section class="section">
    <div class="section-inner">
      <article class="prose privacy-prose">
        <p class="muted">Last updated ${privacyUpdated}.</p>

        <h2 id="who-we-are">Who we are</h2>
        <p>This website is run by JT Accountancy Services Limited, a company registered in England and Wales (company number <a href="${companiesHouseUrl}" target="_blank" rel="noopener">${companyNumber}</a>), trading as JT Accountancy. Our office is at ${address}.</p>
        <p>We are the controller of the personal information described in this policy. That means we decide how and why it is used and we are responsible for looking after it under UK data protection law, including the UK GDPR and the Data Protection Act 2018.</p>

        <h2 id="what-we-collect">What we collect</h2>
        <h3>When you contact us</h3>
        <p>If you use our enquiry form, we collect your name, email address, the service you are interested in and your message. If you phone or email us, we keep the details you give us, such as your name, phone number, email address and what you need help with.</p>
        <p>When you send the enquiry form, our form provider also records some technical details about the submission, such as your IP address, browser type, the time you sent it and the page you sent it from. This helps protect the form from spam and misuse.</p>
        <h3>When you browse the site</h3>
        <p>If you accept analytics cookies, Google Analytics collects information about how you use the site, such as the pages you visit, how long you stay, how you arrived, your approximate location (town or region, not your exact address) and the type of device and browser you use. We do not use this to identify you.</p>
        <p>Our hosting provider, Cloudflare, processes basic technical information such as IP addresses to deliver the site and protect it from attacks.</p>
        <p>Please do not send sensitive personal information, such as health details, or copies of identity documents through the enquiry form. If we need anything like that, we will tell you how to send it safely.</p>

        <h2 id="how-we-use-it">How we use your information</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>What we do</th><th>Lawful basis</th></tr></thead>
            <tbody>
              <tr><td>Reply to your enquiry, arrange a consultation and give you a quote</td><td>Our legitimate interests in responding to people who contact us, and taking steps at your request before entering into a contract</td></tr>
              <tr><td>Keep a record of our correspondence with you</td><td>Our legitimate interests in running our business and dealing with any questions or complaints</td></tr>
              <tr><td>Protect the website and enquiry form from spam and attacks</td><td>Our legitimate interests in keeping our systems secure</td></tr>
              <tr><td>Measure how the website is used so we can improve it</td><td>Your consent, which you give by accepting analytics cookies and can withdraw at any time</td></tr>
            </tbody>
          </table>
        </div>
        <p>We do not sell your information, and we do not use it for automated decision-making. We will not add you to a marketing list because you sent an enquiry.</p>
        <p>If you become a client, we will need further information to provide our services and meet our legal duties, such as anti-money laundering checks. We will explain how we handle that information when we take you on.</p>

        <h2 id="sharing">Who we share it with</h2>
        <p>We only share your information with organisations that help us run the website and our business, and only as much as they need:</p>
        <ul class="feature-list">
          <li><strong>Web3Forms</strong> receives enquiry form submissions and passes them to our inbox. It stores submissions on servers in the United States.</li>
          <li><strong>Google</strong> provides Google Analytics, but only if you accept analytics cookies. The map on our contact page is also provided by Google Maps, which may collect information when you view or use it.</li>
          <li><strong>Cloudflare</strong> hosts the website and protects it from attacks.</li>
          <li>Our <strong>email and IT providers</strong>, who store the messages and records we keep.</li>
        </ul>
        <p>We may also share information where the law requires it, for example with HMRC, regulators or law enforcement.</p>

        <h2 id="international-transfers">Transfers outside the UK</h2>
        <p>Some of the providers above, including Web3Forms and Google, process information outside the UK, mainly in the United States. Where that happens, the transfer is protected by safeguards recognised under UK data protection law, such as the UK Extension to the EU-US Data Privacy Framework or the UK's International Data Transfer Agreement.</p>

        <h2 id="how-long">How long we keep it</h2>
        <ul class="feature-list">
          <li><strong>Enquiries that do not lead to work:</strong> we delete them within 12 months of our last contact with you.</li>
          <li><strong>Enquiries that lead to work:</strong> they become part of your client file and are kept for as long as our professional and legal obligations require. We will explain this when you become a client.</li>
          <li><strong>Google Analytics data:</strong> kept by Google for no more than 14 months.</li>
        </ul>

        <h2 id="cookies">Cookies</h2>
        <p>Cookies are small files that a website saves on your device. We only use analytics cookies if you choose to accept them. If you reject them, or ignore the banner, Google Analytics does not load at all.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Expires</th></tr></thead>
            <tbody>
              <tr><td><code>_ga</code></td><td>Google Analytics</td><td>Tells one visitor apart from another so we can count visits. Only set if you accept.</td><td>2 years</td></tr>
              <tr><td><code>_ga_${gaMeasurementId.replace("G-", "")}</code></td><td>Google Analytics</td><td>Keeps track of your visit to this site. Only set if you accept.</td><td>2 years</td></tr>
            </tbody>
          </table>
        </div>
        <p>We remember your cookie choice using your browser's local storage (not a cookie) under the name <code>${consentStorageKey}</code>. It stays on your device and we ask again after 12 months.</p>
        <p>The Google Map on our contact page is provided by Google and may set its own cookies when you view or use it. You can avoid this by using the address and directions links instead, or by blocking third-party cookies in your browser.</p>
        <p>You can change your mind at any time: <button class="text-button" type="button" data-cookie-settings>change your cookie settings</button>. You can also delete or block cookies in your browser settings.</p>

        <h2 id="your-rights">Your rights</h2>
        <p>Under UK data protection law you have the right to:</p>
        <ul class="feature-list">
          <li>ask for a copy of the personal information we hold about you</li>
          <li>ask us to correct information that is wrong or incomplete</li>
          <li>ask us to delete your information</li>
          <li>ask us to limit how we use your information</li>
          <li>object to us using your information on the basis of our legitimate interests</li>
          <li>ask us to transfer information you gave us to another organisation</li>
          <li>withdraw your consent at any time, where we rely on it</li>
        </ul>
        <p>Some of these rights depend on the circumstances. For example, we may need to keep records of client work for legal reasons. To use any of these rights, email <a href="mailto:${email}">${email}</a> or write to us at ${address}. There is normally no charge, and we will reply within one month.</p>

        <h2 id="complaints">Complaints</h2>
        <p>If you are unhappy with how we have handled your information, please tell us first so we can try to put it right. You also have the right to complain to the Information Commissioner's Office (ICO), the UK data protection regulator, at <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">ico.org.uk/make-a-complaint</a> or on 0303 123 1113.</p>

        <h2 id="changes">Changes to this policy</h2>
        <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>
      </article>
    </div>
  </section>`
});

const notFoundPage = layout({
  title: "Page not found | JT Accountancy Hull",
  description: "The page you were looking for could not be found. Find JT Accountancy's services, blog and contact details here.",
  pathName: "/404.html",
  robots: "noindex,follow",
  canonical: false,
  body: `<section class="page-hero not-found-hero">
    <div class="section-inner">
      <div class="page-hero-copy">
        <p class="eyebrow">Error 404</p>
        <h1>Sorry, we can't find that page.</h1>
        <p class="page-summary">It may have moved, or the link may be out of date. Try one of the pages below, or get in touch and we will point you in the right direction.</p>
        <div class="section-actions">
          <a class="button" href="/"><i class="fa-solid fa-house" aria-hidden="true"></i> Go to the homepage</a>
          <a class="button secondary" href="/contact/"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Contact us</a>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="section-inner">
      <div class="section-head compact-head">
        <div>
          <p class="eyebrow">Popular pages</p>
          <h2>Our services.</h2>
        </div>
        <p>Accounts, tax returns, payroll and bookkeeping for small businesses, sole traders and individuals in Hull and East Yorkshire.</p>
      </div>
      ${serviceCards(services.slice(0, 6))}
      <div class="section-actions">
        <a class="button secondary" href="/services/">All services</a>
        <a class="button secondary" href="/blog/">Read the blog</a>
      </div>
    </div>
  </section>
  ${cta()}`
});

const pages = [
  ["/index.html", home],
  ["/about/index.html", about],
  ["/team/index.html", teamPage],
  ["/services/index.html", servicesIndex],
  ["/locations/index.html", locationsIndex],
  ["/blog/index.html", blogIndex],
  ["/contact/index.html", contact],
  ["/privacy/index.html", privacyPage],
  ...services.map((service) => [`/services/${service.slug}/index.html`, servicePage(service)]),
  ...locations.map((location) => [`/locations/${location.slug}/index.html`, locationPage(location)]),
  ...areaServicePairs.map((pair) => { const page = areaServicePage(pair); return [page.file, page.html]; }),
  ...blogPosts.map((post) => [`/blog/${post.slug}/index.html`, blogPage(post)])
];

await Promise.all([
  rm(path.join(root, "about"), { recursive: true, force: true }),
  rm(path.join(root, "team"), { recursive: true, force: true }),
  rm(path.join(root, "services"), { recursive: true, force: true }),
  rm(path.join(root, "locations"), { recursive: true, force: true }),
  rm(path.join(root, "blog"), { recursive: true, force: true }),
  rm(path.join(root, "contact"), { recursive: true, force: true }),
  rm(path.join(root, "privacy"), { recursive: true, force: true })
]);

for (const [file, content] of pages) {
  const fullPath = path.join(root, file);
  await mkdir(path.dirname(fullPath), { recursive: true });
  await writeFile(fullPath, content);
}

// Served by Cloudflare for unknown URLs (assets.not_found_handling in wrangler.jsonc). Not in the sitemap.
await writeFile(path.join(root, "404.html"), notFoundPage);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([file]) => {
  const pathName = file.replace(/index\.html$/, "");
  const post = blogPosts.find((item) => pathName === `/blog/${item.slug}/`);
  const lastModified = post ? post.modified || post.date : areaServicePairs.some((pair) => pair.path === pathName) ? areaServiceUpdated : siteUpdated;
  return `  <url><loc>${url(pathName)}</loc><lastmod>${lastModified}</lastmod></url>`;
}).join("\n")}
</urlset>
`;

await writeFile(path.join(root, "sitemap.xml"), sitemap);
await writeFile(path.join(root, "robots.txt"), `User-agent: *
Allow: /
Sitemap: ${siteUrl}/sitemap.xml
`);

await writeFile(path.join(root, ".htaccess"), `RewriteEngine On

# Canonicalise HTTP and www in one redirect.
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} ^www\\.jtaccountancy\\.co\\.uk$ [NC]
RewriteRule ^ https://jtaccountancy.co.uk%{REQUEST_URI} [R=301,L]

# Redirect index.html and subfolder/index.html to clean URL (prevents duplicate crawling)
RewriteCond %{THE_REQUEST} ^[A-Z]{3,9}\\ /([^/]+/)*index\\.html\\ HTTP/ [NC]
RewriteRule ^(([^/]+/)*)index\\.html$ /$1 [R=301,L]

# Custom page redirects
Redirect 301 /ourservices /services/
Redirect 301 /aboutus /about/
Redirect 301 /contactus /contact/
Redirect 301 /our-services /services/
Redirect 301 /contact-us /contact/
Redirect 301 /blog/making-tax-digital-for-sole-traders-and-landlords /blog/making-tax-digital-income-tax/
Redirect 301 /blog/can-you-employ-your-children-and-claim-tax-relief /blog/employing-your-children-tax-relief/
`);

await writeFile(path.join(root, "README.md"), `# JT Accountancy website redesign

Static HTML website for JT Accountancy.

## Commands

- \`npm run build\` regenerates the HTML pages from \`scripts/build-site.mjs\`.
- \`npm run dev\` serves the site locally at \`http://127.0.0.1:8088\`.

## Pages

- Home, about, services index, locations index and contact page.
- Individual service pages for ${services.length} accountancy services.
- Individual location pages for ${locations.map((location) => location.place).join(", ")}.
`);

console.log(`Generated ${pages.length} pages`);
