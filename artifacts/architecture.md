# Architecture

## Command flow
```
User types in AgentFlyout
        ↓
processInput() — pattern matches to command + params
        ↓
executeCommand(command, params, confirmed?)  ← CommandRouter.ts
   ├── not in allowlist → rejected + logged
   ├── invalid params   → rejected + logged
   ├── needs confirmation, unconfirmed → pending (shown as card)
   └── confirmed → execute + logged
        ↓
Zustand store update  ← appStore.ts
        ↓
React re-render (screens, toggles, activity log)
        ↓
For exportAuditLog → NativeModules.LogExporter.exportLog()
   iOS:     LogExporter.swift + LogExporter.m (ObjC bridge)
   Android: LogExporterModule.kt + LogExporterPackage.kt
```

## Key files
```
src/router/CommandRouter.ts          — allowlist, validation, logging
src/store/appStore.ts                — single source of truth
src/components/AgentFlyout.tsx       — chat UI, proposed action cards
src/screens/ProfileScreen.tsx        — activity log display + export button
src/agent/LogExporter.ts             — JS bridge to native module
ios/PermissionApp/LogExporter.swift  — Swift filesystem write
ios/PermissionApp/LogExporter.m      — ObjC bridge
android/app/.../LogExporterModule.kt — Kotlin filesystem write
android/app/.../LogExporterPackage.kt — package registration
src/router/__tests__/CommandRouter.test.ts — core safety tests
```