import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { NativeAdView, NativeMediaView } from 'react-native-google-mobile-ads';
import AdManager from '../../managers/AdManager';
import { formatDuration } from '../../utils/formatting';
import { styles } from './CustomNativeAd.styles';

interface Props {
  adId: string;
  nativeAd: any;
}

const CustomNativeAd: React.FC<Props> = ({ adId, nativeAd }) => {
  const [metrics, setMetrics] = useState(AdManager.getMetrics(adId));

  useEffect(() => {
    setMetrics(AdManager.getMetrics(adId));
    AdManager.markShown(adId);
    setTimeout(() => {
      setMetrics(AdManager.getMetrics(adId));
    }, 50);
  }, [adId]);

  if (!nativeAd) return null;

  return (
    <NativeAdView style={styles.container} nativeAd={nativeAd}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={[styles.icon, styles.placeholderIcon]} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.headline}>Headline</Text>
          <Text style={styles.tagline}>Tagline</Text>
          <Text style={styles.advertiser}>Advertiser</Text>
        </View>
      </View>

      <NativeMediaView style={styles.media} />

      <View style={styles.callToAction}>
        <Text style={styles.installButtonText}>Install Config</Text>
      </View>

      <View style={styles.overlay} pointerEvents="none">
        <Text style={styles.overlayText}>Native Ad</Text>
        {metrics?.latencyLoad && (
          <Text style={styles.overlayText}>
            Load: {formatDuration(metrics.latencyLoad)}
          </Text>
        )}
        {metrics?.latencyShow && (
          <Text style={styles.overlayText}>
            Show: {formatDuration(metrics.latencyShow)}
          </Text>
        )}
      </View>
    </NativeAdView>
  );
};

export default CustomNativeAd;
