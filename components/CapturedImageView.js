import React from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CapturedImageView({ photoUri, onRetake }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: photoUri }} style={styles.image} />
      <TouchableOpacity style={styles.button} onPress={onRetake}>
        <Text style={styles.buttonText}>Volver a cámara</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  image: { flex: 1, resizeMode: 'contain' },
  button: { backgroundColor: '#1e90ff', padding: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
