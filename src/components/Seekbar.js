import React, { useRef } from 'react';
import { View } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { styles } from '../styles/styles';

export default function Seekbar({ progress, onSeek }) {
  const seekbarWidthRef = useRef(1);

  const seekGesture = Gesture.Pan().onUpdate(e => {
    const ratio = Math.max(0, Math.min(e.x / seekbarWidthRef.current, 1));
    onSeek(ratio * 100);
  });

  return (
    <View
      style={styles.seekbarContainer}
      onLayout={e => (seekbarWidthRef.current = e.nativeEvent.layout.width)}
    >
      <GestureDetector gesture={seekGesture}>
        <View style={styles.seekbarTrack}>
          <View style={[styles.seekbarFill, { flex: progress }]} />
          <View style={{ flex: 1 - progress }} />
        </View>
      </GestureDetector>
    </View>
  );
}
