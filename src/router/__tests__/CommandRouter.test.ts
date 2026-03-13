import { executeCommand } from '../CommandRouter';

jest.mock('../../store/appStore', () => ({
    useAppStore: {
        getState: () => ({
            setCurrentScreen: jest.fn(),
            setFlyoutOpen: jest.fn(),
            setExploreFilter: jest.fn(),
            setExploreSort: jest.fn(),
            setPreference: jest.fn(),
            addLogEntry: jest.fn(),
        }),
    },
}));

describe('CommandRouter', () => {
    test('rejects commands not in allowlist', () => {
        const result = executeCommand('deleteEverything', {});
        expect(result.status).toBe('rejected');
        expect(result.reason).toBe('not in allowlist');
    });

    test('setPreference without confirmation returns pending', () => {
        const result = executeCommand('setPreference', { key: 'darkMode', value: true });
        expect(result.status).toBe('pending');
    });

    test('setPreference with confirmation executes', () => {
        const result = executeCommand('setPreference', { key: 'darkMode', value: true }, true);
        expect(result.status).toBe('executed');
    });

    test('navigate rejects invalid screen', () => {
        const result = executeCommand('navigate', { screen: 'settings' });
        expect(result.status).toBe('rejected');
    });
});