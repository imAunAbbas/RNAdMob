import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { formatDuration } from '../../utils/formatting';
import { styles } from './LoadingOverlay.styles';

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

export default LoadingOverlay;
