# Legal drafts (NOT published, NOT legal advice)

These are plain-language starting points for the owner to review with a qualified professional before membership opens. Do not publish as-is.

## Terms (outline)
- FX Boot Camp is educational content. It is not financial, investment, tax or legal advice, and it does not promise profit.
- Trading leveraged products carries a high risk of loss.
- Charts, markets and paper trading are simulated. Results are not predictive.
- Membership: what is included, price, billing period, how to cancel, and what happens to access after cancelling.
- Coins have no cash value, are not transferable, and may be changed or ended with notice. Discount codes are single-use and can expire.
- Acceptable use, intellectual property of course content, limits of liability, governing law (owner to choose).

## Privacy (outline)
- Today the site stores progress, journal and settings in the learner's own browser (localStorage). Nothing is sent to a server.
- When accounts and payments are added: list what is collected (email, payment status from the payment provider), why, who processes it (for example Stripe), retention, and how to request deletion. Card details are handled only by the payment provider.
- Cookies and analytics: state whether any are used.

## Refunds (outline)
- Owner to choose: trial, refund window, and cancellation rules. State them in one short paragraph.

## Not built yet because they need your accounts or decisions
- Accounts and sync, payments, server-checked codes: need pricing and a Stripe account (see ROADMAP.md).
- Email sign-up: the form is built and hidden. Pick an email service, create a sign-up form, and put its URL in EMAIL_ENDPOINT in src/c-s8.js.
- Analytics: pick a privacy-friendly provider and decide the disclosure text before adding.
- Real market data: needs a data provider key and a small server, since keys cannot live in a static site.
