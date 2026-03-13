import {useAppStore} from '../store/appStore';

export type CommandStatus = 'executed' | 'rejected' | 'pending';

export interface CommandResult {
  status: CommandStatus;
  reason?: string;
  command?: string;
  params?: any;
}

const ALLOWED_COMMANDS = [
  'navigate',
  'openFlyout',
  'closeFlyout',
  'applyExploreFilter',
  'setPreference',
  'showAlert',
  'exportAuditLog',
];

const REQUIRES_CONFIRMATION = ['setPreference', 'exportAuditLog'];

function validate(command: string, params: any): string | null {
  if (command === 'navigate') {
    if (!['home', 'explore', 'profile'].includes(params?.screen)) {
      return 'invalid screen value';
    }
  }
  if (command === 'applyExploreFilter') {
    if (!params?.filter) {return 'filter is required';}
  }
  if (command === 'setPreference') {
    if (!['darkMode', 'notifications'].includes(params?.key)) {
      return 'invalid preference key';
    }
    if (typeof params?.value !== 'boolean') {
      return 'value must be boolean';
    }
  }
  if (command === 'showAlert') {
    if (!params?.title || !params?.message) {
      return 'title and message are required';
    }
  }
  return null;
}

export function executeCommand(
  command: string,
  params: any,
  confirmed = false,
): CommandResult {
  const store = useAppStore.getState();
  const timestamp = new Date().toISOString();
  const id = `${Date.now()}`;

  if (!ALLOWED_COMMANDS.includes(command)) {
    const entry = {id, command, params, status: 'rejected' as const, reason: 'not in allowlist', timestamp};
    store.addLogEntry(entry);
    return {status: 'rejected', reason: 'not in allowlist'};
  }

  const validationError = validate(command, params);
  if (validationError) {
    const entry = {id, command, params, status: 'rejected' as const, reason: validationError, timestamp};
    store.addLogEntry(entry);
    return {status: 'rejected', reason: validationError};
  }

  if (REQUIRES_CONFIRMATION.includes(command) && !confirmed) {
    return {status: 'pending', command, params};
  }

  switch (command) {
    case 'navigate':
      store.setCurrentScreen(params.screen);
      break;
    case 'openFlyout':
      store.setFlyoutOpen(true);
      break;
    case 'closeFlyout':
      store.setFlyoutOpen(false);
      break;
    case 'applyExploreFilter':
      store.setExploreFilter(params.filter);
      if (params.sort) {store.setExploreSort(params.sort);}
      break;
    case 'setPreference':
      store.setPreference(params.key, params.value);
      break;
    case 'showAlert':
  store.setPendingAlert({title: params.title, message: params.message});
  break;
   case 'exportAuditLog':
  // Triggered from UI with log content — handled in ProfileScreen
  store.setPendingAlert({
    title: 'Export Started',
    message: 'Activity log is being exported to your documents folder.',
  });
  break;
  }

  const entry = {id, command, params, status: 'executed' as const, timestamp};
  store.addLogEntry(entry);
  return {status: 'executed'};
}