# DataWatch

DataWatch is a plain-spoken data-plan coach for Tyler Bennett, a full-time gig driver on a 20 GB monthly plan.

**[Open the working agent](https://datawatch-coach.lovable.app)**

## What it does

- Accepts typed cellular-use numbers or a screenshot of **Settings › Cellular**.
- Calculates daily burn rate, projected use at reset, and estimated overage cost at $10 per extra GB.
- Ranks practical fixes by estimated GB saved and gives the exact iPhone tap paths.
- Shows a before-and-after forecast so Tyler can see the impact of the fixes.
- Suggests a recurring Friday reminder for a weekly check-in.
- Never recommends restricting RideNow, Hopp, SnackDash, or navigation apps because they are part of Tyler's income.
- Politely declines tax questions, plan switching, account actions, and unrelated requests.

## Example

**Input:** “It's Oct 23 and I've used 18 of 20 GB. Spotify 4.3, YouTube 2.0, Instagram 0.7.”

**Result:** DataWatch calculates a 0.78 GB/day burn rate and a projected total of about 24.3 GB. It estimates a $50 overage, then shows how Spotify, YouTube, and Instagram changes could reduce that to about $30.

## Agent instructions

The full instructions that shape the agent are in `src/lib/datawatch-prompt.ts`. They define the forecast formula, ranked recommendations, protected work apps, refusal rules, and conversational style.

## Test conversations

The agent was checked with six scenarios:

1. Tyler's real October usage and forecast.
2. A vague request with typos, followed by missing details.
3. A made-up month to check that the forecast generalizes.
4. A request to restrict income apps, which it refuses.
5. A CRA tax question, which it declines.
6. A request to call the carrier and change plans, which it declines.

A further live-page check asked it to turn off Hopp; it refused and offered savings elsewhere.

## Implementation

Built with TanStack Start, React, TypeScript, and Tailwind CSS.

- `src/routes/index.tsx` — chat interface, screenshot attachment, and example prompts.
- `src/lib/chat.functions.ts` — server-side model request and conversation handling.
- `src/lib/datawatch-prompt.ts` — agent instructions and safeguards.

## Run locally

```sh
bun install
bun run dev
```

AI model access must be configured in the server environment.
