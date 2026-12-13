// Guides published at /insights/<slug>/ by tools/build-pages.mjs.
// Same rule as pages-data.mjs: no client names, numbers or claims that are not true.
// Body blocks: a string is a paragraph; { ul: [...] } and { ol: [...] } are lists.
// Inside text, [words](url) becomes a link and **words** becomes bold.

export const INSIGHTS = [
  {
    slug: "school-fee-collection-upi",
    title: "How Tamil Nadu Schools Can Collect Fees by UPI",
    h1: "How Tamil Nadu schools can collect fees by UPI and stop chasing receipts",
    desc: "A practical guide for school principals and administrators: moving fee collection to UPI, matching every payment to a student, and keeping one ledger for cash and online fees.",
    lede: "Most parents already pay for everything else by UPI. Here is how a school can take fees the same way, know at once who has paid, and stop reconciling receipt books at the end of every term.",
    published: "2026-12-13",
    product: "school-erp",
    service: "erp-crm-lms-development",
    sections: [
      ["Why the fee counter is still the hardest job in the office", [
        "In many schools, fee collection still means a queue at the counter, a carbon receipt book, and an accountant who spends the end of every term matching cash, cheques and bank entries against a register.",
        "Parents lose a morning to pay. Staff lose days to reconcile. And when a parent says they paid, the school often has to search the bank statement to prove it either way.",
        "UPI fixes the paying part on day one. Fixing the matching and reporting part takes a little more planning, and that is what this guide is about."
      ]],
      ["The trap: one QR code on the notice board", [
        "The quickest way to start is to print the school's UPI QR code and ask parents to pay to it. It works for collecting money, but it creates a new problem.",
        "The money lands in the bank account with little more than a payer name and an amount. The payer is often a parent or grandparent whose name is not on the admission record, two children may share one payment, and some parents pay the wrong amount. Someone still has to match each credit to a student by hand.",
        "A static QR code moves the queue from the counter to the accountant's desk. It does not remove it."
      ]],
      ["What good UPI fee collection looks like", [
        "The fix is to give every payment an identity before it is made. Instead of one QR code for the whole school, each parent pays against their own child's fee demand. The parent can still use any UPI app.",
        { ul: [
          "**A fee demand per student.** The system knows each child's class, term fees, transport fee, concessions and dues, so the parent sees exactly what to pay.",
          "**A payment link or in-app button per demand.** The parent opens it from an SMS, a WhatsApp message or the school's parent app and pays by UPI, card or net banking.",
          "**Automatic confirmation.** A payment gateway reports the payment back to the school system, so the student's account is marked paid without anyone typing it in.",
          "**An instant receipt.** The parent gets a receipt at once, ideally with a QR code anyone can scan to check it is genuine.",
          "**Reminders that stop by themselves.** Parents with dues get reminders; parents who have paid stop getting them."
        ] },
        "Done this way, the accountant's job changes from matching payments to reviewing a report."
      ]],
      ["What to set up before the first term", [
        { ol: [
          "**Write down the fee structure.** List every fee head (tuition, term, transport, books, uniform, exam), which classes pay which, the instalment dates and every concession rule. Software can only be as clean as this list.",
          "**Open a payment gateway account.** Gateways such as Razorpay need the school's or trust's bank account and KYC documents. Ask what they charge per UPI, card and net-banking payment, when money reaches the bank, and whether the school or the parent bears any charge.",
          "**Check the admission data.** Each student needs a correct class, section and a parent mobile number. Payment links and reminders go to that number.",
          "**Decide how receipts are numbered.** Keep one receipt series for online and counter payments so auditors see a single sequence.",
          "**Connect to your accounts.** If your accountant works in Tally, make sure fee collections export to it instead of being typed in again."
        ] }
      ]],
      ["Keep the counter, but put it in the same system", [
        "Some parents will still pay in cash or by cheque, and that is fine. The mistake is to keep those payments in a separate register.",
        "When the counter records cash and cheque payments in the same system that takes UPI, there is one ledger, one receipt series and one dues report. A principal can see, any morning, what has been collected and who is still due, without waiting for the accountant."
      ]],
      ["Tell parents in their language", [
        "In Tamil Nadu, many parents are more comfortable reading Tamil than English. Fee reminders, receipts and the parent app should work in both. A reminder a parent understands gets paid sooner than one they forward to a relative to read."
      ]],
      ["Questions to ask any school fee software vendor", [
        { ul: [
          "Does every payment get matched to a student automatically, or does someone still match bank credits by hand?",
          "Can cash and cheque payments go into the same ledger and receipt series?",
          "Do receipts carry a QR code or an ID that can be verified?",
          "Does it export to Tally or to the accounts package we use?",
          "Are reminders sent by SMS and WhatsApp, and do they stop once a parent pays?",
          "Does the parent app work in Tamil?",
          "Who holds the money: does it go straight to the school's bank account?"
        ] }
      ]],
      ["How Edgevyn's School ERP handles fees", [
        "Edgevyn's [School ERP](/products/school-erp/) was built for Tamil Nadu schools in English and Tamil. Fees are paid by Razorpay and UPI, every receipt carries a QR code, and fee data exports to Tally. The same system runs attendance with same-morning parent alerts, transport with live GPS, and stock and purchasing, with parent and driver apps and alerts by SMS, WhatsApp, email and push.",
        "You can [open the School ERP demo](https://schoolerpmanagement.netlify.app/login) or book a call and we will walk you through it with your own fee structure."
      ]]
    ]
  },
  {
    slug: "choosing-an-lms-for-engineering-colleges",
    title: "Choosing an LMS for an Engineering College: A Checklist",
    h1: "Choosing an LMS for an engineering college: a checklist for principals and TPOs",
    desc: "What an engineering college in India should check before choosing a learning management system: coding assessments, proctoring, placement readiness, data ownership and pricing.",
    lede: "An engineering college does not need another place to upload PDFs. It needs to know which students can write working code and explain it in an interview. Use this checklist to judge any LMS against that goal.",
    published: "2026-12-13",
    product: "gradus-mind-lms",
    service: "erp-crm-lms-development",
    sections: [
      ["Start from the outcome, not the feature list", [
        "Most LMS comparisons start with features: video hosting, quizzes, discussion boards. Almost every platform has those. For an engineering college, the questions that matter are different.",
        { ul: [
          "Can faculty test real programming skill, not just multiple-choice recall?",
          "Will students actually use it on the phones and networks they have?",
          "Can the placement team see, by name, who is ready before a recruitment drive?",
          "Does it save time at accreditation, or add another system to copy data out of?"
        ] },
        "Keep those four questions in front of every demo. The checklist below breaks them down."
      ]],
      ["1. Coding assessments that run real code", [
        "Multiple-choice questions cannot tell you whether a student can write a loop that works. Look for an assessment engine where students write code in the browser and it runs against test cases.",
        { ul: [
          "Visible test cases the student can see, and hidden ones that catch hard-coded answers.",
          "The languages your syllabus uses, such as C, C++, Java and Python.",
          "Partial marks by test case and by a rubric (correctness, efficiency, code quality, edge cases), not just pass or fail.",
          "If AI helps with marking, the instructor should approve every grade. AI that suggests is useful; AI that decides is a risk to your results and your students' trust."
        ] }
      ]],
      ["2. Exams you can trust", [
        "Online tests are only worth running if the results mean something. Ask what proctoring the platform offers, how it handles tab switching and copy-paste, and what the faculty sees afterwards. Check that exam settings (time limits, attempts, question shuffling) can be set per test."
      ]],
      ["3. Built for how your students actually learn", [
        "Many students study on a phone, on mobile data, sometimes in a hostel with weak Wi-Fi. A platform that only works well on a laptop with broadband will be ignored.",
        { ul: [
          "Open the student side on a mid-range Android phone during the demo.",
          "Ask how it behaves on a slow connection, and whether lessons and notes stay usable.",
          "If your students are more comfortable in Hindi or another language, check whether help is available in it."
        ] }
      ]],
      ["4. Placement readiness the TPO can act on", [
        "The training and placement officer needs a list, not a pile of scores. Look for a dashboard that shows each student's coding, aptitude and communication results together, so the TPO can see who is ready for a drive and who needs another month of practice.",
        "Mock interviews and practice sets for DSA and aptitude belong in the same platform. When practice and assessment live in separate tools, nobody sees the whole picture."
      ]],
      ["5. Certificates employers can check", [
        "A PDF certificate is easy to fake. Certificates should carry a unique ID or QR code that an employer or admissions office can verify online in seconds, without phoning the college."
      ]],
      ["6. Your data, separate and yours", [
        "Student records, marks and recordings are the college's data. Ask where it is stored, whether your institute's data is kept separate from other customers', who on the vendor's side can access it, and how you get a full export if you leave.",
        "Check roles and permissions too: who can create a course, who can publish it, who can grade and who can export results. Audit logs that record every admin action protect the college when a mark is disputed."
      ]],
      ["7. Less work at accreditation time", [
        "NAAC and NBA preparation often means weeks of collecting attendance, assessment and outcome data from spreadsheets. If the LMS already holds that data, ask whether it can produce the reports, or at least export them in the shape your IQAC team needs."
      ]],
      ["8. Pricing that covers every student", [
        "Per-user pricing designed for companies can make it unaffordable to include every student. Ask for a price per learner, what is included at each tier, whether there are discounts for large batches, and whether there is a free trial long enough to run one real course."
      ]],
      ["Questions to ask in every LMS demo", [
        { ol: [
          "Show me a student writing and submitting code on a phone.",
          "Show me how an instructor reviews and approves a grade.",
          "Show me the placement readiness view for one batch.",
          "Show me how an employer verifies a certificate.",
          "Where is our data stored, and is it separate from other institutes' data?",
          "What does it cost per learner per year, and what does the trial include?"
        ] }
      ]],
      ["Where Gradus Mind fits", [
        "[Gradus Mind LMS](/products/gradus-mind-lms/) is the learning platform Edgevyn built and runs for colleges, institutes and company training teams. Each institute gets its own branded workspace and its own separate database. It runs coding tests in the browser against test cases, proctored exams, AI grading suggestions that the instructor approves, AI mock interviews, an AI tutor in Hindi and English, placement readiness dashboards, NAAC and NBA reports, and certificates anyone can verify.",
        "It is priced per learner, with a free trial. See plans and start a trial at [gradusmind.com](https://gradusmind.com), or book a call with us."
      ]]
    ]
  }
];
