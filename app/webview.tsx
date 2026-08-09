import { useLocalSearchParams } from 'expo-router';
import { Platform, StyleSheet } from 'react-native';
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
                setBuiltInZoomControls={false}
                setDisplayZoomControls={false}
                injectedJavaScriptBeforeContentLoaded={disableZoomScript}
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
