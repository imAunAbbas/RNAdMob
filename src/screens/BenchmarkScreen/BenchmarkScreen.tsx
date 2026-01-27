import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

import { useAdBenchmark } from '../../hooks/useAdBenchmark';
import LoadingOverlay from '../../components/LoadingOverlay/LoadingOverlay';
import CustomNativeAd from '../../components/CustomNativeAd/CustomNativeAd';
import { AD_UNITS } from '../../constants/ads';
import { styles } from './BenchmarkScreen.styles';

const BenchmarkScreen = () => {
  const {
    loading,
    currentAdType,
    requestStart,
    nativeAd,
    lastMetrics,
    handleLoadAd,
    setNativeAd,
  } = useAdBenchmark();

  return (
    <SafeAreaView style={styles.container}>
      <LoadingOverlay
        visible={loading}
        adType={currentAdType}
        requestStartTimestamp={requestStart}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>AdMob Performance</Text>
        <Text style={styles.subHeader}>New Architecture (Fabric)</Text>

        {lastMetrics && (
          <View style={styles.metricsCard}>
            <Text style={styles.metricsTitle}>
              Last Run: {lastMetrics.type}
            </Text>
            <View style={styles.metricRow}>
              <Text>Load Latency:</Text>
              <Text style={styles.metricValue}>{lastMetrics.load}</Text>
            </View>
            <View style={styles.metricRow}>
              <Text>Show Latency:</Text>
              <Text style={styles.metricValue}>{lastMetrics.show}</Text>
            </View>
          </View>
        )}

        <View style={styles.grid}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleLoadAd('APP_OPEN')}
          >
            <Text style={styles.buttonText}>App Open Ad</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => handleLoadAd('INTERSTITIAL')}
          >
            <Text style={styles.buttonText}>Interstitial</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => handleLoadAd('REWARDED')}
          >
            <Text style={styles.buttonText}>Rewarded</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              setNativeAd({ id: `native_${Date.now()}`, data: true })
            }
          >
            <Text style={styles.buttonText}>Native Ad</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Banner Ad</Text>
          <BannerAd
            unitId={AD_UNITS.BANNER}
            size={BannerAdSize.BANNER}
            requestOptions={{
              requestNonPersonalizedAdsOnly: true,
            }}
          />
        </View>

        {nativeAd && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Native Ad Container</Text>
            <CustomNativeAd adId={nativeAd.id} nativeAd={null} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default BenchmarkScreen;
