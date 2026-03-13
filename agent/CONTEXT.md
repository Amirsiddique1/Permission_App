# PermissionApp — Agent Context

## What the app is
3-screen React Native app (Home, Explore, Profile) with a persistent agent 
flyout. The agent controls the UI through a Command Router — it never 
manipulates state directly.

## What the agent CAN do
- Navigate to Home, Explore, or Profile
- Apply filters/sorts on Explore (all, popular, new / trending, recent, top)
- Toggle Dark Mode or Notifications — requires user confirmation
- Show native alert dialogs
- Export activity log to device filesystem — requires user confirmation
- Open or close the flyout

## What the agent CANNOT do
- Access the internet or any external API
- Read personal user data
- Run any command not in the approved allowlist
- Modify UI or state directly — must go through CommandRouter


## Confirmation policy
`setPreference` and `exportAuditLog` require confirmation because they write 
persistent state. All other commands are reversible and execute immediately.

## Golden paths

**1. Navigation**
User: "take me to explore"
Agent: Proposed Action → navigate {screen: explore}
User: Confirm
Result: navigates to Explore, logged as executed

**2. Preference change**
User: "turn on dark mode"
Agent: Proposed Action → setPreference {key: darkMode, value: true}
User: Confirm
Result: Dark Mode toggle flips, logged as executed