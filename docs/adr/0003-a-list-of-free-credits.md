# 3. A list of free credits

Date: 2027-01-01. Status: accepted.

## Context

Kate asked for a site like Ranker that lists the programs giving free credits, filtered also by the AI they are for (Claude, ChatGPT, Grok and others).

## Decision

- The name is **Free Credits**, at credits.flisk.si. Of 10 similar sites and lists, 9 say "credits". "OSS" (open-source software) is a filter, not the name.
- One file for each program, and the look and code of listing-template (ADR 1).
- The first 333 programs come from AI Engineering from Scratch (MIT, see NOTICE). Others are added from the provider's own page.
- Each row says the day its provider's page was read. A weekly job asks for every page and fails when one is gone.
- No logos: a row shows its first letter. No affiliate links.

## Consequences

Amounts and terms go out of date. The weekly job finds pages that are gone, not terms that changed: a person or a session has to read them again.
