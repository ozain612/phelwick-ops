# Phelwick Ops

**The control console for an outreach engine my own company uses. A human approves every step.**

Front end and hosting (Vercel). The engine behind it is [phelwick-v3](https://github.com/ozain612/phelwick-v3).

<p align="center">
  <img src="docs/research-queue.png" alt="Research queue" width="49%">
  <img src="docs/draft-approval.png" alt="Draft approval" width="49%">
</p>
<p align="center">
  <img src="docs/candidates.png" alt="Candidates" width="49%">
  <img src="docs/outbox.png" alt="Outbox" width="49%">
</p>

<!-- Before publishing: make sure every screenshot has no real names, emails or companies -->

Finding the right people, researching them and writing a personal email to each is hours of repetitive work. This does the heavy lifting while I stay in control.

1. **Candidates:** bots find possible targets. I keep or discard each one.
2. **Research:** each kept target is researched and rated **High, Medium or Low** for the chance of getting them. I approve or reject.
3. **Email entry:** if no address was found, I add it myself.
4. **Draft approval:** two different emails are drafted. I pick one, choose the sender and approve.
5. **Outbox:** sent emails and replies are tracked, with a 3-minute undo for recent actions.

A single static page with no build step, plus a small serverless proxy that keeps the backend and its credentials away from the browser.

JavaScript · Vercel · Google Apps Script

<!-- TODO: license -->

*Solo project by Omar Zain Hassan.*
