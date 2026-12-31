---
title: AI Support Copilot
summary: A support inbox for online shops that hides personal data before storing a message. AI triage and drafted replies come next.
stack: [Next.js, TypeScript, Supabase, n8n]
# TODO: add `repo` once the code is pushed; the public repository only has a license today.
cover: ../../../assets/projects/ai-support-copilot.png
coverAlt: AI Support Copilot inbox with a list of tickets and an open ticket where the customer's name and email are masked.
featured: true
order: 3
status: in-progress
---

## Problem

Small shops answer the same questions by email all day. Using AI to help usually means sending customers' names, addresses and phone numbers to another company.

## Solution

Customer emails become tickets in one inbox. Personal data is replaced by labels before anything is stored, and the original values are kept encrypted in a separate place.

What works today is receiving, masking and reading tickets, with the inbox updating live. The AI steps are not built yet. The shop in the demo is fictional.

## Architecture

1. An n8n workflow reads the mailbox and sends each email to the app.
2. The app masks names, emails, phone numbers and addresses, and discards card numbers.
3. The ticket and the encrypted originals are saved together, or not at all.
4. The inbox shows the new ticket without a page reload.

## Key decisions

- **Masking is plain code, not AI.** It works offline and can be tested. It follows rules for English text, so it can miss unusual cases or hide a harmless word.
- **The same email never creates two tickets.** n8n can safely try again after a failure.
- **A person will send every reply.** The AI will suggest, never refund or answer on its own.

## What's next

- A knowledge base with the shop's policies
- Triage by subject and urgency, with order lookup in Shopify
- Drafted replies with sources, for a person to review
