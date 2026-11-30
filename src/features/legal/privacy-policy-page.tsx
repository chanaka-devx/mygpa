import { LegalPage } from './legal-page'

const sections = [
  {
    heading: '1. Who this policy applies to',
    paragraphs: [
      'MCM GPA Tracker (“we”, “us”, “the app”) is operated by MCM. This policy explains how information is handled when you sign in with Google, sync GPA data to Google Drive, and use the hosted service at mygpa-six.vercel.app.',
      'By using the app, you agree to the practices described here. If you do not agree, do not sign in or use the service.',
    ],
  },
  {
    heading: '2. Information we handle',
    paragraphs: [
      'Google account information: your name, email address, and profile picture if Google provides it. We request the openid, email, and profile scopes only to identify you and personalize the app.',
      'GPA data you enter or generate: semester names and weights, module names, grades, credits, calculated SGPA and CGPA values, total credits, your selected GPA calculation method, the new-feature banner state, and feedback entries.',
      'Google Drive file details: the IDs of the “MyGPA” folder and the “GPA Data” spreadsheet created for your account.',
      'Session data: a random session ID, encrypted Google access and refresh tokens, token expiry time, and timestamps.',
      'Hosting request data: Vercel may process your IP address, browser user agent, timestamps, and requested URLs as part of normal hosting and security logging.',
    ],
  },
  {
    heading: '3. Where your data is stored',
    paragraphs: [
      'Your Google Drive: on first sync, the app finds or creates a folder named “MyGPA” and a spreadsheet named “GPA Data” inside it. The spreadsheet has tabs for Semesters, Modules, GradeScale, Settings, and Feedback. This is your data in your own Google account, and you can open, edit, or delete it at any time.',
      'Neon Postgres: session records are stored in a table named gpa_sessions. This table holds your name, email, encrypted Google tokens, the Drive folder and spreadsheet IDs, and timestamps. Sessions expire after 30 days, and signing out deletes the session record.',
      'Your browser: the localStorage key gpa-data caches app state so the interface loads immediately and local data can be migrated on first cloud sync. You can remove it by clearing site data for this app.',
      'Cookies: gpa_session is an httpOnly, Secure, SameSite=Lax session cookie. gpa_oauth is a short-lived encrypted cookie used only to validate Google OAuth state and PKCE during sign-in. We do not use advertising or analytics cookies.',
    ],
  },
  {
    heading: '4. How we use information',
    paragraphs: [
      'We use the information above to authenticate you, maintain your session, create and locate your Drive folder and spreadsheet, sync your GPA data, calculate analytics, remember your preferences, and protect the service from misuse.',
    ],
  },
  {
    heading: '5. Who we share information with',
    paragraphs: [
      'We do not sell your personal information, show ads, or run third-party analytics.',
    ],
    list: [
      'Google: for Google sign-in and for Drive/Sheets API access to the folder and spreadsheet you authorize.',
      'Vercel: to host the frontend and serverless API functions and process requests.',
      'Neon: to host the Postgres database that stores session and encrypted token records.',
      'Google Fonts: the app loads Roboto from Google Fonts, which may receive your IP address and request metadata.',
    ],
  },
  {
    heading: '6. Retention and deletion',
    paragraphs: [
      'Sessions expire automatically after 30 days or when you sign out. Your Google Sheet and folder remain until you delete them. Feedback entries remain in your “GPA Data” spreadsheet until you delete them there. Local cache remains until you clear site data in your browser.',
      'To remove your data completely: revoke the app’s access in your Google account settings, delete the “MyGPA” folder from Google Drive, sign out of the app, and clear this site’s data in your browser.',
    ],
  },
  {
    heading: '7. Security',
    paragraphs: [
      'Traffic is served over HTTPS. Google tokens are encrypted at rest with AES-256-GCM using a server-side secret. Session cookies are httpOnly and Secure, and OAuth requests use state and PKCE.',
      'No system can be guaranteed completely secure. You are responsible for protecting your Google account and for reviewing the permissions you grant.',
    ],
  },
  {
    heading: '8. Children’s privacy',
    paragraphs: [
      'The app is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has signed in, revoke the app’s Google access and delete the associated Drive folder.',
    ],
  },
  {
    heading: '9. Changes to this policy',
    paragraphs: [
      'We may update this policy as the app changes. The “Last updated” date at the top will reflect the latest version.',
    ],
  },
  {
    heading: '10. Contact',
    paragraphs: [
      'MCM can be contacted at mcmstack@gmail.com.',
    ],
  },
]

export function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="30 November 2026"
      intro="This policy describes what information MCM GPA Tracker handles, why it is handled, where it is stored, and how you can remove it."
      sections={sections}
    />
  )
}
