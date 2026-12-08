# Domain vs IP reputation: which one actually matters

_Deliverability reputation is two parallel scores, not one. IP and domain behave differently, recover differently, and the balance between them has shifted hard toward domain over the past five years. Here's what that means for what you monitor and how you warm up._

Category: deliverability · Reading time: 8 min · Updated: 23 April 2026

Related Orbit skills: [`deliverability-management`](https://github.com/justinwilliames/orbit-mcp/blob/main/skills/deliverability-management.md)

Every deliverability conversation eventually circles back to the same confusion: is my reputation about the IP or the domain? Both, but the weighting has flipped since 2020, and most programs are still optimising the wrong one. Get this straight and it changes what you monitor, how you warm, and which problems are even yours to fix.

## Picture the inbox decision: two scores, not one

Picture a Gmail server, the moment your email lands at its door. Before that mail is shown to a human, Gmail makes a filtering call: inbox, promotions, spam, blocked outright. Most marketers imagine that decision is graded against a single "sender reputation" score. It isn't. Two parallel scores get computed, weighted, and combined.

**IP reputation** is tied to the sending IP address: the numerical address (like `192.0.2.10`) of the mail server that pushed your message out. It reflects the behaviour of whoever uses that IP. Complaint rates, bounce rates, spam-trap hits: all the mechanical signals. On a shared-IP plan (where your ESP, the platform that sends your email, like Braze or Klaviyo, pools you with other senders on the same address), that's your behaviour plus everyone else's in the pool.

**Domain reputation** is tied to the sending domain: the bit after the `@` in your `From:` address, plus the domain that signs your mail via DKIM (a cryptographic signature mailbox providers use to verify the sender). It reflects how recipients react to mail from *you specifically*. Opens, complaints, unsubscribes: all keyed to who you are, not where the mail came from.

> In 2020, IP reputation was the dominant signal. By 2026, domain reputation is doing more of the work at Gmail, Microsoft, and Yahoo combined. The industry followed the identity, not the infrastructure.

Does IP reputation still matter? Yes: just less than it did five years ago. It still shapes initial delivery decisions, and it's the thing protecting you from noisy neighbours on a shared pool. What changed is that it's no longer the primary lever.

## Why the two scores behave like different animals

The simplest way to understand the split: IP reputation is about the address, domain reputation is about the brand. Move house and your address changes, but the brand follows you. That single asymmetry explains almost every practical difference between them.

| Dimension | IP reputation | Domain reputation |
| --- | --- | --- |
| Tied to | Sending IP address | Sending domain (From: + DKIM) |
| Warm-up required | Yes, volume-based | Yes, but slower to build |
| Recovery from spike | Faster (weeks) | Slower (months) |
| Portable across ESPs | No: lost if you move IP | Yes: follows the domain |
| Shared vs dedicated | Shared in small-volume tiers | Always dedicated to you |
| Weight in 2026 filtering | Secondary signal | Primary signal for major ISPs |

The practical implication: if you switch ESPs and bring the same domain, your domain reputation moves with you. It's yours. Your IP reputation does not: the new ESP ships from different IPs and you warm from scratch (warming = ramping volume gradually so providers learn to trust the address). Which is exactly why modern senders invest disproportionately in the domain side. It's the portable asset.

Building a domain reputation from zero to "Medium" on Google Postmaster Tools (Gmail's free dashboard for senders) takes three to six months of consistent, positive signal. Getting to "High" and holding it is a twelve-months-plus commitment. It moves slower than IP reputation in both directions, harder to build, harder to destroy, which is the trade-off that makes it valuable.

## The two ways your reputation gets wrecked

The breakage modes are different because the inputs are different. IP reputation goes wrong mechanically, in days. Domain reputation goes wrong behaviourally, over weeks. Knowing which is which tells you whether to call your ESP or look at your list.

**IP reputation breaks** when you ship too much volume too fast from a cold IP, when a noisy neighbour in your shared pool hits spam traps (dead addresses providers seed to catch list-buyers), or when an internal list-buying incident produces a trap spike the ESP notices before you do.

**Domain reputation breaks** when user-level behaviour turns negative. Complaint rates climb, engagement falls, spam-folder placement creeps. It's less mechanical and more behavioural: users marking you as spam, or just never opening, drags the domain regardless of which IP pushed the mail out.

The worst offenders, roughly in order: complaint rate over 0.3%, sending to dormant addresses that never engage, spam-trap hits, and SPF/DKIM/DMARC alignment failures (the three authentication standards mailbox providers check to verify mail genuinely came from you). The IP warmup guide handles the IP side; the list hygiene policy defends the domain side. Both matter. They take different tools.

## Stop one bad week from poisoning your password resets

Imagine your marketing team has a rough send. Subject line lands wrong, complaint rate spikes, the domain takes a hit. Now picture the next user who hits "forgot password", and the reset mail goes to spam because it's coming from the same domain that just got flagged. That's the failure mode subdomains exist to prevent.

> **The subdomain trick**
> Separate marketing from transactional using different subdomains (`marketing.brand.com` vs `accounts.brand.com`). Each subdomain builds its own reputation. When marketing has a rough week, transactional stays clean.
,

This is probably the most under-used deliverability lever in the industry. Five minutes of DNS configuration (the records that tell mail providers who's authorised to send for a domain), and a marketing incident can no longer poison your password-reset mail. Senders at scale run three subdomains as a baseline, marketing, lifecycle, transactional, each carrying its own reputation profile.

The root domain (`brand.com` itself) does contribute a small halo effect, but the subdomain is where the real filtering weight sits. Use that. At any moderate scale the answer to "should I subdomain?" is yes.

## Where to look when you actually want a number

The annoying part of deliverability is that the people grading you don't share their gradebook. Mailbox providers don't publish your reputation score: they show you proxies. Knowing which proxy maps to which score saves a lot of time staring at the wrong dashboard.

**For IP reputation:** your ESP's delivery dashboard: bounce rate and spam rate segmented by IP. SenderScore and Talos give a 0–100 approximation of what Gmail and Microsoft are seeing. Useful, not authoritative.

**For domain reputation:** Google Postmaster Tools is the single best source. It shows a four-tier rating, Bad, Low, Medium, High, for Gmail specifically. Microsoft SNDS (Smart Network Data Services, their equivalent dashboard) exists but is mostly IP-focused. For everyone else, domain reputation is implicit in delivery rates, and seed-list inbox-placement tools (services like Litmus or GlockApps that send to test addresses across providers) are how you approximate it.

The Deliverability Management skill has the monitoring cadence end to end: weekly Postmaster pulls, monthly trend review, daily checks during incidents.

## If you only fix one thing on Monday

The whole guide collapses to a single priority order. Most teams have it backwards.

**Protect domain reputation first.** It's slower-moving, harder to recover, and it's the portable asset. Bad user signals, complaints, unsubscribes, dormant sends, damage it and take months to heal. Your list hygiene policy, unsubscribe flow, and frequency discipline are all really protecting the domain.

**Manage IP reputation second.** IP recovers in weeks if you throttle volume and send to engaged users. Most of it is handled by your ESP anyway, assuming a dedicated IP with a proper warm-up. Shared-IP senders have less control over it, which is the main argument for graduating to a dedicated IP once volume justifies it.

The dedicated vs shared IP guide has the volume threshold for that call.

## Frequently asked questions

**What's the difference between IP reputation and domain reputation?**

IP reputation tracks the sending IP address; domain reputation tracks the sending domain. Modern mailbox providers (Gmail especially since ~2020) weight domain reputation more heavily than IP reputation because domain is stickier: a brand can change IPs but not easily change its From domain. A clean IP on a poisoned domain still gets rate-limited or blocked. Most deliverability work should optimise for domain reputation primarily, IP reputation secondarily.

**Can I repair domain reputation by changing sending domain?**

Technically yes, but it's a blunt tool. Moving to a new sending domain resets reputation to zero: you're effectively an unknown sender, which means warm-up all over again. This is useful as a last resort for a severely-damaged legacy domain, but the new domain accumulates its own reputation over weeks, and the operation breaks brand continuity (recipients see mail from a new domain, which can itself trigger spam filters). Better first step: fix the underlying sending behaviour.

**Does subdomain reputation inherit from the root domain?**

Partially. Mailbox providers track reputation per subdomain but also consider root-domain signals. A sub.domain.com with no history starts with some inherited trust from domain.com if the root is healthy, but has its own track of engagement, complaint rate, and authentication alignment. This is why many brands use subdomains for marketing (marketing.brand.com) separate from transactional (transactional.brand.com): reputation problems in one don't fully contaminate the other.

**How long does domain reputation take to build?**

Weeks for minimum viable reputation (enough to inbox), months for stable strong reputation. Gmail specifically evaluates the past 30-60 days of sending behaviour: a new domain needs that long to accumulate enough signal for the reputation score to stabilise. This is why operators warming new domains start with small volumes to highly-engaged audiences: early signal quality determines the trajectory of reputation long after.

**Which matters more for Gmail: IP or domain reputation?**

Domain. Google Postmaster Tools surfaces both but Gmail's internal weighting has shifted toward domain since ~2020. Operators who share a reputable IP pool but send from a fresh unknown domain still experience placement problems. The reverse, poor IP, known-good domain, recovers more quickly than the former. Optimise domain first: DMARC enforcement, consistent engagement, authentication alignment, and stable sending patterns.

---
Canonical URL: https://github.com/justinwilliames/orbit-mcp/blob/main/docs/guides/domain-vs-ip-reputation.md
Target query: email domain reputation vs IP reputation
