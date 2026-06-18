import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020617', // Slate 950 (dark premium background)
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    headerSubtitle: {
        color: '#8b5cf6', // Violet 500
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        marginBottom: 4,
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 32,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    card: {
        backgroundColor: '#0f172a', // Slate 900
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#1e293b',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 8,
    },
    badgeContainer: {
        marginBottom: 20,
    },
    secretBadge: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#1e293b',
        borderColor: '#334155',
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#8b5cf6',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 4,
    },
    badgeSuccess: {
        backgroundColor: '#064e3b',
        borderColor: '#10b981',
        shadowColor: '#10b981',
        shadowOpacity: 0.6,
    },
    badgeError: {
        backgroundColor: '#451a03',
        borderColor: '#ef4444',
        shadowColor: '#ef4444',
        shadowOpacity: 0.6,
    },
    secretText: {
        color: '#ffffff',
        fontSize: 36,
        fontWeight: '800',
    },
    feedbackBox: {
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 20,
        width: '100%',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
    },
    feedbackInfo: {
        backgroundColor: '#1e293b',
        borderColor: '#334155',
    },
    feedbackSuccess: {
        backgroundColor: '#022c22',
        borderColor: '#065f46',
    },
    feedbackError: {
        backgroundColor: '#450a0a',
        borderColor: '#7f1d1d',
    },
    feedbackWarning: {
        backgroundColor: '#422006',
        borderColor: '#78350f',
    },
    feedbackText: {
        color: '#e2e8f0',
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '600',
        lineHeight: 22,
    },
    controls: {
        width: '100%',
        marginTop: 10,
        alignItems: 'center',
    },
    historyContainer: {
        width: '100%',
        marginVertical: 12,
        alignItems: 'center',
    },
    historyTitle: {
        color: '#64748b',
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        marginBottom: 6,
        letterSpacing: 0.5,
    },
    historyList: {
        flexDirection: 'row',
        justifyContent: 'center',
        flexWrap: 'wrap',
    },
    historyItem: {
        backgroundColor: '#1e293b',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        marginHorizontal: 4,
        marginVertical: 4,
        borderWidth: 1,
        borderColor: '#334155',
    },
    historyItemText: {
        color: '#94a3b8',
        fontSize: 14,
        fontWeight: '700',
    },
    statusTextSuccess: {
        color: '#34d399',
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 10,
    },
    statusTextError: {
        color: '#f87171',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: 10,
    },
    restartButton: {
        backgroundColor: '#10b981', // Emerald button on restart
        shadowColor: '#10b981',
    },
});

export default styles;