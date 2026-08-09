import { useLocalSearchParams } from 'expo-router';
import { Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Kiểm tra có đang chạy trên web không
const isWeb = Platform.OS === 'web';

export default function WebViewScreen() {
    const { url } = useLocalSearchParams<{ url: string }>();
    const webUrl = url || 'http://14.225.168.113';

    if (isWeb) {
        // Dùng iframe cho web platform
        return (
            <SafeAreaView style={styles.container}>
                <iframe
                    src={webUrl}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    title="Web App"
                />
            </SafeAreaView>
        );
    }

    // Native platforms dùng WebView
    const { WebView } = require('react-native-webview');
    return (
        <SafeAreaView style={styles.container}>
            <WebView
                source={{ uri: webUrl }}
                style={styles.webview}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                allowsBackForwardNavigationGestures={true}
                originWhitelist={['*']}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    webview: {
        flex: 1,
    },
});