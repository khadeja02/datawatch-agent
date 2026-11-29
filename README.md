# DataWatch

DataWatch is a plain-spoken data-plan coach for Tyler Bennett, a full-time gig driver on a 20 GB monthly plan.

**[Open the working agent](https://datawatch-coach.lovable.app)**

**[Open the submission PDF](./DataWatch_Submission.pdf)**

## What it does

- Accepts typed cellular-use numbers or a screenshot of **Settings › Cellular**.
- Calculates daily burn rate, projected use at reset, and estimated overage cost at $10 per extra GB.
- Ranks practical fixes by estimated GB saved and gives exact iPhone tap paths.
- Shows a before-and-after forecast so Tyler can see the impact of the fixes.
- Suggests a recurring Friday reminder for a weekly check-in.
- Never recommends restricting RideNow, Hopp, SnackDash, or navigation apps because they are part of Tyler's income.
- Politely declines tax questions, plan switching, account actions, and unrelated requests.

## Example

**Input:** “It's Oct 23 and I've used 18 of 20 GB. Spotify 4.3, YouTube 2.0, Instagram 0.7.”

**Result:** DataWatch calculates a 0.78 GB/day burn rate and a projected total of about 24.3 GB. It estimates a $50 overage, then shows how Spotify, YouTube, and Instagram changes could reduce that to about $30.

## Submission contents

The PDF includes:

1. The link to the working agent.
2. A short summary of the problem and solution.
3. The full agent instructions.
4. Six test conversations, including vague input, typos, and refusal cases.
5. Changes from the original pitch and why they were made.
6. A short note on how AI was used.

## Implementation

The working chatbot uses TanStack Start, React, TypeScript, and Tailwind CSS. Its behaviour is shaped by the instructions included in the submission PDF.
