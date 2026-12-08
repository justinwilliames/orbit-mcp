# Dedicated vs shared IP: the real decision

_Every ESP sales conversation pitches the dedicated IP as an upgrade. For most lifecycle programs it isn't: it's a trade, and often a losing one. Here's the volume threshold that actually justifies dedicated, the risks most teams don't anticipate, and when the shared pool is genuinely the better call._

Category: deliverability · Reading time: 8 min · Updated: 23 April 2026

Related Orbit skills: [`deliverability-management`](https://github.com/justinwilliames/orbit-mcp/blob/main/skills/deliverability-management.md)

Picture the moment your ESP rep slides "dedicated IP" across the table like it's a steak upgrade. It isn't. It's a trade. You get isolated from every other sender's reputation, including their bad days, and in exchange you own yours 100%, which means a bad week on your side isn't cushioned by the pool. It hits you square. For most programs, the shared pool is the better default. For a specific set, dedicated is the only defensible option. Here's how to tell which you are.

## First, what we're actually choosing between

Every email you send leaves through an IP address: the numerical street address mailbox providers like Gmail and Outlook use to decide whether to trust you. Reputation is attached to that address. The question this guide answers is whose reputation: yours alone, or yours blended with everybody else's.

**Shared IP pool:** your ESP, the email service provider that actually sends your mail, e.g. Braze, SendGrid, Mailgun, sends from IPs that handle thousands of other senders. Your reputation is partly your own, partly inherited from the pool average. A bad day across the pool raises your delivery risk; a great week across the pool lifts yours. You're renting reputation, not building it.

**Dedicated IP:** an IP that sends only your mail. Your reputation is entirely yours: for better and worse, no other sender can touch it. Requires a warm-up, a managed ramp-up period where you slowly increase volume so mailbox providers learn to trust the new address, before you can send at full volume (the IP warm-up playbook has the ramp schedule), and requires sustained volume to keep ISP trust alive.

Those are the two clean options. Most ESPs offer dedicated and charge extra for it: sometimes a few hundred dollars a year, sometimes thousands per IP depending on the contract. Confirm pricing before you commit. A dedicated IP that costs thousands a year and underperforms the shared pool is a losing trade you'll end up explaining to finance.

## The volume floor almost no program clears

> A dedicated IP sending 10,000 emails a day has worse deliverability than a shared pool sending 10 million. Volume is what sustains reputation.

Here's the bit ESP sales decks skip past. Mailbox providers, Gmail, Outlook, Yahoo, score reputation by watching patterns over time. Engagement rates, complaint rates, bounce rates, all measured against your sending cadence. They need enough data to draw a line. If the data is sparse, they default to suspicion.

Rule of thumb: you need to sustain 100,000+ emails per day, every day, before a dedicated IP outperforms a well-run shared pool. Below that floor, ISPs (internet service providers, the umbrella term for the mailbox companies whose filters you're trying to please) can't build a reliable reputation signal from your sending patterns, and you end up with an IP that's technically dedicated to you but treated as unfamiliar every time it shows up at their front door.

Spikiness makes it worse. Some teams hit the volume requirement on peak days and fall well below it on quieter ones. That's worse than consistent low volume: ISPs watch for variance, and inconsistent senders are treated as riskier than consistent small ones. If your program does 200K on Tuesdays and 20K on Fridays, you're not a dedicated-IP candidate until the Friday floor comes up.

The corollary, said plainly: dedicated is not automatically better for deliverability. A volume-starved dedicated IP often delivers worse than the shared pool the team just migrated off. That surprises people who read "dedicated" and assume "premium".

## What can go wrong when you own the reputation alone

Three risks teams underestimate when they sign the upgrade order.

**Cliff risk.** A bad campaign, high complaint rate, an unusual spike in bounces (bounces are emails rejected by the receiving server, hard or soft), damages your sole-owned reputation directly. Shared pools absorb some variance because the noise of thousands of senders smooths it out. Dedicated IPs don't. Recovery from a serious cliff is typically 3 to 6 weeks of scaled-back, highest-engagement-only sending while you diagnose and stabilise. In severe cases you'll need to request a fresh IP from your ESP and warm that up from scratch.

**Warm-up time cost.** A new dedicated IP can't send at full volume from day one. The warm-up is 2 to 4 weeks of managed volume increase. If you urgently need to migrate sending, say, your previous setup is on fire, you're not actually moving on day one. You're starting a month-long transition during which capacity is constrained.

**Monitoring overhead.** You need to actively watch reputation through Google Postmaster Tools and Microsoft SNDS, free dashboards from Google and Microsoft that report on the health of mail you send into their networks, plus your ESP's deliverability reports. Because you're the only sender on that IP, nobody else is going to notice a dip first. On a shared pool your ESP does most of this for you; that's part of what you're paying the shared-pool tier for.

> **The operational cost teams underestimate**
> Running a dedicated IP properly takes roughly 2–4 hours of deliverability engineering per week: monitoring, investigation, preventive triage. If that capacity doesn't exist on the team, the shared pool with less fine-grained control is almost always the better call. A dedicated IP with no owner is just a slower way to set your reputation on fire.

## When dedicated genuinely earns its keep

Three contexts where dedicated IP is the right answer even at volumes below the usual threshold.

**Regulated sending.** Financial services, healthcare, any program with legal requirements around message integrity. Isolation matters here because a shared-pool incident could technically be attributed to you, and "we were in a pool with a bad actor" is not a defence anyone wants to make to a regulator.

**High-stakes transactional sending.** Services that need near-100% deliverability on time-critical messages: password resets, order confirmations, 2FA codes (the one-time numbers you type after a password to prove it's really you). The sending pattern is consistent and the engagement is excellent by construction (people open password resets at 90%+), which builds clean reputation faster than a marketing program could.

**Enterprise recipient base.** B2B programs sending into corporate Microsoft Exchange servers benefit from the predictable reputation of a dedicated IP because corporate filters tend to whitelist known senders. You want to be the IP they recognise on sight.

## The split nobody talks about, until they wish they had

Most guides present this as a binary. It isn't. The architecture larger programs end up on, usually after a few painful incidents teach them, is split sending. Marketing mail on the shared pool, transactional mail on a dedicated IP. Two different streams, two different reputations, two different sets of risk.

The mechanics: marketing mail rides the shared pool, where it benefits from pool reputation and absorbs the occasional bad day. Transactional mail (consistent, high-engagement, building clean reputation fast) rides the dedicated IP. Requires two ESP configurations and almost always a subdomain split: `mail.brand.com` for marketing, `notify.brand.com` for transactional. The subdomains let you authenticate each stream independently, so a marketing complaint spike never bleeds into your password-reset deliverability.

Starting on the split saves the incidents that usually teach it. The Orbit Deliverability Management skill covers the full domain-and-IP split pattern, subdomain setup, SPF/DKIM/DMARC per subdomain (the three authentication records that prove you own the sending domain), monitoring across both streams, so the pieces are in the right order from day one.

The decision rule, end to end: under 100K/day, shared. 100K/day sustained, dedicated worth considering: provided you have someone who'll spend the weekly hours on it. Mixed streams of any size, split. Anything regulated, dedicated regardless of volume. That's it. Skip the rest of the sales deck.

## Frequently asked questions

**Should I use a dedicated or shared IP for email?**

Shared IP is the right default for programs sending under 100K/month per mailbox provider. Dedicated IPs only make sense above that threshold because reputation scoring requires enough engagement-signal volume to stabilise. Below ~50K/month per provider, dedicated IPs produce volatile reputation that swings between good and bad weeks. Most programs should start shared and graduate to dedicated only when volume crosses the threshold and the operator wants brand-isolated reputation control.

**What's the minimum volume for a dedicated IP?**

Operator consensus: 100K+ sends per month in aggregate, and specifically 50K+/month to each major mailbox provider (Gmail, Outlook, Yahoo) individually. Below the per-provider threshold, engagement sample sizes are too small for mailbox providers to build stable reputation scores, and placement becomes unpredictable. A dedicated IP for a brand sending 20K/month produces worse deliverability than a well-scored shared pool, not better.

**Does a dedicated IP guarantee Primary-inbox placement?**

No. Inbox placement is driven primarily by domain reputation, engagement history, and authentication alignment. The IP layer contributes but is not controlling. A dedicated IP with poor engagement signals delivers worse than a shared IP on a well-managed pool. The actual value of a dedicated IP is reputation isolation: your own behaviour entirely determines your IP score, without co-tenant noise.

**What's the risk of a shared IP?**

Co-tenant spillover. If another brand on your shared pool sends to a purchased list and generates a complaint spike, your deliverability can take collateral damage for 1-2 weeks. Most reputable ESPs segment shared pools by sender quality tier, high-engagement senders pooled together, newcomers isolated in separate pools, which limits but doesn't eliminate risk. For most programs, the shared-pool risk is far smaller than the dedicated-IP volatility risk.

**Can I migrate from shared to dedicated IP mid-program?**

Yes, with a warm-up period. Treat the dedicated IP as a brand-new IP: start at 500-1,000 sends/day, ramp over 2-6 weeks, target your most-engaged segments first. Some ESPs offer "dedicated IP with shared-pool fallback" which smooths the transition: overflow goes to the shared pool while the dedicated IP warms. Do NOT switch IPs suddenly in response to a reputation problem: IP swaps during a deliverability crisis usually make things worse, not better.

---
Canonical URL: https://github.com/justinwilliames/orbit-mcp/blob/main/docs/guides/dedicated-vs-shared-ip.md
Target query: dedicated ip vs shared ip email
