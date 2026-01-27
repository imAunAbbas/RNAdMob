import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { formatDuration } from '../utils/formatting';

interface Props {
  visible: boolean;
  adType: string;
  requestStartTimestamp: number;
}

const LoadingOverlay: React.FC<Props> = ({
  visible,
  adType,
  requestStartTimestamp,
}) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (visible) {
      interval = setInterval(() => {
        setElapsed(Date.now() - requestStartTimestamp);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [visible, requestStartTimestamp]);

  if (!visible) return null;

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      exiting={FadeOut.duration(200)}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Loading {adType}...</Text>
        <Text style={styles.timer}>{formatDuration(elapsed)}</Text>
        <Text style={styles.subtext}>Requesting Ad...</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  card: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  timer: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
    fontVariant: ['tabular-nums'],
    marginBottom: 8,
  },
  subtext: {
    fontSize: 14,
    color: '#666',
  },
});

export default LoadingOverlay;
