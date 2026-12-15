/**
 * External destinations referenced throughout the site copy.
 * Each one can be overridden without a code change by setting the matching
 * NEXT_PUBLIC_* environment variable (see .env.example). Until a real URL is
 * configured the link falls back to the help desk so no call to action dead-ends.
 */
const HELP_DESK_EMAIL = "success@APEXarsenal.us";

const env = (key: string, fallback: string) => process.env[key] || fallback;

const REGISTRATION_PORTAL = "https://ousd.appianportalsgov.com/4c7b1645-de77-425a-99a8-42c4ffcb0b2a-registration-portal";

export const links = {
  helpDeskEmail: HELP_DESK_EMAIL,
  helpDesk: `mailto:${HELP_DESK_EMAIL}`,
  solicitation: env("NEXT_PUBLIC_SOLICITATION_URL", "https://sam.gov/workspace/contract/opp/17f8feb450c74fdf98a1662fcb16d4bd/view"),
  slickSheet: env("NEXT_PUBLIC_SLICK_SHEET_URL", "/docs/APEX-Arsenal-Slick-Sheet-Dec-2026.pdf"),
  submissionChecklist: env("NEXT_PUBLIC_SUBMISSION_CHECKLIST_URL", "/docs/APEX-Arsenal-Submission-Checklist.pdf"),
  rubric: env("NEXT_PUBLIC_RUBRIC_URL", "/docs/APEX-Arsenal-Assessment-Rubric.pdf"),
  account: env("NEXT_PUBLIC_ACCOUNT_URL", REGISTRATION_PORTAL),
  submit: env("NEXT_PUBLIC_SUBMIT_URL", REGISTRATION_PORTAL),
  manageSubmission: env("NEXT_PUBLIC_MANAGE_SUBMISSION_URL", REGISTRATION_PORTAL),
  governmentMarketplace: env("NEXT_PUBLIC_GOVERNMENT_MARKETPLACE_URL", REGISTRATION_PORTAL),
  officeHours: env("NEXT_PUBLIC_OFFICE_HOURS_URL", "https://outlook.office365.us/book/APEXArsenalOfficeHours@theari.us/?ismsaljsauthenabled"),
  videoMarketplace: env("NEXT_PUBLIC_VIDEO_MARKETPLACE_URL", ""),
  videoSubmission: env("NEXT_PUBLIC_VIDEO_SUBMISSION_URL", ""),
  videoGovernment: env("NEXT_PUBLIC_VIDEO_GOVERNMENT_URL", ""),
};

/**
 * Registration and submissions opened 1 December 2026, so actions are live by
 * default. Setting NEXT_PUBLIC_SUBMISSIONS_OPEN=false grays out every submit /
 * manage / marketplace-access / explore action again and restores the notes.
 */
export const SUBMISSIONS_CLOSED = process.env.NEXT_PUBLIC_SUBMISSIONS_OPEN === "false";
export const OPENING_NOTE = "Note: Registration and submissions open 1 December, 2026";

/** True when a link is still pointing at the help-desk fallback. */
export const isFallback = (href: string) => href.startsWith("mailto:");
