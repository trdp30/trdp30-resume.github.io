# Job Application Email Template

A reusable, professional email for applying to a role from a job post (LinkedIn,
job board, referral, etc.). Keep it short, specific, and grounded — only claim
what is actually true (see `RESUME_MASTER_DATA.md` and the `resume-grounded-facts`
agent memory).

## How to use

1. Fill in the `{{PLACEHOLDERS}}`.
2. Keep the **post link** in the body so the recruiter knows exactly which role
   you're referencing.
3. Attach the **PDF** resume (DOCX only if they ask for an editable copy).
4. Put the recruiter's email in the **To:** line (take the exact address from the post).
5. Rewrite the middle paragraph for each role — pull 2–3 specific, true points
   that match that job's responsibilities.

---

## Template

**To:** `{{RECRUITER_EMAIL}}`
**Subject:** Application — {{ROLE_TITLE}}

Dear {{RECRUITER_NAME}},

I'm writing to apply for the {{ROLE_TITLE}} position shared in your recent {{POST_SOURCE}} post (ref: {{POST_LINK}}).

I bring {{YEARS}} years of experience building production web applications in {{CORE_STACK}}. {{TAILORED_PITCH — 2–3 sentences mapping your real experience to this job's responsibilities}}

I work fully remotely and am available to join immediately. My resume is attached for your review, and I would welcome the opportunity to discuss the role further at your convenience.

For additional context:
Portfolio — http://profile.trideep.co.in/
GitHub — https://github.com/trdp30
LinkedIn — https://linkedin.com/in/trideep-das-817962133

Thank you for your time and consideration.

Best regards,
Trideep Kumar Das
+91 9706055724 · trdp30@gmail.com

---

## Filled example — Frontend Engineer (React + TypeScript), ahoitech.in (Dec 2026)

**To:** `[email address printed in the post — @ahoitech.in]`
**Subject:** Application — Frontend Engineer (React + TypeScript)

Dear Afsana,

I'm writing to apply for the Frontend Engineer (React + TypeScript) position shared in your recent LinkedIn post (ref: https://lnkd.in/p/db3m8NXz).

I bring eight years of experience building production web applications in React and TypeScript. Most recently, I have focused on advisory and recommendation interfaces that surface the reasoning behind each suggestion, together with human review-and-approval workflows for AI-assisted output. Earlier, over several years at Talview, I built their assessment platform from the ground up — dashboards, candidate and assessment views, admin screens, and a shared component library — along with the RBAC and REST/GraphQL integration behind it.

I work fully remotely and am available to join immediately. My resume is attached for your review, and I would welcome the opportunity to discuss the role further at your convenience.

For additional context:
Portfolio — http://profile.trideep.co.in/
GitHub — https://github.com/trdp30
LinkedIn — https://linkedin.com/in/trideep-das-817962133

Thank you for your time and consideration.

Best regards,
Trideep Kumar Das
+91 9706055724 · trdp30@gmail.com

---

## Tips

- **Subject line:** `Application — {{ROLE_TITLE}}` is clean and scannable. You can
  append `· Immediate Joiner` if the post asks for one.
- **Tone:** professional but human — short sentences, no buzzword stuffing, no
  over-claiming. A recruiter skims; lead with the match, not your life story.
- **One ask:** a quick call. Don't bury it.
- **Grounding:** never add a skill or metric to match a JD that you don't have
  (e.g. Snowflake). State what's true and let it stand.
