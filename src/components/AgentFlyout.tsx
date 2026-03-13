import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useAppStore } from '../store/appStore';
import { executeCommand, CommandResult } from '../router/CommandRouter';

const { height } = Dimensions.get('window');

export interface Message {
    id: string;
    role: 'user' | 'agent';
    text?: string;
    proposedAction?: CommandResult;
}

export default function AgentFlyout() {
    const { flyoutOpen, setFlyoutOpen } = useAppStore();
    const slideAnim = useRef(new Animated.Value(height)).current;
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const flatListRef = useRef<FlatList>(null);

    useEffect(() => {
        Animated.spring(slideAnim, {
            toValue: flyoutOpen ? 0 : height,
            useNativeDriver: true,
            bounciness: 4,
        }).start();
    }, [flyoutOpen]);

    const addMessage = (msg: Message) => {
        setMessages(prev => [...prev, msg]);
        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    };

    const handleSend = async () => {
        if (!input.trim()) { return; }
        const userMsg: Message = { id: Date.now().toString(), role: 'user', text: input };
        addMessage(userMsg);
        const userInput = input;
        setInput('');
        setLoading(true);
        await processInput(userInput);
        setLoading(false);
    };

    const processInput = async (text: string) => {
        const lower = text.toLowerCase();

        if (lower.includes('explore')) {
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'navigate', params: { screen: 'explore' } } });
        } else if (lower.includes('profile')) {
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'navigate', params: { screen: 'profile' } } });
        } else if (lower.includes('home')) {
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'navigate', params: { screen: 'home' } } });
        } else if (lower.includes('dark mode') || lower.includes('darkmode')) {
            const value = !lower.includes('off') && !lower.includes('disable') && !lower.includes('turn off');
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'setPreference', params: { key: 'darkMode', value } } });
        } else if (lower.includes('notification')) {
            const value = !lower.includes('off') && !lower.includes('disable') && !lower.includes('turn off');
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'setPreference', params: { key: 'notifications', value } } });
        } else if (lower.includes('filter') || lower.includes('popular') || lower.includes('trending') || lower.includes('new') || lower.includes('sort')) {
            const filter = lower.includes('popular') ? 'popular' : lower.includes('new') ? 'new' : 'all';
            const sort = lower.includes('trending') ? 'trending' : lower.includes('recent') ? 'recent' : lower.includes('top') ? 'top' : undefined;
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'applyExploreFilter', params: { filter, ...(sort && { sort }) } } });
        } else if (lower.includes('alert') || lower.includes('show message') || lower.includes('notify')) {
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'showAlert', params: { title: 'Hello', message: 'This is a message from the agent.' } } });
        } else if (lower.includes('close') || lower.includes('hide') || lower.includes('dismiss')) {
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'closeFlyout', params: {} } });
        } else if (lower.includes('export') || lower.includes('log') || lower.includes('audit')) {
            addMessage({ id: Date.now().toString(), role: 'agent', proposedAction: { status: 'pending', command: 'exportAuditLog', params: {} } });
        } else if (lower.includes('what can you do') || lower.includes('help') || lower.includes('what do you do') || lower.includes('capabilities')) {
            addMessage({
                id: Date.now().toString(),
                role: 'agent',
                text: "I can:\n• Navigate to Home, Explore, or Profile\n• Apply filters and sorts on Explore\n• Toggle Dark Mode or Notifications (requires your confirmation)\n• Show alerts\n• Export your activity log\n\nJust tell me what you need!",
            });
        } else {
            addMessage({
                id: Date.now().toString(),
                role: 'agent',
                text: "I didn't catch that. Try: 'go to explore', 'turn on dark mode', 'filter by popular', or 'help'.",
            });
        }
    };

    const handleConfirm = (action: CommandResult) => {
        if (!action.command) { return; }
        const result = executeCommand(action.command, action.params, true);
        addMessage({
            id: Date.now().toString(),
            role: 'agent',
            text: result.status === 'executed' ? `✓ Done: ${action.command}` : `✗ Failed: ${result.reason}`,
        });
        if (action.command === 'navigate') {
            setTimeout(() => setFlyoutOpen(false), 400);
        }
    };

    const handleCancel = () => {
        addMessage({ id: Date.now().toString(), role: 'agent', text: 'Action cancelled.' });
    };

    const renderMessage = ({ item }: { item: Message }) => {
        if (item.proposedAction) {
            return (
                <View style={styles.proposedCard}>
                    <Text style={styles.proposedLabel}>Proposed Action</Text>
                    <Text style={styles.proposedCommand}>
                        {item.proposedAction.command}
                    </Text>
                    <Text style={styles.proposedParams}>
                        {JSON.stringify(item.proposedAction.params)}
                    </Text>
                    <View style={styles.proposedButtons}>
                        <TouchableOpacity
                            style={styles.confirmBtn}
                            onPress={() => handleConfirm(item.proposedAction!)}>
                            <Text style={styles.confirmText}>Confirm</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            );
        }
        return (
            <View style={[styles.bubble, item.role === 'user' ? styles.userBubble : styles.agentBubble]}>
                <Text style={styles.bubbleText}>{item.text}</Text>
            </View>
        );
    };

    return (
        <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.handle} />
            <View style={styles.header}>
                <Text style={styles.headerTitle}>✦ Agent</Text>
                <TouchableOpacity onPress={() => setFlyoutOpen(false)}>
                    <Text style={styles.closeBtn}>✕</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={item => item.id}
                renderItem={renderMessage}
                contentContainerStyle={styles.messageList}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Ask me anything about the app...</Text>
                }
            />
            {loading && <Text style={styles.typing}>Agent is thinking...</Text>}
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        value={input}
                        onChangeText={setInput}
                        placeholder="Message agent..."
                        placeholderTextColor="#555"
                        onSubmitEditing={handleSend}
                        returnKeyType="send"
                    />
                    <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                        <Text style={styles.sendText}>↑</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: height * 0.75, backgroundColor: '#161616',
        borderTopLeftRadius: 20, borderTopRightRadius: 20,
        paddingBottom: 20, zIndex: 999,
        shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.4, shadowRadius: 12, elevation: 20,
    },
    handle: {
        width: 40, height: 4, backgroundColor: '#333',
        borderRadius: 2, alignSelf: 'center', marginTop: 10,
    },
    header: {
        flexDirection: 'row', justifyContent: 'space-between',
        alignItems: 'center', paddingHorizontal: 20, paddingVertical: 14,
        borderBottomWidth: 1, borderBottomColor: '#222',
    },
    headerTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
    closeBtn: { color: '#555', fontSize: 18 },
    messageList: { padding: 16, gap: 10 },
    bubble: { maxWidth: '80%', padding: 12, borderRadius: 16, marginBottom: 4 },
    userBubble: { backgroundColor: '#6c47ff', alignSelf: 'flex-end' },
    agentBubble: { backgroundColor: '#1e1e1e', alignSelf: 'flex-start' },
    bubbleText: { color: '#fff', fontSize: 14, lineHeight: 20 },
    proposedCard: {
        backgroundColor: '#1a1a2e', borderRadius: 12, padding: 14,
        borderWidth: 1, borderColor: '#6c47ff', marginBottom: 4,
    },
    proposedLabel: { color: '#6c47ff', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 },
    proposedCommand: { color: '#fff', fontSize: 15, fontWeight: '700', marginBottom: 4 },
    proposedParams: { color: '#888', fontSize: 12, marginBottom: 12 },
    proposedButtons: { flexDirection: 'row', gap: 10 },
    confirmBtn: { flex: 1, backgroundColor: '#6c47ff', padding: 10, borderRadius: 8, alignItems: 'center' },
    confirmText: { color: '#fff', fontWeight: '600' },
    cancelBtn: { flex: 1, backgroundColor: '#2a2a2a', padding: 10, borderRadius: 8, alignItems: 'center' },
    cancelText: { color: '#888', fontWeight: '600' },
    typing: { color: '#555', fontSize: 12, paddingHorizontal: 16, paddingBottom: 8 },
    inputRow: {
        flexDirection: 'row', alignItems: 'center',
        paddingHorizontal: 16, paddingTop: 10, gap: 10,
    },
    input: {
        flex: 1, backgroundColor: '#1e1e1e', color: '#fff',
        borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10,
        fontSize: 14, borderWidth: 1, borderColor: '#2a2a2a',
    },
    sendBtn: {
        backgroundColor: '#6c47ff', width: 40, height: 40,
        borderRadius: 20, alignItems: 'center', justifyContent: 'center',
    },
    sendText: { color: '#fff', fontSize: 18, fontWeight: '700' },
    emptyText: { color: '#444', fontSize: 14, textAlign: 'center', marginTop: 40 },
});