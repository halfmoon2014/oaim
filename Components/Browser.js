import React, {useRef} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {WebView} from 'react-native-webview';

const Browser = ({show = true, url = 'https://reactnative.dev/'}) => {
  const webViewRef = useRef(null);

  if (!show) {
    return null;
  }

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{uri: url}}
        startInLoadingState={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        originWhitelist={['*']}
      />
      <Text style={styles.noticeText}>扫码功能已移除，当前仅展示网页内容。</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  noticeText: {
    margin: 8,
    color: '#333',
    textAlign: 'center',
  },
});

export default Browser;
