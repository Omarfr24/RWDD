# AGENTS.md

## Project Mission

Build a polished, responsive **Web Dashboard demonstration** that proves the ability to deliver the service:

> **I will build a responsive web dashboard using HTML CSS and JavaScript**

This is the first practical demonstration model for the freelance service **Responsive Web Dashboard Development**. The result should be suitable for screenshots, a short live demonstration, and later inclusion in a Fiverr portfolio.

The goal is to demonstrate frontend implementation skills honestly. Do not turn this into a production SaaS product or expand it into a full business-management system.

## Service Context

- **Target market:** International clients
- **Primary platform:** Fiverr
- **Working language:** English
- **Target customers:** Small businesses, startups, agencies, SaaS founders, and business owners
- **Core technologies:** HTML, CSS, JavaScript, Bootstrap
- **REST API integration:** Only when explicitly requested and agreed as part of the scope

### Service scope represented by this demo

The demonstration may include:
- Admin dashboard layout
- Business-management interface
- Data tables
- Forms
- Sidebar navigation
- Interactive frontend elements
- Responsive design
- Source files

### Explicitly out of scope

Do not implement or imply that this demo includes:
- Backend development
- Database development or persistence
- Authentication or authorization
- Real user accounts
- Complex API integrations
- Hosting, deployment, or ongoing maintenance

All displayed records and metrics must be clearly treated as **sample/demo data**. Never present them as real customer data, business results, or measured outcomes.

## Mandatory Workflow

1. **Inspect before changing anything.**
   - Review the repository structure, existing files, README, package/configuration files, and current implementation.
   - Identify the existing stack and conventions.
   - Preserve useful existing work. Do not rebuild or replace the project without a clear technical reason.
2. **Plan the smallest complete implementation.**
   - Keep the solution lightweight and appropriate for a machine with approximately 8 GB RAM.
   - Prefer the existing setup. Do not introduce a framework, build system, database, Docker, or additional dependency unless genuinely necessary.
3. **Implement the dashboard frontend.**
   - Use semantic HTML, custom CSS, vanilla JavaScript, and Bootstrap.
   - Follow existing project conventions if they differ from the suggested structure below.
4. **Test the actual result.**
   - Run the checks supported by the repository.
   - Inspect the page at desktop, tablet, and mobile widths.
   - Fix console errors, broken controls, layout overflow, and obvious accessibility issues.
5. **Report accurately.**
   - Summarize what was implemented and tested.
   - List any limitations or incomplete items.
   - Do not claim a test passed unless it was actually run.

## Implementation Requirements

### 1. Visual direction

Create a clean, credible, professional business dashboard. The design should look like a realistic product interface rather than a generic landing page.

Use good visual hierarchy:
- Clear page title and short contextual description
- Consistent spacing and alignment
- Readable typography
- Restrained, consistent color palette
- Clear distinction between navigation, page content, and data
- Consistent buttons, cards, badges, form controls, and table styling

Avoid excessive gradients, decorative effects, oversized headings, clutter, and unnecessary animation. Prioritize usability and clarity.

Use English for all visible interface copy. Use realistic but fictional company names and sample data. Avoid lorem ipsum.

### 2. Dashboard content

Build a coherent example dashboard for a fictional small business. Choose one simple business context and use it consistently throughout the interface.

Include the following where appropriate:

- **Sidebar navigation:** Dashboard, Customers, Projects or Orders, Reports, and Settings. These are demo navigation items, not separate fully implemented modules.
- **Top bar:** Page context and a profile/avatar placeholder. Do not create real account or authentication functionality.
- **Summary cards:** A small set of useful business KPIs with clearly fictional sample values.
- **Data table:** A readable table with realistic sample records, status indicators, and suitable actions.
- **Form:** At least one useful form, such as adding a customer or creating a record.
- **Activity or overview section:** A compact section that adds context without overcrowding the page.
- **Empty, success, or validation states:** Provide clear feedback for relevant interactions.

Do not add every possible dashboard feature. Keep the scope focused and finish the included elements properly.

### 3. Responsive behavior

The dashboard must work at:
- Desktop
- Tablet
- Mobile

Requirements:
- No horizontal page overflow at common mobile widths.
- Sidebar must adapt sensibly on smaller screens (for example, a collapsible/off-canvas navigation).
- Tables must remain usable on small screens, using a responsive wrapper or another appropriate approach.
- Cards and content sections must reflow cleanly.
- Controls must remain readable and easy to tap.
- Do not simply shrink the desktop layout.

### 4. Frontend functionality

Visible interactive controls must work. At minimum, implement appropriate behavior for:
- Sidebar navigation or active navigation state
- Mobile navigation toggle
- Search/filter for the sample data table, if a search field is shown
- Form validation and a visible success/error response
- Table actions that are shown as actionable
- Any dropdown, tab, or button included in the interface

Use client-side sample data only. If a user adds a record, it may be added to in-memory UI state for the current page session. Do not imply that the record is saved to a server or database.

Do not include decorative controls that appear functional but do nothing. If a control is intentionally non-functional in this demo, make that limitation clear or omit the control.

### 5. Technology and code quality

- Use HTML, CSS, vanilla JavaScript, and Bootstrap.
- Prefer the Bootstrap version already present in the repository. If none exists, use a stable Bootstrap 5 setup consistent with the project's existing loading/build approach.
- Do not introduce React, Vue, Angular, TypeScript, or a backend unless the repository already uses them and changing the stack would be inappropriate.
- Avoid unnecessary libraries. Do not add a charting library merely for decoration; use simple CSS-based visualizations or omit charts if they do not add value.
- Keep HTML, CSS, and JavaScript organized and readable.
- Use clear, descriptive names and small functions with focused responsibilities.
- Avoid duplicated markup and unnecessary complexity.
- Keep browser console output free of avoidable errors and warnings.
- Use meaningful HTML elements and labels.
- Add accessible names to icon-only controls; ensure keyboard focus is visible.
- Do not expose credentials, API keys, tokens, private paths, IP addresses, or device identifiers.

A simple structure may be used if the repository has no established structure:

```text
project/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
└── README.md
```

This is a suggestion, not a reason to reorganize an existing project.

### 6. API integration

REST API integration is an optional, separately scoped service capability. It is **not required** for this demonstration unless the user explicitly asks for it.

- Do not invent an API endpoint or connect to an unrelated public API.
- Do not expose API keys or secrets in frontend code.
- Do not simulate a successful real API request.
- If API integration is later requested, first confirm the API documentation, endpoints, authentication method, expected data, and exact scope.
- Clearly distinguish mock/sample data from live API data.

### 7. Scope control

Do not implement:
- Backend routes or server-side business logic
- Database schemas or database connections
- Login, registration, password reset, roles, or permissions
- Real payment processing
- Real email or WhatsApp sending
- File uploads to a server
- Hosting or deployment
- Complex third-party integrations
- Features unrelated to demonstrating a responsive dashboard

If a requirement appears to need any excluded capability, stop and report the scope issue instead of silently expanding the project.

## Quality and Acceptance Criteria

The implementation is ready for review when all applicable criteria below are met:

### Layout and design
- [ ] The dashboard has a consistent, professional visual style.
- [ ] The page hierarchy is clear and the content is easy to scan.
- [ ] The interface uses coherent fictional business data.
- [ ] No unfinished placeholders or lorem ipsum remain.

### Responsive behavior
- [ ] Desktop layout is balanced and usable.
- [ ] Tablet layout adapts without collisions.
- [ ] Mobile layout is usable without page-level horizontal overflow.
- [ ] Navigation and data tables remain usable on mobile.

### Functionality
- [ ] Every visible interactive control has a defined working behavior.
- [ ] Form validation provides understandable feedback.
- [ ] Search/filter works if included.
- [ ] Sample data actions update the interface as expected.
- [ ] The interface does not claim to persist data remotely.

### Technical quality
- [ ] Existing project conventions are respected.
- [ ] No unnecessary dependencies or complex tooling were added.
- [ ] No avoidable browser console errors remain.
- [ ] HTML labels, semantic structure, keyboard focus, and accessible control names are addressed.
- [ ] The project can be opened/run using the documented instructions.

### Handover
- [ ] Source files are organized and included.
- [ ] README explains how to run/open the demo and describes its limitations.
- [ ] Any unimplemented items or known issues are disclosed.
- [ ] No claims are made about backend, database, authentication, API, or production readiness.

## Testing Instructions

Use the tools and scripts already available in the repository. Do not install heavyweight tooling solely to satisfy this checklist.

At minimum:
1. Open/run the dashboard using the project's intended method.
2. Check the desktop layout.
3. Check a tablet-sized viewport.
4. Check a narrow mobile viewport (approximately 375–390 px wide).
5. Test each visible interactive control.
6. Submit the form with missing/invalid values and with valid values.
7. Test table search/filter if present.
8. Check for horizontal overflow and browser console errors.

If browser automation is unavailable, perform the checks that are possible and explicitly state which checks could not be performed.

## Deliverables

Provide:
1. The completed responsive dashboard demo.
2. Organized source files.
3. A concise README with run/open instructions, included interactions, and scope limitations.
4. A short implementation report containing:
   - Files created or changed
   - Main UI sections and interactions
   - Tests actually performed and their results
   - Known limitations or pending work

Do not publish the project, create marketplace listings, contact clients, or make commercial commitments. The user must review and approve any public-facing material before publication.

## Service Packaging Reference

This information describes the planned Fiverr service. It is context for scope, not content that must be displayed inside the demo.

| Package | Planned price | Planned delivery |
|---|---:|---:|
| Basic | $25 | 3 days |
| Standard | $65 | 5 days |
| Premium | $120 | 7 days |

The exact deliverables for each package must be agreed with the client before accepting an order. Do not imply that every feature listed in the service description is included in every package.

## Final Instruction

Prioritize a complete, polished, responsive frontend demonstration over feature quantity. Be honest about what is implemented. When uncertain about a requirement that materially changes scope, inspect the repository first and then ask the user one concise clarification question rather than making an unsupported assumption.