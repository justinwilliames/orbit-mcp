# Trial-to-paid: the seven-email sequence that converts 20%+ of free users

_Trial conversion is the most financially leveraged flow in SaaS. Every percentage point compounds directly against CAC. Here's the seven-email sequence that reliably moves trial conversion from 5% to 20%+._

Category: programs · Reading time: 9 min · Updated: 25 April 2026

Related Orbit skills: [`lifecycle-design`](https://github.com/justinwilliames/orbit-mcp/blob/main/skills/lifecycle-design.md), [`email-production-system`](https://github.com/justinwilliames/orbit-mcp/blob/main/skills/email-production-system.md)

A free trial is a deadline. Someone signs up, gets 14 days of unrestricted access, and at the end of it either becomes a paying customer or doesn't. Inside that window you have roughly seven moments to make the case. Most programs hit three of them: a welcome, a random tip, a day-before-expiry reminder, and wonder why their conversion rate stalls under 10%. This is the seven-message sequence that covers every conversion moment, and the trigger logic that makes it work.

## Why this is the email flow that moves the most money

Trial-to-paid is the moment a free user decides to start paying. It's the conversion event that turns acquisition spend into revenue, and every percentage point of it scales linearly with whatever you're spending to bring users in.

Here's the maths in plain numbers. Spend $500K a month on paid acquisition with a trial-to-paid rate of 8%, and you're paying for eight paying customers per hundred trial signups. Lift that to 16%. Same ad budget, same traffic. And you've doubled revenue without spending another dollar. No other lifecycle flow has a return profile that looks like this. Welcome flows nudge activation. Win-back flows resurrect ghosts. Trial-to-paid is the one that decides whether the business model works.

> A 2-point lift on a $500K ad budget is $120K a month. That's before the downstream compounding on retention of the converted cohort. Very few lifecycle investments have this shape of return.

Most trial flows are thin because they were built early, when nobody on the team yet knew what actually drove conversion. Three emails got bolted on, the team moved to other priorities, and the flow has been quietly underperforming ever since. The fix isn't more emails. It's the right seven, at the right trigger points, each doing one specific job. A good trial program treats conversion, not send volume, as the metric that matters.

## The seven messages, in order

Each message has one job. If you can't state it in a sentence, the message shouldn't be in the sequence.

**Message 1: welcome (Day 0).** Fires within minutes of signup. Subject: "Welcome to [product]. Here's how to get started". Content: the single first action that produces value (not a feature tour, not a 12-link nav menu). Help docs link if useful. No hard sell. Job: move the user from signup to first-action as fast as possible. The window of highest intent is right now, not tomorrow morning.

**Message 2: first-action confirmation (on completion).** A behaviour-triggered email, meaning it fires off something the user did, not off a clock, sent the moment they complete the first action. Subject: "You're in. Here's what to try next". Content: celebrate the action, suggest the second one. Confirms the user is on the rails and nudges them deeper.

**Message 3: activation nudge (Day 3, only if first-action not completed).** Subject: "Stuck? Here's the two-minute getting-started guide". Content: re-surface the first action with more support. Video, screenshots, an offer of human help. Cuts bait on users who've already mentally checked out, rescues the ones who can still be saved.

**Message 4: use-case expansion (Day 5).** Subject: "How [similar company] uses [product]". Content: two or three specific use cases with concrete outcomes. Social proof, case study, aspirational usage. Job: help the user see how the product fits their context past the basic first action.

**Message 5: midpoint check-in (Day 7 of 14).** Subject: "How's the trial going?". Content: a gentle ask: any questions, offer of a call (especially for higher-ACV accounts, meaning higher-revenue customers worth a sales touch), a link to relevant case studies. Human tone. Not a sales sequence in disguise. Users smell that immediately.

**Message 6: expiry warning (Day 11 or 12).** Subject: "Your trial ends in [3/2] days". Content: clear expiry date, what happens at the end, one-click upgrade path. This is the highest-converting single email in the sequence. Loss aversion does the work. Users who were ambivalent about losing access suddenly aren't.

**Message 7: last chance / post-expiry win-back (Day 14 or 15).** Subject: "Your trial ended. Pick up where you left off". Content: final upgrade prompt, optionally a small incentive like an extended trial or discount on first month. If the user doesn't convert within seven more days, move them to a lower-frequency win-back cadence and stop hammering.

> **Branching on behaviour**
> Messages 1, 4, 5, 6, 7 are time-based. They fire off a clock. Messages 2 and 3 are behaviour-triggered on whether the first action completed. Users who activate get message 2 and skip message 3; users who don't get message 3 and skip message 2. The branching handles activated and dormant users without doubling up on touches, which is what kills trust faster than any subject line.

## The decision that anchors everything: what counts as activation

Notice how messages 1, 2, and 3 all hinge on a thing called "the first action". That's your **activation event**: the specific in-product behaviour that signals a user has crossed from tyre-kicker to genuine prospect. Pick it correctly and every downstream message has a clear purpose. Pick it wrong and you're optimising the entire sequence for the wrong behaviour, which is worse than having no sequence at all.

A good activation event has three properties.

**Specific.** "Send your first message", not "Explore the product". If you can't name the click, it's not specific enough.

**Correlated with conversion.** Users who do this action convert at 2–3x the rate of users who don't. Verify with a cohort analysis, comparing conversion rates across the group that did and didn't do the action, not with team consensus about which action sounds plausible.

**Achievable in under five minutes.** Longer, and the trial user quits before completing it. The whole flow loses its anchor and you're back to vibes.

The aha-moment guide covers how to identify this action from product data. For most products it's the third or fourth thing the product does, not the first. That's precisely why "click around and explore" is such a weak default prompt.

## When the trial isn't 14 days

The sequence above is tuned for a 14-day trial. Shorter or longer trials need adjustment, not a different sequence. The shape is the same; the spacing changes.

**7-day trial.** Compress messages 4 and 5, or drop message 4 entirely. Keep the expiry warning and post-expiry messages. Those do the heavy lifting regardless of trial length.

**30-day trial.** Stretch messages 3 and 4 out; add a second use-case expansion around day 15. The extra length dilutes urgency, so expect lower conversion unless the product genuinely requires the time to prove itself. A month-long trial for a tool the user understands in five minutes is a tax on conversion, not a feature.

**Freemium with no expiry.** "Freemium" meaning a free tier that doesn't end: think Slack's free workspaces, Notion's personal plan. Expiry-based messaging doesn't apply because there's no expiry. Replace with usage-threshold triggers ("You've hit 80% of your free limit") and feature-based upsells. Different flow, different guide.

Two edge cases that come up constantly. **Trial extensions** should re-fire the expiry warning at the new end date. Don't leave the user flapping without a clear new deadline. **Trial restarts** after a long gap should re-enter the sequence from message 1, treated as re-acquisition rather than continuation, with a check on message history so the user doesn't receive identical mid-trial content twice.

## Knowing whether it's actually working

Four numbers tell you whether the flow is doing its job. Skip past these and you're shipping copy on hope.

**Trial-to-paid conversion rate.** The headline. 20%+ is strong for B2B SaaS, 10–15% is typical, below 5% indicates either weak product-trial fit or a weak sequence. Compare against your own trajectory first; industry benchmarks vary too much by category, ACV, and trial length to be useful on their own.

**Activation rate by day 3.** The leading indicator that's almost always the biggest lever. Users who activate in the first 72 hours convert at 3–5x the rate of those who don't. Moving this number up usually outperforms any copy change on the later messages.

**Per-message conversion rate.** Which message actually triggered the upgrade click. Message 6 (expiry warning) typically drives 40–60% of conversions. Message 2 (activation confirmation) usually lands 10–20%. The others are smaller. If message 6 is delivering below 30%, the expiry warning needs rework before anything else gets touched.

Two knobs that come up constantly and deserve proper answers.

**Credit card up front, or not?** Card-required trials convert at roughly 2x the rate of no-card trials, but no-card trials get 3–4x more users into the top of the funnel. Net paid users is usually higher with no-card for product-led-growth motions (where the product itself sells the upgrade), and higher with card for higher-ACV B2B where sales team capacity is the binding constraint. Most programs default to no-card for reach and graduate to card-required when that calculus changes.

**Discount in the expiry message?** Test before committing. A small discount (10–15% off first month) can lift conversion 2–5 points. Larger discounts (25%+) tend to attract conversions you'd have gotten anyway, and quietly compress LTV: meaning the long-term revenue per customer drops because you've trained them to expect a lower price. Start without one. Add only if conversion stays under 10%, and measure LTV of discounted versus non-discounted converters before declaring victory.

The Lifecycle Strategy skill puts trial-to-paid as the highest-priority program for SaaS clients. The maths justify treating it as the first lifecycle investment: ahead of welcome, ahead of win-back, ahead of everything. Claude can design the trial-to-paid program end to end, covering segmentation, the six-message structure, and the metrics above, rather than you assembling it from a guide.

---
Canonical URL: https://github.com/justinwilliames/orbit-mcp/blob/main/docs/guides/trial-to-paid-conversion.md
Target query: saas trial to paid email sequence
