# IP warm-up in Braze: the playbook that actually holds

_A fresh dedicated IP has zero reputation on day one. Most warm-up guides fixate on ramp speed and ignore the harder question: which users get the send each day. Here's the schedule, the Random Bucket Number trick, and the day-10 mistake that ruins most of them._

Category: deliverability · Reading time: 11 min · Updated: 20 April 2026

Related Orbit skills: [`deliverability-management`](https://github.com/justinwilliames/orbit-mcp/blob/main/skills/deliverability-management.md), [`braze-deliverability`](https://github.com/justinwilliames/orbit-mcp/blob/main/skills/braze-deliverability.md)

Most warm-up guides teach the ramp curve and stop there. The ramp is the easy part. The audience you send to each day is what decides whether the curve holds, and that's where real warm-ups come off the rails. This is the version I've watched work on consumer-scale programs for a decade: exponential ramp, Random Bucket Numbers, and the discipline to say no when a stakeholder asks for just one quick full-volume send on day ten.

## Picture day one: your IP is a stranger at the door

You've been assigned a brand new dedicated IP: a sending IP address that only your program uses, as opposed to a shared pool where lots of senders mix. On day one, that IP has never sent a message in its life. Gmail, Yahoo, Microsoft, and Apple iCloud have no record of it. They have no idea whether you're a thoughtful operator or a spammer with a bulk list, so the safe assumption is the second one. Messages land in spam. Sends get rate-limited. Some bounce outright before they get a chance.

Inbox providers, the companies that run the email services your subscribers actually read mail in, judge a sending IP on its rolling reputation: volume consistency, bounce rates (sends that got rejected), spam complaint rates, and how many engaged recipients are opening and clicking. A new IP has none of that history.

A warm-up schedule is how the IP introduces itself politely. Tiny volume on day one. A little more on day two. Exponentially more over two to four weeks. By the end, the inbox providers have seen enough clean sending to trust the target volume. Standard ramps run 14 to 30 days. Fourteen is aggressive. It works when the list is clean and engagement is strong. Pick thirty for unknown-quality lists, sustained sending over 500,000 a day, or a program that has scorched its reputation before and is trying again.

## The shape of a ramp: small, then bigger, then bigger still

A 14-day ramp starts at roughly 2% of target daily volume, doubles every two days or so, and reaches 100% by day fourteen. A 30-day ramp doubles less aggressively and ends in the same place. The curve is exponential because reputation compounds. Every clean early day buys the headroom for a bigger next one.

Here's the shape:

Treat each day's number as a ceiling, not a floor. If peak Tuesday is 100,000 sends and Wednesday is 30,000, warm to the peak. Don't go over. Inbox providers notice volume spikes more than almost any other signal, and a single day at double the expected volume can set the warm-up back five to seven days.

## The harder question nobody asks: who gets the send today?

> Day one at 2,000 engaged users and day fourteen at 100,000 mixed users isn't a warm-up. It's the same IP impersonating two different senders a fortnight apart.

Every team asks how fast to ramp. The better question is who receives the send on each day of the ramp. If day one is two thousand of your most engaged users and day fourteen is a hundred thousand users including the dormant, the complaint-prone, and the barely-opted-in, the reputation curve will collapse exactly when it matters most. You're effectively two different senders on the same IP a fortnight apart, and the inbox providers will treat you that way.

Random Bucket Numbers, RBNs, solve this. The idea is simple: at signup, assign every subscriber a stable random integer from 0 to 9,999, stored as a user attribute, never re-rolled. Bucket 0–199 is then a random 2% of your base. Bucket 0–999 is a random 10%. The numbers never move, which is the whole point.

Day one sends to bucket 0–199. Day two expands to 0–299. Each bucket expansion adds new users without removing old ones, so the behavioural mix stays constant as volume climbs: the ratio of engaged to lapsed, of recent signups to long-tail. Every day of the ramp looks like a scaled-up version of the day before. Which is exactly what inbox providers reward.

The Orbit IP Warm-Up Planner generates the exact RBN ranges for each day, and carves out a Global Holdout Group, the random slice you deliberately don't send to so you can measure the program's incremental impact, if you're already running one, so the measurement program doesn't accidentally get eaten by the warm-up math.

## The day-ten temptation that wrecks most warm-ups

- **< 2%**: Bounce rate ceiling during warm-up. Above triggers rate-limiting.
- **< 0.1%**: Spam complaint rate. Above actively damages reputation.
- **> 90%**: Inbox placement (seed tests). Below means reputation is fading.

Three failure modes keep showing up: un-engaged sending, volume spikes, and a complaint rate that quietly climbs. The pattern is almost always the same. A stakeholder wants to *just test one quick campaign at full volume* on day ten. Volume doubles. Bounces spike because dormant users are swept in. Complaints follow because those dormant users don't remember signing up. Microsoft temporarily blocks the IP. The recovery runs into weeks.

> **The day-10 gamble**
> That one quick campaign at full volume is the single most common way a warm-up gets destroyed. Treat the ramp schedule as a hard ceiling, written down, no exceptions. If you blow it anyway: drop back to the last compliant day's volume for three to five days, hold there, and resume. If bounces spike over 5% or complaints over 0.3%, restart the ramp from the beginning.

Defensive moves before the ramp starts. Suppress users inactive 90+ days for the full warm-up window. Quarantine any segment that arrived from a bulk import without explicit confirmation: meaning the user actively re-confirmed their subscription, not just landed in a CSV. Put the ramp schedule in writing and circulate it to every stakeholder who has the ability to request a send.

Monitor every day during the ramp. Bounce rate should stay under 2%. Spam complaints under 0.1%. Seed-test inbox placement, testing into a panel of dummy mailboxes across providers to see where your mail actually lands, above 90%. Miss any of those, slow the ramp or tighten the audience before advancing. The full deliverability guide covers what to watch once you're sending at full volume, and the Orbit Braze Deliverability Health Check skill pulls these numbers directly from the Braze API, the programmatic interface Braze exposes for reading data out of your account, so monitoring is automatic rather than a manual morning ritual.

## Dedicated, shared, or a split: pick the right one

A dedicated IP is only worth the warm-up tax if your sustained daily volume earns the isolation. Below roughly 100,000 sends a day, the Braze shared pool, an IP that's used by lots of Braze customers at once, almost always delivers better, because it inherits the reputation of thousands of other established senders. You get their good behaviour for free. Yes, occasionally their bad behaviour too. Net, it's the better deal at that scale.

Above the 100,000-a-day threshold, and especially for regulated sending, financial services, or high-volume promotional programs, a dedicated IP earns its place. You own the reputation entirely, which cuts both ways: isolation from other senders' problems, and no safety net when you cause your own. A week of bad sending on a dedicated IP undoes months of trust.

If Braze has given you multiple sending IPs, the third option is the most conservative one. Warm the new IP alongside an established one, split daily volume between them, and gradually shift more to the newcomer as reputation builds. Plan four to six weeks rather than fourteen days. You pay the time tax and get rid of the day-14 cliff where the new IP has to stand alone for the first time.

## How you know the warm-up actually worked

The warm-up is complete when five conditions hold together for at least a week of sending at target volume. Bounce rate under 2%. Spam complaints under 0.1%. Seed-test inbox placement above 90% across Gmail and Microsoft. Open rate on the warm-up cohort matches your normal sending cohort. Sender reputation consistently shows High or Good. Check it via Google Postmaster Tools, Microsoft SNDS, or whichever deliverability monitor you pay for.

Skip any of the five and you're running at full volume on an IP that wasn't actually ready. Most common failure mode I see: opens match baseline but seed-test inbox placement is 78% instead of 92%, which means a meaningful slice of sends is quietly landing in Promotions or spam and never showing up in the open-rate number at all. Dashboard looks fine. Program isn't.

Shortest version of the take: warm slow, send to a stable mix every day, and refuse the day-ten exception. Rest is bookkeeping.

## Frequently asked questions

**How do I warm up a new IP in Braze?**

Start small (500-1,000 sends on day 1), target only your most engaged segment first (engaged-30-day cohort), and ramp volume exponentially over 2-6 weeks. A typical schedule: day 1, 500; day 3, 1,500; day 7, 5,000; day 14, 25,000; day 28, full volume. Pause the ramp if bounce rate or complaint rate spikes. Braze's own IP warm-up team coordinates the schedule for managed customers. The Orbit IP Warm-Up Planner at /apps/ip-warmup generates a day-by-day plan for any list size and target ramp duration.

**How long does IP warming take?**

Typically 2-6 weeks depending on target send volume and available engaged audience. Smaller programs (up to ~500K/day full volume) warm in 2-3 weeks. Larger programs (1M+/day) take 4-6 weeks because the daily ramp rate is capped by engagement-signal build-up. Mailbox providers need time to see positive interaction patterns before they grant full-volume trust.

**Do I need to warm up a shared IP pool?**

No. Shared IP pools have established reputation from the aggregate sending behaviour of all customers on the pool. You can send at full volume on a shared IP starting with your first campaign, though mailbox providers still track per-domain reputation, so your From domain still has to earn its own trust independently.

**What happens if I skip IP warm-up?**

Hard throttling, bulk rate-limiting, blocks, or outright rejection from major mailbox providers. Gmail and Microsoft are the strictest. A new IP sending 100,000 cold emails on day one will trigger rate limits within hours and may take weeks to recover even after pausing. The damage is usually not instantly visible in Braze dashboards because deferred mail gets retried for hours before failing, so the full impact shows up 24-48 hours later as a bounce-rate spike.

**Can I warm up an IP faster by sending to unengaged users first?**

No. The opposite. Warming relies on positive engagement signals (opens, clicks, replies, out-of-spam moves). Sending to unengaged or old users early generates complaints and spam-trap hits, which damages reputation faster than the warm-up builds it. Always warm with your most engaged segment first and expand outward only once the IP has earned full placement.

---
Canonical URL: https://github.com/justinwilliames/orbit-mcp/blob/main/docs/guides/ip-warmup-braze.md
Target query: ip warmup braze schedule
