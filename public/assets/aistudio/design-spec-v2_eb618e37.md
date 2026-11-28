# Design Spec v2: [Platform Name]

**Version:** 2.0 (verified against the problem statement, personas, journey map and earlier docs)
**Format:** Workshop "Document 02", eight questions, one page per screen
**Replaces:** `design-spec.md` and `design-spec-screens.md`
**What changed:** the Employer side now includes job posting, and every missing screen found during verification has been added (15 screens in total).

---

## 1. Problem and Opportunity

**Problem statement:** A graduate looking for their first design or engineering job, when they apply for junior roles, cannot find any, because the work juniors learned on now takes a senior twenty minutes with AI, so they take unpaid work or leave the field.

**Top-voted HMW:** How might we give graduates a way to show they're ready without waiting for a job posting?

**Product in one line:** Graduates get their real work reviewed by a verified mentor, and employers post entry-level roles and paid tasks that are matched to these mentor-verified graduates.

## 2. Verification: What Was Wrong and What Changed

| # | Finding | Fix in v2 |
|---|---|---|
| 1 | The Employer side had no job posting screen, but the journey map says employers "set the roles and skills needed". | Added **Post a role / paid task** and **Employer dashboard** (screens 12 and 13). |
| 2 | `design.md` and the earlier spec said "no job board" and listed job postings as out of scope. This contradicts employer posting. | Reworded the rule: employers **can** post, but only entry-level, paid roles and paid tasks, shown only to mentor-verified graduates. We still do not build an open public job board (see section 5). |
| 3 | Graduates had no screen to see or apply to employer roles, so postings would have no reader. | Added **Opportunities** (screen 8). |
| 4 | The journey map has Mentor "Registers and verifies experience / Provides availability" and Employer "Registers the company", but no screens existed for them. | Added **Mentor setup** (9) and **Employer setup** (11). |
| 5 | The paid task / trial step was dropped in an earlier version. | Restored as a posting type ("Paid task") on screen 12. |
| 6 | After "Implement the feedback", nothing made the graduate visible to employers. | Added a **Publish profile** step on the Feedback and Verified profile screens. |
| 7 | The Mentor row has two near-identical stickies: "Receive the work or test for the review" and "Receives a graduate's work". | Merge them into one on the board. |
| 8 | Open decisions from earlier: language (English or Urdu) and the review time. | Still open. This spec proposes English and 48 hours (section 9). |

### Stickies to add to the journey map (Employer row)
- Posts a junior role or paid task
- Sees applicants sorted by readiness score
- Shortlists and contacts a graduate
And in the Graduate row: **Browses matched roles** and **Applies with verified profile**.

## 3. Screens on the Journey

| Phase | Graduate (Yusra) | Mentor (Saif) | Employer (Ali) |
|---|---|---|---|
| **Discovery** | 1. Landing | 1. Landing | 1. Landing |
| **Getting started** | 2. Sign up<br>3. Profile builder | 2. Sign up<br>9. Mentor setup | 2. Sign up<br>11. Employer setup |
| **Actions** | 4. Submit work<br>5. Review status<br>6. Feedback<br>8. Opportunities | 10. Mentor dashboard and review form | 12. Post a role / paid task<br>13. Employer dashboard<br>14. Browse graduates<br>15. Candidate view |
| **Goal** | 7. Verified profile | Review done, credit earned | Hire / Contact on screen 15 |

**Flow of the full loop:**
Yusra submits work (4) → Saif reviews it (10) → Yusra reads the feedback (6) and publishes her profile (7) → Ali posts a role (12) → Yusra sees it in Opportunities (8) and applies → Ali sees her among applicants (13), opens her profile (15) and hires.
Ali can also find her without a posting through Browse (14).

## 4. New and Changed Requirements

Earlier requirements FR-01 to FR-22 stay as they are, except FR-18 and FR-20 below.

| ID | Requirement | Actor | Priority |
|---|---|---|---|
| FR-23 | An employer can create a posting with title, type (entry-level role or paid task), skills needed, pay, location or remote, and deadline | Employer | M |
| FR-24 | A posting cannot be published without a pay amount or range | System | M |
| FR-25 | The posting form has no "years of experience" field | System | M |
| FR-26 | A posting is shown only to published, mentor-verified graduates | System | M |
| FR-27 | A graduate sees matched postings and can apply with one tap using their verified profile | Graduate | M |
| FR-28 | An employer sees each posting's applicants sorted by readiness score, with the mentor review one tap away | Employer | M |
| FR-29 | An employer can mark an applicant Shortlisted or Hired | Employer | M |
| FR-30 | A graduate sees the status of each application: Applied, Shortlisted, Hired | Graduate | S |
| FR-31 | An employer can invite a graduate found in Browse to apply to a posting | Employer | S |
| FR-18 (changed) | "Hire / Contact" on the candidate view also works for graduates who did not apply | Employer | M |
| FR-20 (changed) | The paid task is now a posting type, not a separate trial feature | Employer | M |

## 5. Posting Rules (the answer to "isn't this just another job board?")

| Rule | Why |
|---|---|
| Only entry-level roles and paid tasks | This is the gap in the problem statement |
| Pay is required | Graduates are taking unpaid work today |
| No years-of-experience requirement | This is the top pain point in the Yusra persona |
| Visible only to mentor-verified graduates | The mentor review is what makes the platform different |
| No public listing or outside job feed | We do not compete with job boards |

These are proposed rules. Check them with your team and mentor.

## 6. Data Model Additions

| Entity | Fields |
|---|---|
| Posting | id, employer_id, title, type (role / paid task), skills, pay, location, deadline, status |
| Application | id, posting_id, graduate_id, status (applied / shortlisted / hired), created_at |
| Invite | id, posting_id, graduate_id, employer_id, created_at |

Existing entities (User, GraduateProfile, Project, MentorProfile, Review, EmployerProfile, Hire) stay as in `design-spec.md`.

---

## 7. Screen Pages (eight questions each)

### Screen 1: Landing

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona. Who, and what breaks | All three actors. A graduate does not know where to start, a mentor does not know what is asked of him, and an employer cannot find a junior. |
| 02 | HMW. The one job | Tell each actor what is in it for them, and move them to sign up. |
| 03 | Map. The screens, experience | Landing → Sign up. One screen, three role cards. |
| 04 | Can We. The four moments | **Loading:** text first, images after. **Nothing there:** not applicable, the role cards are fixed. **Fails:** "We couldn't load this page. Check your connection." with Retry. **Works:** three cards: Graduate, Mentor, Employer. |
| 05 | Concept Sketch. Anything different | No. `design.md` already decided it. |
| 06 | Can We. What it will not do | No pricing, no blog, no public job listings. |
| 07 | Decide it now. What a stranger must be able to do | Pick their role and start sign up. |
| 08 | Decide it now. What it says | English, plain. Buttons: **I'm a graduate**, **I'm a mentor**, **I'm hiring**. |

### Screen 2: Sign Up

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | Any new user. A long form makes them quit before they start. |
| 02 | HMW. The one job | Create the account and set the role in under a minute. |
| 03 | Map | Landing → **Sign up** → role setup (3, 9 or 11). |
| 04 | Can We. Four moments | **Loading:** "Creating your account...". **Nothing there:** empty form with the role already chosen. **Fails:** "This email is already used. Log in instead." or "We couldn't connect. Try again." **Works:** straight to the role's setup screen. |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No social feed, no payments, no CV upload here. |
| 07 | A stranger must be able to | Create an account. |
| 08 | What it says | **Create account**, **Log in**. Not "Submit". |

### Screen 3: Graduate Profile Builder

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Yusra**. She has class projects but no way to show them. |
| 02 | HMW. The one job | Capture her education, skills and portfolio links. |
| 03 | Map | Sign up → **Profile builder** → Submit work. |
| 04 | Four moments | **Loading:** "Saving...". **Nothing there:** "Add your skills to start." **Fails:** "We couldn't save. Your changes are kept on this device. Try again." **Works:** "Profile ready. Add your first project." |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No CV generator. No public profile yet, it appears only after a review. |
| 07 | A stranger must be able to | Complete the profile alone. |
| 08 | What it says | **Add skill**, **Save profile**, **Next: add a project**. |

### Screen 4: Submit Work

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Yusra**. She applies and hears nothing, so she cannot tell if her work is good enough. |
| 02 | HMW. The one job | Get her project to a verified mentor in one go. |
| 03 | Map | Profile builder → **Submit work** → Review status. |
| 04 | Four moments | **Loading:** "Uploading your project..." with a progress bar. **Nothing there:** empty form, "Add your first project". **Fails:** "The upload didn't finish. Your draft is saved. Try again." **Works:** "Sent to a mentor. You'll see their name when someone picks it up." |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No job applications here. No AI grading. No chat with the mentor. No public posting. |
| 07 | A stranger must be able to | Upload one project and send it for review. |
| 08 | What it says | Button: **Send for review**, not Submit. Also **Add your project**, **Save draft**. |

### Screen 5: Review Status

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Yusra**, after sending. Nobody tells her if anyone has looked, so it feels like silent rejection. |
| 02 | HMW. The one job | Show her that a real mentor has her work, and when to expect an answer. |
| 03 | Map | Submit work → **Review status** → Feedback. Status: Submitted → Under review → Reviewed. |
| 04 | Four moments | **Loading:** "Checking your review status...". **Nothing there:** "In the queue. We're finding a mentor for your field." with the expected time. **Fails:** "We couldn't load your status. Your project is safe." with Refresh. **Works:** mentor name, status and deadline. |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No chat. No ranking of graduates. No public comments. |
| 07 | A stranger must be able to | See whether the work has been reviewed. |
| 08 | What it says | **Under review**, **Reviewed**. Not "Pending" or "Rejected". |

### Screen 6: Feedback

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Yusra**, with her review ready. She needs honest feedback, not a polite no. |
| 02 | HMW. The one job | Show her score, what is strong, what to improve and the next step. |
| 03 | Map | Review status → **Feedback** → Improve and resend, or Publish profile. |
| 04 | Four moments | **Loading:** placeholder card. **Nothing there:** "Your review isn't ready yet" with a link back to status. **Fails:** "We couldn't load your feedback. Your review is saved." **Works:** readiness score, rubric, written notes and two buttons. |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No editing of the score. No chat. Nothing is shared with employers until she publishes. |
| 07 | A stranger must be able to | Read the feedback and choose the next step. |
| 08 | What it says | Honest, not harsh. Headings: **Strengths**, **What to improve**, **Next step**. Buttons: **Improve and resend**, **Publish profile**. |

### Screen 7: Verified Profile

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Yusra** and **Ali**. Employers only look at people who answer a posting, and Ali cannot tell who is ready. |
| 02 | HMW. The one job | Show her real work, score and the mentor's review in one view. |
| 03 | Map | Feedback → Publish → **Verified profile** → shareable link, also used in Opportunities and Browse. |
| 04 | Four moments | **Loading:** placeholder project cards. **Nothing there:** "No reviewed projects yet. Get your first review to unlock your profile." **Fails:** "This profile couldn't load. Try again." **Works:** projects with score, the Mentor verified badge and the mentor's name. |
| 05 | Concept Sketch | One open item: the look of the Mentor verified badge. Everything else follows the house rules. |
| 06 | Will not do | No CV upload. No employer ratings. No leaderboard. |
| 07 | A stranger must be able to | Open the link and see who vouched for her and how ready she is. |
| 08 | What it says | **Mentor verified**, **Readiness score**, **Publish profile**, **Copy link**. |

### Screen 8: Opportunities (Graduate)

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Yusra**, with a verified profile. Most "junior" postings elsewhere ask for years of experience, so she does not know which employers really hire juniors. |
| 02 | HMW. The one job | Show only real entry-level roles and paid tasks she can apply to with her verified profile. |
| 03 | Map | Verified profile → **Opportunities** → Role detail → Apply → the employer's dashboard (13). |
| 04 | Four moments | **Loading:** "Finding roles that fit you...". **Nothing there:** "No matching roles yet. We'll tell you when one fits." **Fails:** "We couldn't load roles. Try again." **Works:** role cards with title, company, pay, skills match and an Apply button. |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No unpaid roles. No roles that ask for years of experience. No CV upload to apply. No auto-reject emails. |
| 07 | A stranger must be able to | Apply to one role with one tap. |
| 08 | What it says | **Apply with my profile**, **Paid task**, **Entry level**. Not "Submit application". |

### Screen 9: Mentor Setup

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Saif**, a senior with very little free time, worried that mentoring will take hours. |
| 02 | HMW. The one job | Verify his experience and set how much time he gives. |
| 03 | Map | Sign up → **Mentor setup** → Mentor dashboard. |
| 04 | Four moments | **Loading:** "Saving...". **Nothing there:** "Add your experience." **Fails:** "We couldn't verify you yet. We'll email you." **Works:** "You're verified. Your first reviews will appear on your dashboard." |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No payments. No long-term mentoring commitment. No chat with graduates. |
| 07 | A stranger must be able to | Set his weekly availability. |
| 08 | What it says | **Hours per week**, **Verify my experience**, **Save availability**. |

### Screen 10: Mentor Dashboard and Review Form

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Saif**. Reviewing messy portfolios takes too long and he cannot judge job-readiness from a CV. |
| 02 | HMW. The one job | Let him review one project in 15-20 minutes with a structured form. |
| 03 | Map | Mentor setup → **Dashboard** → Review form → Review sent. The work and the form sit side by side. |
| 04 | Four moments | **Loading:** "Opening the project...". **Nothing there:** "No submissions right now. We'll tell you when one arrives." **Fails:** "We couldn't save your review. Your notes are kept." **Works:** "Review sent to [graduate]." with credit added to his profile. |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No open-ended mentoring. No chat. No payments. |
| 07 | A stranger must be able to | Finish one review: rubric, score and written feedback. |
| 08 | What it says | **Readiness score**, **Strengths**, **What to improve**, **Send review**, **Recommend to employers**. |

### Screen 11: Employer Setup

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Ali**, HR. He has a flood of resumes and no way to say what kind of junior he actually needs. |
| 02 | HMW. The one job | Register the company and say what he is looking for. |
| 03 | Map | Sign up → **Employer setup** → Post a role. |
| 04 | Four moments | **Loading:** "Saving...". **Nothing there:** "Tell us about your company." **Fails:** "We couldn't save. Try again." **Works:** "Company ready. Post your first role." |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No company marketing page. No ads. No payments. |
| 07 | A stranger must be able to | Register the company alone. |
| 08 | What it says | **Company name**, **What do you need?**, **Save and continue**. |

### Screen 12: Post a Role / Paid Task

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Ali**. He wants a reliable junior fast, and does not want to filter hundreds of CVs. |
| 02 | HMW. The one job | Let him post an entry-level role or a paid task in under 3 minutes. |
| 03 | Map | Employer setup or Dashboard → **Post a role** → Preview → Posted → Dashboard. |
| 04 | Four moments | **Loading:** "Posting...". **Nothing there:** blank form with an example posting. **Fails:** "We couldn't post. Your draft is saved." **Works:** "Posted. Mentor-verified graduates can see it now." |
| 05 | Concept Sketch | **Yes, this changes `design.md`.** Job posting was marked as a non-goal. Update the non-goals using the rules in section 5. |
| 06 | Will not do | No unpaid postings. No years-of-experience field. No public listing outside the platform. No payments through the platform. |
| 07 | A stranger must be able to | Publish one posting alone. |
| 08 | What it says | Fields: **Title**, **Type** (Entry-level role / Paid task), **Skills**, **Pay**, **Location**, **Deadline**. Button: **Post role**, not Submit. |

### Screen 13: Employer Dashboard (Postings and Applicants)

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Ali**. Applicants arrive, but he cannot tell who is really ready. |
| 02 | HMW. The one job | Show each posting with its applicants sorted by readiness score and mentor review. |
| 03 | Map | Post a role → **Dashboard** → Candidate view. |
| 04 | Four moments | **Loading:** placeholder rows. **Nothing there:** "No applicants yet. Your role is being shown to matching graduates." **Fails:** "We couldn't load your postings. Try again." **Works:** posting cards with applicant counts, and a list sorted by score. |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No auto-reject. No complex hiring pipeline, only Applied, Shortlisted, Hired. |
| 07 | A stranger must be able to | Shortlist one applicant. |
| 08 | What it says | **Applicants**, **Shortlist**, **Hire**, **Readiness score**. |

### Screen 14: Browse Graduates (Employer)

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Ali**, who wants to find juniors without waiting for applications. |
| 02 | HMW. The one job | Find verified graduates by role and skill. |
| 03 | Map | Dashboard → **Browse** → Candidate view. |
| 04 | Four moments | **Loading:** placeholder cards. **Nothing there:** "No matches. Try fewer filters." with the closest matches. **Fails:** "We couldn't load graduates. Try again." **Works:** graduate cards with score, Mentor verified badge and mentor name. |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No unverified graduates. No CVs. |
| 07 | A stranger must be able to | Find and open one candidate. |
| 08 | What it says | **Mentor verified**, **Readiness score**, **View profile**, **Invite to apply**. |

### Screen 15: Candidate View (Employer)

| # | Question | Answer |
|---|---|---|
| 01 | Proto Persona | **Ali**, deciding on one graduate. A CV cannot tell him whether she can do the work. |
| 02 | HMW. The one job | Let him decide with proof: the work, the score and the mentor's review. |
| 03 | Map | Dashboard or Browse → **Candidate view** → Shortlist, Contact or Hire. |
| 04 | Four moments | **Loading:** placeholder profile. **Nothing there:** "This profile isn't published." **Fails:** "We couldn't load this profile. Try again." **Works:** projects, score, mentor feedback and the action buttons. |
| 05 | Concept Sketch | No. |
| 06 | Will not do | No ratings of graduates by employers. No private notes shared with others. No payments. |
| 07 | A stranger must be able to | Shortlist, contact or hire a graduate. |
| 08 | What it says | **Shortlist**, **Contact**, **Hire**. The last step says **Confirm hire**, not Submit. |

---

## 8. Acceptance Criteria (full loop)

1. **Given** a verified mentor, **when** they finish a review, **then** the graduate sees the score and feedback, and can publish her profile.
2. **Given** a verified employer, **when** they try to post a role without pay, **then** the posting is blocked with a clear message.
3. **Given** a published posting, **when** a published, mentor-verified graduate opens Opportunities, **then** the role appears with a one-tap Apply button.
4. **Given** a graduate who applied, **when** the employer opens the dashboard, **then** she appears in the applicant list sorted by readiness score.
5. **Given** an employer on the candidate view, **when** they tap Confirm hire, **then** the graduate is notified and her status becomes Hired.
6. **Given** an unverified or unpublished graduate, **when** an employer browses, **then** she does not appear.

## 9. Open Decisions

| # | Decision | Proposal in this spec |
|---|---|---|
| 1 | Language | English, with plain labels. The slide's example used Urdu only. Update question 08 on every screen if you choose Urdu. |
| 2 | Review time | 48 hours, with reassignment if the mentor misses it |
| 3 | Mentor verification method | LinkedIn or company email (to decide) |
| 4 | Posting rules in section 5 | Paid only, no experience requirement, visible only to verified graduates |
| 5 | Badge design | Not decided |
| 6 | Who pays for the platform | Not decided |
| 7 | Fields at launch | Design and engineering only |
