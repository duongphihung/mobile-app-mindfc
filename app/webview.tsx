import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Kiểm tra có đang chạy trên web không
const isWeb = Platform.OS === 'web';

// Khóa phóng to/thu nhỏ cho những website không tự khai báo viewport phù hợp.
const disableZoomScript = `
  (function () {
    var viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement('meta');
      viewport.name = 'viewport';
      document.head.appendChild(viewport);
    }

    viewport.setAttribute(
      'content',
      'width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no'
    );

    document.addEventListener('gesturestart', function (event) {
      event.preventDefault();
    }, { passive: false });

    document.addEventListener('touchmove', function (event) {
      if (event.touches.length > 1) event.preventDefault();
    }, { passive: false });

    document.addEventListener('dblclick', function (event) {
      event.preventDefault();
    }, { passive: false });
  })();
  true;
`;

export default function WebViewScreen() {
    const { url } = useLocalSearchParams<{ url: string }>();
    const webUrl = url || 'http://14.225.168.113';
    const [isLoading, setIsLoading] = useState(true);

    if (isWeb) {
        // Dùng iframe cho web platform
        return (
            <SafeAreaView style={styles.container}>
                <iframe
                    src={webUrl}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    title="Web App"
                    onLoad={() => setIsLoading(false)}
                />
                {isLoading && <LoadingOverlay />}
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
                setBuiltInZoomControls={false}
                setDisplayZoomControls={false}
                injectedJavaScriptBeforeContentLoaded={disableZoomScript}
                allowsBackForwardNavigationGestures={true}
                originWhitelist={['*']}
                onLoadStart={() => setIsLoading(true)}
                onLoadEnd={() => setIsLoading(false)}
            />
            {isLoading && <LoadingOverlay />}
        </SafeAreaView>
    );
}

function LoadingOverlay() {
    return (
        <View pointerEvents="none" style={styles.loadingOverlay}>
            <View style={styles.loadingCard}>
                <View style={styles.spinnerContainer}>
                    <ActivityIndicator size="large" color="#2563eb" />
                </View>
                <Text style={styles.loadingTitle}>Đang tải trang</Text>
                <Text style={styles.loadingDescription}>
                    Vui lòng chờ trong giây lát...
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    webview: {
        flex: 1,
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        justifyContent: 'center',
    },
    loadingCard: {
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 24,
        elevation: 4,
        paddingHorizontal: 40,
        paddingVertical: 32,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 20,
    },
    spinnerContainer: {
        alignItems: 'center',
        backgroundColor: '#eff6ff',
        borderRadius: 28,
        height: 56,
        justifyContent: 'center',
        marginBottom: 18,
        width: 56,
    },
    loadingTitle: {
        color: '#0f172a',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 6,
    },
    loadingDescription: {
        color: '#64748b',
        fontSize: 14,
    },
});
