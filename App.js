import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import CameraScreen from './components/CameraScreen';
import CapturedImageView from './components/CapturedImageView';

export default function App() {
  const [capturedPhoto, setCapturedPhoto] = useState(null);

  return (
    <View style={styles.container}>
      {capturedPhoto ? (
        <CapturedImageView
          photoUri={capturedPhoto}
          onRetake={() => setCapturedPhoto(null)}
        />
      ) : (
        <CameraScreen onCapture={(uri) => setCapturedPhoto(uri)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});
