import React, { useEffect, useState } from 'react';
import { View, Text, Image } from 'react-native';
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
      <View style={styles.innerContainer}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            {nativeAd.icon ? (
              <Image source={{ uri: nativeAd.icon.uri }} style={styles.icon} />
            ) : (
              <View style={[styles.icon, styles.placeholderIcon]} />
            )}
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.headline}>{nativeAd.headline}</Text>
            <View style={styles.row}>
              {nativeAd.starRating ? (
                <Text style={styles.stars}>
                  {'★'.repeat(Math.round(nativeAd.starRating))}
                </Text>
              ) : null}
              <Text style={styles.tagline} numberOfLines={2}>
                {nativeAd.body}
              </Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.advertiser}>{nativeAd.advertiser}</Text>
              {nativeAd.store ? (
                <Text style={styles.advertiser}> • {nativeAd.store}</Text>
              ) : null}
              {nativeAd.price ? (
                <Text style={styles.advertiser}> • {nativeAd.price}</Text>
              ) : null}
            </View>
          </View>
        </View>

        <NativeMediaView style={styles.media} />

        <View style={styles.callToAction}>
          <Text style={styles.installButtonText}>{nativeAd.callToAction}</Text>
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
      </View>
    </NativeAdView>
  );
};

export default CustomNativeAd;
