# Sunset sequences: how to say goodbye without burning the list

_A sunset is the last-chance messaging to a dormant user before permanent suppression. Run it well and you recover 5–10% of the audience; run it badly and it's a complaint magnet. Here's the three-message structure._

Category: programs · Reading time: 8 min · Updated: 24 April 2026

Related Orbit skills: [`deliverability-management`](https://github.com/justinwilliames/orbit-mcp/blob/main/skills/deliverability-management.md), [`email-production-system`](https://github.com/justinwilliames/orbit-mcp/blob/main/skills/email-production-system.md)

Picture the bottom slice of your email list: the names that haven't opened a thing in six months. Every send to them costs you twice: you pay the per-message fee, and you pay deliverability tax because mailbox providers (Gmail, Outlook, Yahoo) read low engagement as low quality and route the rest of your sends accordingly. The hygiene policy says suppress. Most programs flinch and don't, because the list shrinks on the dashboard and someone notices. The sunset sequence is the compromise that actually works: three messages, escalating clarity, with a clean exit for anyone who doesn't want to be there.

## When the list is quietly dragging you down

Dormancy, the period a user has shown zero engagement, no opens, no clicks, no product activity, is the trigger. The right threshold depends on how often your product earns a check-in. Most consumer programs land at 180 days. A daily-use app might trip at 90. Annual-renewal products like tax software, where six months of silence is genuinely normal, push it out to 365 or more.

The list hygiene policy covers picking the right number for your product. Sunset runs *after* that threshold trips, immediately before permanent suppression: the database flag that stops marketing sends to a given address.

> Sunset is not about winning users back. That's the win-back sequence, which runs earlier. Sunset gives users who are already gone a clean way to say so, or a final, specific nudge if they want to stay.

## Day zero: ask the question, plainly

**Timing:** day 0. The day the dormancy threshold trips.

**Subject:** "Still want to hear from us?" or "Should we keep sending?"

**Content:** honest acknowledgement that they haven't been engaging. A clear yes/no ask. Two buttons: "Yes, keep me on the list" and "No, unsubscribe me." Optionally a frequency-reduction middle path ("Monthly only"): some users aren't leaving, they're drowning.

The honesty is the whole trick. Don't dress it up as a promotion. Don't lead with a "we miss you" guilt trip. "You haven't opened an email from us in six months. We're going to stop sending unless you tell us otherwise" outperforms every cleverness anyone has tried to layer on top.

## Two weeks later: name the deadline

**Timing:** day 14, only if the user ignored message 1.

**Subject:** "Last chance to stay on the list" or "One more try".

**Content:** shorter than message 1, same two-button structure. Explicit date deadline ("We'll stop sending on [date] unless we hear from you"). Specificity makes the consequence concrete: vague deadlines get ignored, dated deadlines get acted on.

> **Don't pile on messages**
> Three sunset messages is the maximum. Any more and you're treating a suppression decision as a persuasion campaign, which is the exact pattern the user stopped engaging to escape. If three messages don't land, the silence is the answer.
,

## The goodbye that brings some of them back

**Timing:** day 21, at the end of the sunset window.

**Subject:** "This is our last email to you" or "Removing you from the list today".

**Content:** clear statement that this is the last marketing email they'll receive. One final "actually, keep me" button as a parachute. Link to the preference centre, the page where users pick which categories they want and at what frequency, for users who want to customise rather than leave entirely.

Counterintuitively, this is often the highest-response message in the sequence. Finality flips the frame: users who ignored the first two realise they're about to lose the option, and a small percentage come back. Typical response: 3–5% of message-3 recipients click "keep me." Loss aversion doing what loss aversion does.

## What you do once the dust settles

Users who clicked "keep me" go back to the active list with an engagement reset: their dormancy clock starts over. Treat them gently for the next 30 days. Reduced frequency, high-quality sends only. They've given you a second chance; give it a real shot.

Users who didn't respond move to permanent marketing suppression. They stay in the database for transactional use (order confirmations, password resets), for analytics, for potential future re-subscription via an explicit consented moment. They stop receiving marketing. Never re-add them later without a new opt-in: that's the exact behaviour the sunset was designed to prevent.

> **What to measure**
> **Response rate:** percent of sunset-eligible users who click either keep-me or unsubscribe. 10–20% is typical. **Retention rate:** percent of responders who choose to stay. 30–50% of those who click. **Net list reduction:** total users suppressed from the quarterly sunset run. Usually 10–25% of the eligible population. Deliverability metrics, inbox placement, complaint rate, sender reputation scores, should improve within 30 days of suppression going live.
,

## Why a smaller list is the better list

Sunsetting is unpopular with stakeholders because the list shrinks, which reads as loss. It isn't. An engaged list of 50,000 outperforms an unengaged list of 500,000 on revenue, on deliverability, on send cost. All three move the same direction when you remove the dead weight.

The retention economics guide has the math. Short version: users who haven't engaged in six months have roughly a 95% probability of never engaging again. Keeping them means paying to mail phantom addresses while damaging your sender reputation, the score mailbox providers assign your sending domain, with the real ones. Lovely business model.

On the mechanics: no, don't offer a discount to keep unengaged users. Discounts teach the audience that disengagement is rewarded, which is the opposite lesson. The honest ask ("still want to hear from us?") outperforms the bribe ("here's 20% off to stay") on long-term engagement quality. A modest discount in message three as a last-ditch nudge is defensible; leading with one isn't.

And yes, you still need sunset even if you have a win-back program: the earlier sequence aimed at recently lapsed users who might still be persuaded. The two play different roles. Win-back runs earlier (60–90 days) and tries to re-activate still-interested users. Sunset runs later (180+) and gives a clean exit. Win-back is sales pitch; sunset is hygiene. A program with both, in sequence, handles dormancy cleanly. A program with only one of them handles it badly.

The Deliverability Management skill treats sunset as a standing quarterly run, not a one-time cleanup. Automate the trigger. Run the sequence. Let the suppression happen. Quarterly audit confirms the mechanism is still firing and the retention rate hasn't drifted.

---
Canonical URL: https://github.com/justinwilliames/orbit-mcp/blob/main/docs/guides/sunset-email-sequence.md
Target query: sunset email sequence dormant users
