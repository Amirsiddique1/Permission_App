# PermissionApp

React Native app where an agent controls the UI through a validated, 
auditable Command Router. The agent never touches state directly — every 
action goes through an allowlist, schema validation, confirmation rules, 
and logging.

## Setup

### iOS
```bash

cd PermissionApp
npm install
cd ios && pod install && cd ..
npx react-native run-ios
```

### Android
```bash
npm install
npx react-native run-android
```

Requirements: Node 20+, Xcode 15+, Android Studio, SDK 34, JDK 21

## Architecture (TL;DR)
User input hits `AgentFlyout.tsx`, pattern-matched to a command, passed to
`CommandRouter.ts` which checks the allowlist, validates params, enforces
confirmation for persistent changes, executes, and logs every outcome to
Zustand. Native modules (`LogExporter.swift` / `LogExporterModule.kt`) handle
filesystem writes outside JS. UI re-renders automatically from store updates.

## Key decisions
- Rule-based agent over LLM — deterministic, no network failures during demo
- Command Router as separate layer — allowlist + validation can't be bypassed
- Zustand over Redux — one file, no boilerplate, sufficient for 3 screens
- Built-in Animated over Reanimated — Reanimated broke on Xcode 26 beta
- Confirmation only for persistent writes — setPreference and exportAuditLog

## The test
`src/router/__tests__/CommandRouter.test.ts` proves the safety contract:
unknown commands return `{status: rejected, reason: not in allowlist}`,
`setPreference` without confirmation returns `{status: pending}` and never
executes, and invalid params are caught before any state change occurs.

## AI disclosure
- Tool: Chat GpT
- Used for: error debugging, component boilerplate, artifact drafts
- My decisions: command router design, confirmation policy, rule-based vs LLM
  tradeoff, native module approach, folder structure
- What I wrote: CommandRouter logic, store shape, native module integration

## Demo script
1. Open app → tap "✦ Open Agent" on Home
2. Type "what can you do" → agent lists capabilities
3. Type "go to explore" → Proposed Action card → Confirm → navigates
4. Type "turn on dark mode" → Proposed Action card → Confirm → toggle flips
5. Go to Profile → Activity Log shows commands with status and timestamps
6. Tap "Export Log" → alert shows file path written by native module
