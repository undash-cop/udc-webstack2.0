/** Body sections for each resource, keyed by resource title. */
export const resourceContent = {
  'Incident Response Playbook': [
    { heading: 'Prepare', items: ['Name an incident commander and a backup for each on-call rotation', 'Keep an offline copy of contacts, system owners, and escalation paths', 'Define severity levels and the response time expected for each'] },
    { heading: 'Detect and triage', items: ['Record when the issue was first observed and who reported it', 'Identify affected services, customers, and data', 'Assign a severity and open a single incident channel'] },
    { heading: 'Contain and recover', items: ['Isolate affected accounts, hosts, or deployments', 'Preserve logs and evidence before rebuilding systems', 'Restore from known-good backups or releases and verify critical flows'] },
    { heading: 'Communicate and close', items: ['Send regular updates to stakeholders on a fixed cadence', 'Check regulatory and customer notification obligations', 'Schedule a postmortem within five working days'] },
  ],
  'Reliability Postmortem Workbook': [
    { heading: 'Summary', items: ['Incident title, date, duration, and severity', 'Customer impact in plain language', 'Service-level objectives affected'] },
    { heading: 'Timeline', items: ['Trigger, detection, mitigation, and full recovery times', 'Decisions made and the information available at the time'] },
    { heading: 'Contributing factors', items: ['Technical causes and why safeguards did not catch them', 'Process or tooling gaps that slowed the response', 'What went well and should be repeated'] },
    { heading: 'Action items', items: ['One owner and a due date for each action', 'Priority based on impact and likelihood of recurrence', 'A follow-up review to confirm completion'] },
  ],
  'Secure Dependency Management Guide': [
    { heading: 'Know what you ship', items: ['Generate a software bill of materials for every release', 'Commit lockfiles and install from them in CI', 'Track transitive dependencies as well as direct ones'] },
    { heading: 'Set patch targets', items: ['Agree fix windows by severity, with the shortest for internet-facing services', 'Automate update pull requests and run tests on each', 'Record approved exceptions with an expiry date'] },
    { heading: 'Reduce exposure', items: ['Remove unused packages during regular reviews', 'Pin CI actions and verify package provenance where available', 'Restrict who can publish internal packages'] },
  ],
  'Quarterly Risk Review Deck': [
    { heading: 'Executive summary', items: ['Top three risks and the decisions needed this quarter', 'Changes since the previous review'] },
    { heading: 'Risk register', items: ['Risk, owner, likelihood, impact, and current mitigation', 'Status of each mitigation and its target date'] },
    { heading: 'Operational signals', items: ['Incidents, availability, and recovery times', 'Open critical vulnerabilities and overdue patches', 'Backup and disaster recovery test results'] },
    { heading: 'External trends', items: ['Relevant industry incidents and threat reports', 'How those trends change your own priorities'] },
  ],
  'EUP Suite 3.0 rollout kit': [
    { heading: 'Set up the company', items: ['Enter legal name, GSTIN, CIN, bank or UPI details, and signatory in Settings', 'Invite teammates as Members and keep one accountable Owner', 'Review privacy controls under Settings'] },
    { heading: 'Move daily work in', items: ['Create projects and boards for current work', 'Start logging timesheets for billable tasks', 'Import or add active clients and leads'] },
    { heading: 'Start billing', items: ['Choose an invoice series and confirm HSN/SAC codes', 'Create a first GST invoice and check the tax breakup', 'Share a sample export with your accountant'] },
    { heading: 'Weekly routine', items: ['Review the AI daily brief', 'Follow up on open leads and unpaid invoices', 'Update hiring stages for any open roles'] },
  ],
  'Futuro Expenses budgeting and tax reference': [
    { heading: 'Capture consistently', items: ['Log expenses in INR on the day they happen', 'Import bank statements to fill any gaps', 'Review AI-suggested categories'] },
    { heading: 'Budget and invest', items: ['Set monthly budgets for your main categories', 'Add investments so they appear alongside spending', 'Record shared bills and lending'] },
    { heading: 'Prepare for tax season', items: ['Generate tax reports before filing', 'Review your ITR plan', 'Export to Excel or PDF for your accountant'] },
  ],
  'RecruitAI workflow patterns for hiring teams': [
    { heading: 'Setup and intake', items: ['Define must-have criteria in the job description before opening a role', 'Connect job boards such as Naukri and Indeed', 'Upload resumes as PDF, DOCX, or TXT for parsing'] },
    { heading: 'Screening', items: ['Use ranked shortlists as input for a recruiter review', 'Keep notes explaining why candidates advance or drop out', 'Review ranking quality after each hiring cycle'] },
    { heading: 'Scheduling and decisions', items: ['Automate interview coordination and reminders', 'Keep final offers with a named human decision-maker', 'Track time-to-hire by role and department'] },
  ],
  'Serviso billing operations quickstart': [
    { heading: 'Initial setup', items: ['Add business details, tax settings, and branding to invoice templates', 'Import existing customers', 'List common services and prices'] },
    { heading: 'Daily billing', items: ['Create the invoice when a job closes', 'Send a digital receipt on payment', 'Review outstanding balances at the end of the day'] },
    { heading: 'Reminder cadence', items: ['A friendly reminder a few days before the due date', 'A notice on the due date', 'A follow-up one week after the due date'] },
  ],
  'Undash Studio prompt-to-publish field guide': [
    { heading: 'Write a strong prompt', items: ['State the business, audience, and main action you want visitors to take', 'List the sections you need', 'Mention tone, colors, and any reference sites'] },
    { heading: 'Refine efficiently', items: ['Use AI generations for structural changes', 'Use the visual editor for copy, color, and section tweaks', 'Check the mobile layout before publishing'] },
    { heading: 'Publish', items: ['Verify links, contact details, and page titles', 'Publish on Undash hosting or export static HTML', 'Hand over the exported code or live URL to the client'] },
  ],
  'Fotralife ride and trek planning checklist': [
    { heading: 'Plan the outing', items: ['Choose a route and state its difficulty and duration', 'Confirm experienced guides and the group size', 'Share a clear itinerary and meeting point'] },
    { heading: 'Prepare for safety', items: ['Check the weather and any required permits', 'Pack first-aid supplies and safety equipment', 'Collect emergency contacts for participants'] },
    { heading: 'Brief participants', items: ['Send a gear list before the event', 'Explain the plan and group rules at the start', 'Follow up after the event for feedback'] },
  ],
  'Game Of Coders interview assist runbook': [
    { heading: 'Before a session', items: ['Confirm participants have consented to audio and screen capture', 'Test microphone and system audio', 'Check that the device meets performance needs'] },
    { heading: 'During a session', items: ['Watch for transcription delays', 'Use screenshot analysis for code and diagrams', 'Fall back to manual notes if assistance is unavailable'] },
    { heading: 'After a session', items: ['Review the questions and answers with the candidate', 'Clear any captured material that is no longer needed'] },
  ],
  'Aurum Signal multilingual campaign kit': [
    { heading: 'Plan', items: ['Choose the audience, channel, and languages', 'Define the brand voice and words to avoid', 'Set a measurable goal for the campaign'] },
    { heading: 'Prepare content', items: ['Have a native speaker review each language version', 'Provide a fallback message for each locale', 'Confirm recipients have opted in'] },
    { heading: 'Launch and monitor', items: ['Start with a small audience segment', 'Watch responses and opt-outs by region', 'Pause a regional campaign if results trend the wrong way'] },
  ],
  'YRB Services shop-floor operations pack': [
    { heading: 'Intake', items: ['Record customer, device, serial number, and reported fault', 'Note accessories received and visible damage', 'Give the customer an expected completion date'] },
    { heading: 'Repair', items: ['Assign a technician and reserve required parts', 'Log each repair step in the service history', 'Check warranty status before charging for parts'] },
    { heading: 'Close out', items: ['Test the device and record the result', 'Issue a GST invoice and collect payment', 'Request customer feedback after handover'] },
  ],
  'Metrics Billing Platform fork & deploy guide': [
    { heading: 'Set up', items: ['Fork the repository and follow its README', 'Create the Cloudflare D1 database and the Postgres database', 'Run the migrations for both'] },
    { heading: 'Configure', items: ['Add Razorpay keys and webhook secrets as environment secrets', 'Configure API keys and access roles', 'Deploy the Worker and its scheduled jobs'] },
    { heading: 'Verify', items: ['Send a test usage event twice and confirm it is counted once', 'Run an invoice job twice and confirm one invoice is produced', 'Replay a payment webhook and confirm reconciliation'] },
  ],
  'My Macros coach onboarding sheet': [
    { heading: 'Set goals', items: ['Agree realistic daily macro targets with the client', 'Explain that AI suggestions are guidance and the coach owns the plan'] },
    { heading: 'Build the habit', items: ['Log meals soon after eating', 'Review progress together each week', 'Adjust goals based on trends rather than single days'] },
    { heading: 'Privacy and sync', items: ['Explain what data is shared with the coach', 'Let clients know offline entries sync when they reconnect'] },
  ],
};
