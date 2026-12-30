// legal-pages.js
// Legal page content for Startlet: privacy, AI acceptable use, cookies, refunds,
// accessibility and the consent texts shown in the app.

export const LAST_UPDATED = "December 2026";

/* ============================================================
   PRIVACY POLICY
   ============================================================ */
export const PRIVACY_POLICY = [
  { t: "Who we are",
    d: "Startlet ('we', 'us') provides educational content and tools about entrepreneurship for teenagers. " +
       "The data controller responsible for your personal data is Startlet, contactable at support@startlet.app." },

  { t: "Age requirements — please read first",
    d: "This service is intended for users aged 13 and over. We do not knowingly collect personal data from " +
       "children under 13. If you are under 13, do not create an account or submit any information. " +
       "If we learn we have collected data from a child under 13 without verified parental consent, we will delete it promptly. " +
       "In some countries the minimum age for consenting to data processing is higher (up to 16 in parts of the EU/EEA); " +
       "if you are under that age in your country, you need your parent or guardian's permission to use this service. " +
       "A parent or guardian can contact us at support@startlet.app to review, correct, or delete their child's data." },

  { t: "What data we collect",
    d: "Account data: your name, email address and profile photo, received from Google when you sign in with Google. " +
       "We do not receive or store your Google password. " +
       "Usage data you create: which business-path steps you mark complete, your selected country, the fact and time " +
       "of your acceptance of these terms, posts you publish to the community feed, and any leaderboard entry you submit. " +
       "Your personal checklist, the people you block, the posts you hide, and the reports you send about a post or reply. " +
       "Content you type into the AI mentor or AI content tool, which, together with the business path and chapter you are on when you use the mentor, is sent to Google's Gemini API to generate a response. " +
       "Photos you attach to a message to the AI mentor: sent to an AI provider (Google Gemini, or Cloudflare Workers AI " +
       "as an automatic fallback) so it can respond to what's in the photo. We do not store these photos ourselves. " +
       "Technical data: standard server logs (IP address, browser type, timestamps) kept by our hosting and infrastructure " +
       "providers for security and reliability. We do not run advertising trackers or third-party analytics." },

  { t: "Why we process it, and on what legal basis",
    d: "To provide the service you asked for (creating your account, saving your progress, showing the feed) — " +
       "performance of a contract with you. " +
       "To generate AI responses when you use the mentor or content tool — performance of a contract, at your request. " +
       "To keep the service secure and prevent abuse — our legitimate interests. " +
       "To meet legal obligations, such as responding to lawful requests or keeping records of consent — legal obligation. " +
       "We do not sell your personal data, and we do not use it for behavioural advertising." },

  { t: "Who we share it with",
    d: "Google Firebase (Google Ireland Ltd / Google LLC) — authentication, database hosting and web hosting. " +
       "Google Gemini API — receives the text you submit to the AI mentor or content tool in order to generate a reply. " +
       "Cloudflare, Inc. — runs the server-side function that passes your AI requests to Google and returns the reply. " +
       "Cloudflare Workers AI — if Google's Gemini API is unavailable, your request may instead be processed by " +
       "Cloudflare's own AI model (Llama 3.3) running on Cloudflare's infrastructure, as an automatic fallback. " +
       "Creem (our payment provider and Merchant of Record) — if you buy a paid plan, Creem processes the payment, " +
       "your billing details and the sales tax. We never see or store your full card details. " +
       "These providers process data on our behalf under their own data processing terms. " +
       "We do not share your data with anyone else except where required by law." },

  { t: "International data transfers",
    d: "Our providers store and process data on servers that may be located outside your country, including in the " +
       "European Union and the United States. Where data is transferred out of the EEA, UK or Israel, our providers rely on " +
       "recognised safeguards such as the European Commission's Standard Contractual Clauses and, where applicable, " +
       "the EU-US Data Privacy Framework." },

  { t: "How long we keep it",
    d: "Account data and progress: for as long as your account exists. " +
       "Feed posts and leaderboard entries: until you delete them or your account. " +
       "Reports you send: until you delete your account or we have dealt with them. A report includes a copy of the reported text, " +
       "which we may keep while we review it even if the original is deleted. " +
       "AI conversations: not stored by us after the reply is returned; your provider (Google) may retain them " +
       "according to their own API terms. " +
       "Server logs: retained by our providers for a limited period for security purposes. " +
       "You can delete your account and all associated data yourself at any time from Profile > Delete my account, " +
       "or ask us to do it for you at support@startlet.app." },

  { t: "Your rights",
    d: "Depending on where you live, you may have the right to access the personal data we hold about you, to correct it, " +
       "to delete it, to restrict or object to how we use it, to receive a copy in a portable format, and to withdraw consent " +
       "where we rely on it. You can exercise the access and deletion rights directly in the app, at any time, from " +
       "Profile: \"Download my data\" gives you a copy of everything we hold about you, and \"Delete my account\" " +
       "permanently deletes your account and all of its data. " +
       "If you are in the EEA or UK (GDPR): you also have the right to lodge a complaint with your local supervisory authority. " +
       "If you are in California (CCPA/CPRA): you have the right to know what personal information we collect and to request " +
       "its deletion, and the right not to be discriminated against for exercising those rights. We do not sell or share " +
       "personal information as those terms are defined under the CCPA. " +
       "If you are in Israel (Protection of Privacy Law, as amended by Amendment 13): you have the right to review data held " +
       "about you and to request its correction or deletion. " +
       "To exercise any of these rights, email support@startlet.app. We will respond within the time required by the applicable law." },

  { t: "Security",
    d: "We use HTTPS throughout, rely on Google's authentication rather than storing passwords ourselves, and restrict " +
       "database access with server-side security rules so that each user can only read and write their own data " +
       "(with the community feed and leaderboard being deliberately public to signed-in users). " +
       "No system is perfectly secure, and we cannot guarantee absolute security." },

  { t: "Changes to this policy",
    d: "We may update this policy. If we make a significant change, we will update the date at the top and, where " +
       "appropriate, notify you in the app. Continued use after an update means you accept the updated policy." },

  { t: "Contact",
    d: "Questions, requests, or complaints about privacy: support@startlet.app." },
];

/* ============================================================
   ACCEPTABLE USE POLICY — AI MENTOR AND AI CONTENT TOOL
   ============================================================ */
export const ACCEPTABLE_USE_POLICY = [
  { t: "What this policy covers",
    d: "This Acceptable Use Policy applies to Startlet's AI features: the AI mentor (including any photos you attach " +
       "to a message) and the AI content tool (captions, video hooks, scripts, hashtags, bios, outreach messages and " +
       "any other drafts it writes). It covers what you submit to these tools and what you ask them to generate. " +
       "It forms part of our Terms of Use. By using the AI mentor or the AI content tool you agree to follow it." },

  { t: "Permitted use",
    d: "You may use the AI mentor and the AI content tool only to learn about and run a legitimate small business, for example: " +
       "asking questions about starting, pricing, marketing or managing a business; getting feedback on a photo of your " +
       "own product, design, price list or shop page; and drafting marketing text for your own lawful products or services. " +
       "Always review and edit what the AI writes before you use it. You are responsible for how you use the output." },

  { t: "Sexually explicit and NSFW content is strictly prohibited",
    d: "You must not submit, and must not ask the AI mentor or the AI content tool to generate, any sexually explicit or " +
       "NSFW (not safe for work) content. This includes: pornographic or sexually explicit text; nudity or sexual images; " +
       "sexually suggestive or erotic content; sexual role-play or sexual chat; descriptions of sexual acts; and content that " +
       "sexualises any person. Any sexual content involving anyone under 18 is absolutely prohibited. " +
       "This applies to text and to photos, to every user whatever their age, and however the request is framed — " +
       "including as a joke, as fiction, as a test, or as content for a business, product or advertisement. " +
       "Products or services of an adult or sexual nature are not supported, and the AI tools will not write content for them." },

  { t: "Other prohibited submissions",
    d: "You must not submit to the AI mentor or the AI content tool: " +
       "personal information about yourself or anyone else, such as full names, home or school addresses, phone numbers, " +
       "ID or official documents, passwords or payment card details; " +
       "photos of faces or of other people, school uniforms, or anything that could identify you, your home or your school; " +
       "content that harasses, bullies, threatens or demeans anyone, or that promotes hate based on race, ethnicity, " +
       "religion, gender, sexual orientation, disability or any other protected characteristic; " +
       "violent or graphic content, or content that encourages self-harm, suicide or eating disorders; " +
       "requests to promote, sell or obtain illegal or age-restricted goods or services, such as drugs, weapons, alcohol, " +
       "tobacco, vapes or gambling; " +
       "requests to plan or carry out anything illegal, including fraud, scams, phishing, money laundering or hacking; " +
       "content that infringes someone else's copyright, trademark or other rights, such as copying another brand's logo, " +
       "name or designs; " +
       "and any attempt to get around these rules or the tools' safety instructions (\"jailbreaking\")." },

  { t: "Prohibited generation and use of output",
    d: "You must not ask the AI tools to generate, and must not use their output for: " +
       "any of the prohibited content described above; " +
       "fake reviews, fake testimonials or fake endorsements; " +
       "misleading or deceptive advertising, false claims about a product, or get-rich-quick promises; " +
       "medical, health, legal or financial claims presented as professional advice; " +
       "impersonating another person, brand or business; " +
       "spam or mass unsolicited messages; " +
       "or content meant to bully, embarrass or target a specific person." },

  { t: "Automated or commercial misuse",
    d: "Do not use bots, scripts or any automated means to send requests to the AI tools, do not resell or share access " +
       "to them, and do not use them to build or train a competing product or AI model." },

  { t: "How we enforce this policy",
    d: "The AI tools are instructed to refuse requests that break this policy, and our AI providers apply their own " +
       "safety filters. We may block, refuse or remove any request or output that breaks this policy. " +
       "If you break this policy we may warn you, restrict your access to the AI tools, or suspend or permanently close " +
       "your account, without prior notice. Where the law requires it — in particular for any content that sexually " +
       "exploits children — we will report it to the relevant authorities." },

  { t: "Our AI providers' rules also apply",
    d: "Requests to the AI tools are processed by Google's Gemini API and, as an automatic fallback, by Meta Llama " +
       "models running on Cloudflare Workers AI. Your use must also comply with Google's Generative AI Prohibited Use " +
       "Policy and Meta's Llama Acceptable Use Policy. Startlet is an independent product built on these third-party AI " +
       "models. It is not affiliated with, endorsed by or sponsored by Google, Meta or Cloudflare." },

  { t: "Reporting a problem",
    d: "To report a post or reply in the community feed, use the Report option in the menu next to it. " +
       "If the AI tools produce anything inappropriate, or you see someone misusing Startlet in another way, email support@startlet.app " +
       "with a short description of what happened. We review every report." },

  { t: "Changes to this policy",
    d: "We may update this policy. The date at the top shows when it last changed. Continued use of the AI tools after " +
       "an update means you accept the updated policy." },
];

/* ============================================================
   COOKIE POLICY
   ============================================================ */
export const COOKIE_POLICY = [
  { t: "Do we use cookies?",
    d: "We use only what is strictly necessary to make the service work. Specifically: " +
       "authentication tokens (set by Google Firebase so you stay signed in), and local browser storage " +
       "used to remember your progress instantly while it syncs, and your answers to the 'Which business fits you?' questions. " +
       "We do not use advertising cookies, analytics cookies, social media pixels, or any tracking that follows you " +
       "across other websites." },

  { t: "Do we need your consent?",
    d: "Under EU/UK rules (the ePrivacy Directive) and Israeli guidance, consent is required for cookies that are not " +
       "strictly necessary for a service the user has requested. Because we currently use only strictly necessary " +
       "storage, a cookie consent banner is not required for our current setup. " +
       "This changes the moment we add analytics, advertising, or any third-party tracking — at that point we must " +
       "show a consent banner with a genuine 'reject' option before those cookies are set. " +
       "If we add any such tool, this policy will be updated and a consent banner will appear." },

  { t: "Managing storage",
    d: "You can clear cookies and local storage at any time through your browser settings. Doing so will sign you out " +
       "and clear locally cached progress (your synced progress will reload when you sign in again)." },
];

/* ============================================================
   REFUND POLICY
   ============================================================ */
export const REFUND_POLICY = [
  { t: "Plans and prices",
    d: "Startlet is a paid subscription (Startlet Pro) with no free plan. It costs $4.99 per month or $29.99 per year " +
       "(US dollars). The exact price, billing frequency and anything included are always shown on the checkout screen " +
       "before you pay." },

  { t: "Free trial",
    d: "Startlet Pro starts with a 3-day free trial. You are not charged during the trial. If you cancel before the " +
       "trial ends, you pay nothing. If you don't cancel, the subscription starts automatically at the end of the trial " +
       "at the price and billing frequency you chose, and that is shown on the checkout screen before you start the trial." },

  { t: "Who processes payments",
    d: "Payments are processed by Creem, our online reseller and Merchant of Record. Creem handles billing, payment " +
       "security and sales tax, and your receipt will come from Creem. We never see or store your full card details." },

  { t: "Cancelling a subscription",
    d: "You can cancel at any time from your profile or from the customer portal link in your receipt. When you cancel, " +
       "you keep access until the end of the period you already paid for, and you will not be charged again." },

  { t: "What you see before paying",
    d: "Before any purchase or subscription is confirmed, we clearly display, on the payment screen itself: " +
       "the total price including tax; the billing frequency for a subscription; and — where payment is split into " +
       "instalments — the number of instalments, the exact amount of each instalment, and the total amount payable " +
       "across all instalments. You will not be charged until you have seen those figures and confirmed." },

  { t: "Right of cancellation",
    d: "Consumers in the EU/UK generally have a 14-day right of withdrawal on distance purchases; " +
       "consumers in Israel have cancellation rights under the Consumer Protection Law. " +
       "For digital content delivered immediately, that right can be lost once you begin accessing the content and " +
       "have agreed to that — where this applies, we will say so clearly at checkout before you confirm. " +
       "Subscriptions can be cancelled at any time and will remain active until the end of the paid period." },

  { t: "How to request a refund",
    d: "Email support@startlet.app with your account email and the reason for the request. We will respond within 3 business days " +
       "and, where a refund is due, issue it to the original payment method." },

  { t: "Users under 18",
    d: "If a purchase was made by a minor without their parent or guardian's permission, contact us at support@startlet.app " +
       "and we will refund it." },
];

/* ============================================================
   ACCESSIBILITY STATEMENT
   ============================================================ */
export const ACCESSIBILITY_STATEMENT = [
  { t: "Our commitment",
    d: "We want Startlet to be usable by as many people as possible, including people using screen readers, " +
       "keyboard-only navigation, screen magnification, or reduced-motion settings. We treat accessibility as " +
       "ongoing work, not a one-time task." },

  { t: "Conformance status",
    d: "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA. " +
       "We believe the app substantially conforms, but it has not been independently audited, and some areas " +
       "may fall short. Israeli websites serving the Israeli public are additionally subject to standard IS 5568, " +
       "which is based on WCAG 2.0 Level AA." },

  { t: "What has been implemented",
    d: "Semantic HTML with headings in logical order; text contrast meeting WCAG AA in both light and dark themes; " +
       "automatic support for the system light/dark preference; full keyboard operation with visible focus indicators; " +
       "form fields with associated labels; buttons with descriptive names rather than generic 'click here' text; " +
       "text that scales with browser zoom without breaking the layout; a responsive layout from small phones to desktop; " +
       "no flashing content and no auto-playing motion; and respect for the prefers-reduced-motion setting. " +
       "All informative illustrations carry text alternatives and are accompanied by a written explanation, " +
       "so no information is conveyed by image alone." },

  { t: "Known limitations",
    d: "Diagram illustrations convey information visually; each has a text alternative and surrounding explanation, " +
       "but complex layouts may still be harder to follow with a screen reader. " +
       "Content generated by the AI tools cannot be checked for accessibility in advance. " +
       "Third-party sites we link to are outside our control and may not be accessible." },

  { t: "Feedback and reporting a problem",
    d: "If you hit an accessibility barrier, tell us the page you were on, what you were trying to do, and what " +
       "assistive technology you use, and we will work to fix it: support@startlet.app. " +
       "We aim to respond promptly." },

  { t: "Accessibility coordinator",
    d: "Contact: support@startlet.app." },
];

/* ============================================================
   CONSENT TEXT FOR FORMS
   ============================================================ */
export const CONSENT_TEXT = {
  // Shown at the sign-up gate, next to a checkbox that must be actively ticked.
  signup:
    "I confirm I am 13 or older (and, if under 18, that my parent or guardian agrees to my use of this service). " +
    "I have read and accept the Terms of Use and the Privacy Policy, including how my data is used and shared as " +
    "described there.",

  // Shown above the community feed composer.
  feedPost:
    "Anything you post here is visible to every signed-in user of Startlet. Do not post your full name, phone number, " +
    "address, school, payment details, or anyone else's personal information.",

  // Shown above the leaderboard submission form.
  leaderboard:
    "Your entry — including your name, business type, reported sales figure and any link you provide — will be visible " +
    "to all signed-in users. Sales figures are self-reported and are not verified by us.",

  // Shown above the AI mentor and AI content tool inputs.
  aiTools:
    "What you type here is sent to Google's Gemini API to generate a reply. This includes any photos you attach. " +
    "Do not enter personal, financial, or confidential information. Sexually explicit or NSFW content is not allowed, " +
    "in what you send or in what you ask for. AI responses can be wrong — check anything important before acting on it.",
};
