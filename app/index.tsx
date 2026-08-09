// src/app/index.tsx
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

const WEB_URL_STORAGE_KEY = '@mobile-webview/url';
const DEFAULT_WEB_URL = 'http://14.225.168.113/';

export default function HomeScreen() {
  const [url, setUrl] = useState(DEFAULT_WEB_URL);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const openSavedWebView = async () => {
      try {
        const savedUrl = await AsyncStorage.getItem(WEB_URL_STORAGE_KEY);

        router.replace({
          pathname: '/webview',
          params: { url: savedUrl ?? DEFAULT_WEB_URL },
        });
      } catch {
        router.replace({
          pathname: '/webview',
          params: { url: DEFAULT_WEB_URL },
        });
      } finally {
        setIsLoading(false);
      }
    };

    openSavedWebView();
  }, [router]);

  const handleOpenWebView = async () => {
    if (!url.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập địa chỉ web');
      return;
    }

    let finalUrl = url.trim();
    if (!finalUrl.startsWith('http')) {
      finalUrl = 'https://' + finalUrl;
    }

    try {
      await AsyncStorage.setItem(WEB_URL_STORAGE_KEY, finalUrl);
    } catch {
      Alert.alert('Lỗi', 'Không thể lưu địa chỉ web. Vui lòng thử lại.');
      return;
    }

    router.replace({
      pathname: '/webview' as any,
      params: { url: finalUrl },
    });
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MindFC</Text>
      <Text style={styles.subtitle}>Nhập địa chỉ website của bạn</Text>

      <TextInput
        style={styles.input}
        placeholder="https://example.com"
        value={url}
        onChangeText={setUrl}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <Button title="Xác nhận" onPress={handleOpenWebView} />

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  note: {
    marginTop: 30,
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
