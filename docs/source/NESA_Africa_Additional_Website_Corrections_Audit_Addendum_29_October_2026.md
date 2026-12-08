# NESA-Africa Additional Website Corrections Audit Addendum

**Date:** 29 October 2026  
**Programme:** New Education Standard Award Africa (NESA-Africa) 2026  
**Public identity:** The African Blue-Garnet Awards for Education  
**Host:** Santos Creations Educational Foundation

## Purpose

This addendum supplements the previously issued **NESA-Africa Website: Page-by-Page Content and Flow Corrections**. It identifies additional website-wide issues that must be corrected before production approval. The work remains a complete reconciliation exercise—not an isolated visual or copy edit.

## 1. Immediate critical corrections

### 1.1 `/get-involved` and all FAQ components

Remove all references to public voting, AGC voting, a 40% public/60% jury formula, voting calendars, 2025 endorsement deadlines, unsupported claims of 6,000+ nominees, physical-gala participation and links inviting visitors to vote.

Replace “Nomination Review Committee” with **Nominee Research Corps (NRC)**. Rename nomination-and-voting content to **Nomination and Recognition Process** and state clearly that there is no public or AGC voting in 2026.

### 1.2 `/policies`

Remove references to voting records, voting preferences, management of voting, an unverified EDI scoring engine, the Blue Garnet finalist process and the Nomination Review Committee.

Do not claim encryption at rest, routine security audits, row-level security, complete audit logging, regulatory compliance or annual audited reporting unless documented evidence is supplied and reviewed.

Separate and approve the following documents:

1. Privacy Notice.
2. Cookie Notice.
3. Website Terms of Use.
4. Nomination Terms.
5. Consent and Profile-Publication Policy.
6. Research and Evidence Policy.
7. Conflict-of-Interest and Recusal Policy.
8. Complaints and Procedural Appeals Policy.
9. Safeguarding Policy.
10. Data Retention, Correction and Deletion Policy.
11. Certificate Correction and Revocation Policy.

Every policy must show its owner, effective date, version, last review date and next review date.

### 1.3 `/contact`

Remove placeholder or unverified information, including `+234 800 NESA AFRICA`, `+27 11 XXX XXXX`, unverified office addresses and any claimed regional offices that have not been formally established.

Test every published mailbox and document its owner. Replace “Gala & Events” with **Online Programme and Media**. Remove language suggesting that existing profiles are approved or verified nominees unless the records have completed the authorised verification and publication process.

The contact form must include consent language, spam protection, validation, accessible errors and a reliable acknowledgement message.

### 1.4 `/tickets`

Disable—not merely hide—all ticket, reservation, order, payment and confirmation-email functions. Preserve any legitimate historical transaction record privately.

Permanently redirect `/tickets` to the approved online-programme page. Replace the title, description, Open Graph content, structured data, cached copy and social-sharing image. Remove physical admission, Lagos venue, premium tables, prices, processing fees, catering, valet parking and on-site facility claims.

### 1.5 `/about/nesa-africa-2027`

The page must be unpublished until the 2027–2028 rules are formally approved, or clearly marked as an unapproved consultation draft that is not part of the 2026 rules.

Remove or withhold unapproved claims involving 27 judges, nine panels, a Lagos gala, an EDI Matrix, automated review, governance ratification and future public engagement or voting.

## 2. Programme terminology and governance

Conduct a complete search for inconsistent terms, including:

- Nomination Review Committee;
- NRC Committee;
- 27 judges;
- Panel and Grand Jury;
- winner, finalist and shortlisted;
- awardee and recipient;
- Icon of the Decade and Africa Education Icon;
- Gold Certificate and Gold–Blue Garnet;
- gala and online recognition programme.

Create one approved terminology register controlling website pages, database labels, forms, email templates, metadata and internal dashboards.

The site must identify who determines eligibility, what the NRC may recommend, what the nine independent judges decide, who reviews process compliance, who approves publication, who hears procedural complaints and who may correct or revoke a recognition.

## 3. Complaints, corrections and rights

Add a visible process through which a person may:

- correct personal or profile information;
- withdraw consent;
- report false evidence or impersonation;
- report an actual, potential or perceived conflict;
- report a privacy or safeguarding concern;
- challenge a procedural error;
- report certificate misuse.

State that a procedural appeal does not guarantee eligibility, selection or recognition.

## 4. Nomination and nominee controls

Audit every nomination link in the header, mobile menu, footer, cards, archived pages, articles, QR codes, email templates and social-media landing pages. Every public nomination CTA must use only the authorised official form.

Each acknowledgement must contain a submission reference, date received, next steps, correction or withdrawal method, consent status and a notice that submission does not establish verification, eligibility, shortlisting or recognition.

Do not ask nominators to send passports, private identity documents or sensitive evidence through ordinary email.

Use the controlled workflow:

1. Nomination received.
2. Completeness and duplicate check.
3. Identity and contact verification.
4. Nominee consent.
5. Evidence review.
6. NRC research and profile preparation.
7. Eligibility decision.
8. Independent judging, where applicable.
9. Recognition decision and formal notification.

Add controlled outcomes for incomplete, duplicate, withdrawn, unable to verify, ineligible and deferred submissions. Prevent staff from skipping required stages.

## 5. Technology, privacy and security

The developer must provide evidence before the website states that any of the following controls are operational:

- role-based access;
- database or row-level access controls;
- administrative audit logs;
- encryption in transit and at rest;
- backups and successful restoration tests;
- dependency, server and PHP patching;
- protected secret and credential management;
- multi-factor authentication;
- session expiry and account lockout;
- rate limiting and bot protection;
- private file storage and access logging;
- vulnerability or penetration testing.

Evidence uploads must be private by default, file-type and size restricted, renamed safely, scanned, protected from public enumeration and governed by retention and deletion rules. Executable uploads must be blocked.

Search production for placeholder people, demo judges, test nominees, sample payments, fake counters, example addresses, dummy content, test administrator accounts and exposed credentials. Remove or quarantine all test data.

## 6. SEO, metadata and search-result correction

Correct both visible content and machine-readable content:

- titles and meta descriptions;
- canonical URLs;
- XML sitemap;
- `robots.txt`;
- Open Graph and social metadata;
- Organization, Event and FAQ structured data;
- image text and alt text;
- archived and duplicate routes.

Use `301` redirects for replaced routes and `410 Gone` where content must be permanently removed. Submit appropriate removal or recrawl requests after deployment. No structured data may advertise a physical Lagos event, ticket price, public voting or unauthorised venue.

## 7. Accessibility, mobile and performance

Target WCAG 2.2 AA, but do not claim conformance until independently tested. Verify heading order, keyboard operation, visible focus, skip navigation, colour contrast, labels, error association, descriptive links, alternative text, captions, transcripts, reduced motion, mobile zoom and screen-reader support.

Test navigation, forms, long award lists, timelines, video, cookie controls, confirmation messages and back-button behaviour on small screens and slower connections. Optimise images, fonts, scripts and third-party embeds.

## 8. Automated communications

Audit and correct nomination acknowledgements, consent requests, evidence requests, NRC and judge invitations, contact-form messages, password resets, programme updates, eligibility notices, recognition notifications and ticket-related emails.

Disable all physical-ticket and voting-related automation. Every automated message must use the same approved terminology and programme facts as the website.

## 9. Ownership and change control

Every major page or component must identify:

- content owner;
- technical owner;
- reviewer;
- approval authority;
- authoritative source;
- last reviewed date;
- next review date.

No production deployment is authorised until staging evidence, full QA results, a link and CTA audit, metadata audit, privacy/security evidence, rollback plan and written approval are recorded.

## 10. Priority order

1. Disable ticketing, voting functions, misleading counters and related automation.
2. Correct `/get-involved`, `/policies`, `/contact`, all FAQs and the 2027 page.
3. Remove placeholder contacts, false office claims and unsupported statistics.
4. Reconcile nominee data, permissions and status labels.
5. Verify or qualify all security and governance claims.
6. Correct metadata, structured data and indexed legacy results.
7. Complete accessibility, mobile, performance, link and email testing.
8. Submit staging evidence and obtain written production approval.

## Acceptance condition

This addendum is complete only when each finding has an owner, severity, affected URL or component, corrective action, evidence link, reviewer, status and closure date in the discrepancy register.
