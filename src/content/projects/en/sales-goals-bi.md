---
title: Sales Goals BI
summary: A web app where retail teams follow monthly sales goals, a live seller ranking and a forecast for the month.
stack: [Next.js, TypeScript, Supabase, Recharts]
repo: https://github.com/was16/Sales-Goals-BI
cover: ../../../assets/projects/sales-goals-bi.png
coverAlt: Sales Goals BI dashboard with the company goal reached for the month and a ranking of sellers.
featured: true
order: 2
status: in-progress
---

## Problem

In many stores the monthly goal lives in a spreadsheet. Sellers find out too late that they are behind, and managers spend time adding up numbers.

## Solution

Each company sets goals for the store and for each seller. The dashboard shows the progress, the ranking, sales per day and where the month will end at the current rate.

The daily goal adjusts to what is left of the month. A TV mode shows the ranking on a screen in the sales room and updates by itself. Sales can be typed in or sent by another system.

## Architecture

1. Sales arrive by hand or through a webhook with a secret token.
2. The server validates each one and applies the business rules.
3. The database stores the sale and, for every change to goals or settings, an entry in the audit log.
4. The dashboard and the TV mode read the results, each showing only what the viewer may see.

## Key decisions

- **The database separates the companies.** Every query passes through its access rules, so a forgotten filter in the code does not show another company's data. These rules have their own automated tests.
- **Goals keep their history.** Changing this month's goal or calendar does not rewrite the daily goals of past days.
- **The TV link never carries amounts it should not show.** The database turns them into percentages before they leave.

## What's next

- Products and services in each sale
- Portuguese and English interface
- Fair distribution of incoming leads
