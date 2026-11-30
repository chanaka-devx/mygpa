import { LegalPage } from './legal-page'

const sections = [
  {
    heading: '1. Acceptance of terms',
    paragraphs: [
      'These Terms and Conditions (“Terms”) govern your use of MCM GPA Tracker, operated by MCM (“we”, “us”, “the app”). By signing in or using the app, you agree to these Terms.',
      'If you do not agree, do not use the app.',
    ],
  },
  {
    heading: '2. What the app provides',
    paragraphs: [
      'The app lets you sign in with Google, create a “MyGPA” folder and a “GPA Data” spreadsheet in your Google Drive, record semesters and modules, calculate GPA metrics, explore analytics, and edit grade-scale and semester-weight settings.',
      'Data is synced to the Google spreadsheet you authorize. The app does not issue official academic records.',
    ],
  },
  {
    heading: '3. Eligibility',
    paragraphs: [
      'You must be at least 13 years old and able to sign in with a Google account. You must also comply with Google’s applicable terms when using Google sign-in, Drive, and Sheets.',
    ],
  },
  {
    heading: '4. Your account and your data',
    paragraphs: [
      'You remain responsible for the accuracy of the grades, credits, weights, and other information you enter. You grant the app permission to create, read, update, and organize the specific Drive folder and spreadsheet described above.',
      'You own your GPA data. We do not claim ownership of it. Our limited permission exists only to provide the service you request.',
    ],
  },
  {
    heading: '5. Acceptable use',
    paragraphs: [
      'You agree not to use the app for unlawful purposes, to interfere with its operation, to access accounts or data you do not own, to abuse Google APIs, to scrape or overload the service, or to attempt to gain unauthorized access to our systems.',
    ],
  },
  {
    heading: '6. Third-party services',
    paragraphs: [
      'The app depends on Google, Vercel, Neon, and Google Fonts. Their services and terms may apply to your use of them. We are not responsible for outages or changes in third-party services outside our control.',
    ],
  },
  {
    heading: '7. Intellectual property',
    paragraphs: [
      'The app’s software, design, branding, and documentation are owned by MCM or its licensors. You may use them only as permitted by these Terms. Your own data remains yours.',
    ],
  },
  {
    heading: '8. Accuracy of calculations',
    paragraphs: [
      'GPA values are calculated from the inputs you provide using the formulas implemented in the app. Results are estimates for tracking and planning only. Always verify official GPA, graduation, and academic-standing information with your institution.',
    ],
  },
  {
    heading: '9. Availability and changes',
    paragraphs: [
      'We may update, suspend, or discontinue features at any time. We aim to keep the service available but do not guarantee uninterrupted or error-free operation.',
    ],
  },
  {
    heading: '10. Termination',
    paragraphs: [
      'You can stop using the app at any time by revoking its Google access, deleting the “MyGPA” folder from Drive, signing out, and clearing this site’s browser data.',
      'We may restrict or terminate access if we reasonably believe you have violated these Terms or abused the service.',
    ],
  },
  {
    heading: '11. Disclaimers',
    paragraphs: [
      'The app is provided “as is” and “as available”. To the maximum extent permitted by law, we disclaim implied warranties of merchantability, fitness for a particular purpose, and non-infringement.',
    ],
  },
  {
    heading: '12. Limitation of liability',
    paragraphs: [
      'To the maximum extent permitted by Sri Lankan law, MCM is not liable for indirect, incidental, special, or consequential damages, lost data, lost profits, or academic decisions made in reliance on calculated results.',
      'Nothing in these Terms excludes liability that cannot lawfully be excluded.',
    ],
  },
  {
    heading: '13. Governing law',
    paragraphs: [
      'These Terms are governed by the laws of Sri Lanka, without regard to conflict-of-law principles.',
    ],
  },
  {
    heading: '14. Contact',
    paragraphs: [
      'MCM can be contacted at mcmstack@gmail.com.',
    ],
  },
]

export function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated="30 November 2026"
      intro="These Terms govern your use of MCM GPA Tracker. Please read them before signing in or entering academic data."
      sections={sections}
    />
  )
}
