# Decisions

## Decision 1 — Rule-based agent instead of LLM
I used pattern matching in `src/components/AgentFlyout.tsx` instead of an 
LLM API. An LLM adds network dependency, latency, and hallucination risk — 
a rule-based system is deterministic and demo-safe with zero API failures.

## Decision 2 — Command Router as a separate layer
The agent calls `executeCommand()` in `src/router/CommandRouter.ts` instead 
of updating the Zustand store directly. This puts allowlist enforcement, 
param validation, confirmation rules, and audit logging in one place that 
can't be bypassed from anywhere in the codebase.

## Decision 3 — Zustand over Redux
All app state lives in `src/store/appStore.ts` — one file, no actions or 
reducers. Redux overhead isn't justified for a 3-screen app with one 
developer; Zustand gives the same global state with a fraction of the code.
