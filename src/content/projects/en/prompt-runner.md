---
title: Prompt Runner
summary: An invite-only web app that turns short notes into a finished PowerPoint deck, using prompts the team controls.
stack: [Next.js, TypeScript, Supabase, Anthropic, OpenAI, Gemini, Ollama]
repo: https://github.com/was16/Prompt-Runner
cover: ../../../assets/projects/prompt-runner.png
coverAlt: Prompt Runner showing a finished run, with a slide preview and a button to download the PowerPoint file.
featured: true
order: 1
status: live
---

## Problem

When each person writes their own AI prompts, results vary, nobody knows which prompt produced which document, and the cost is a surprise at the end of the month.

## Solution

Admins write the prompt once and choose the AI provider and model. Everyone else types a few notes and receives text and an editable PowerPoint file, with a preview before downloading.

Every run records the prompt version it used, its tokens and an estimated cost. The app also runs without any API key, using a built-in mock provider.

## Architecture

1. The run is saved and the person sees its page right away.
2. The server calls the chosen provider in the background.
3. The answer must match a schema. An invalid answer is retried once, then the run fails with a readable message.
4. The server builds the PowerPoint file and stores it privately.
5. Email delivery is optional and is set up by an admin.

## Key decisions

- **One interface for all providers.** Changing from one AI vendor to another is a setting, not a code change. The trade-off is giving up features that only one vendor has.
- **Prompt versions never change.** Every edit creates a new version, so any past result can be traced to the exact prompt behind it.
- **Access rules live in the database.** A forgotten check on a page does not expose someone else's runs.
- **No separate job queue.** There is less to operate, but if the server stops during a run, the person has to submit it again.

## What's next

- Test Anthropic, OpenAI and Ollama with real calls. So far only Gemini has been, and the others are covered by automated tests with simulated responses.
- Test email delivery with a real account.
