import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import AdManager, { AdType } from '../managers/AdManager';
import LoadingOverlay from '../components/LoadingOverlay';
import CustomNativeAd from '../components/CustomNativeAd';
import {
  BannerAd,
  BannerAdSize,
  TestIds,
} from 'react-native-google-mobile-ads';

const BenchmarkScreen = () => {
  const [loading, setLoading] = useState(false);
  const [currentAdType, setCurrentAdType] = useState<string>('');
  const [requestStart, setRequestStart] = useState(0);
  const [nativeAd, setNativeAd] = useState<{ id: string; data: any } | null>(
    null,
  );

  const handleLoadAd = async (type: AdType) => {
    setLoading(true);
    setCurrentAdType(type);
    const start = Date.now();
    setRequestStart(start);
    setNativeAd(null); // Clear previous native ad

    try {
      if (type === 'APP_OPEN') {
        const ad = await AdManager.loadAppOpenAd();
        ad.show();
      } else if (type === 'INTERSTITIAL') {
        const ad = await AdManager.loadInterstitialAd();
        ad.show();
      } else if (type === 'REWARDED') {
        const ad = await AdManager.loadRewardedAd();
        ad.show();
      } else if (type === 'NATIVE') {
        // Native implementation differs as it's a component
        // In a real scenario, we might pre-load the native ad data or just render the component
        // For this benchmark, we'll simulate the "Load" action leading to the component render
        // but Native ads usually load inside the view.
        // We will just toggle state to show the Native Ad View which handles its own loading?
        // No, to benchmark "Load time", we should use a Native Ad Loader manually if possible,
        // or accept that <NativeAdView> handles it.
        // Let's rely on standard <NativeAdView> behavior but we can't easily measure "Load" without a loader.
        // However, react-native-google-mobile-ads provides AdManager for native ads?
        // Actually, usually we use NativeAdLoader.
        // For simplicity in this benchmark, we will render the component and let it load, measuring from Mount to Load event.
        setNativeAd({ id: `native_${Date.now()}`, data: {} }); // Placeholder to trigger render
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', `Failed to load ${type}`);
    } finally {
      // For full screen ads, they show immediately after load in this flow, stop loading spinner
      if (type !== 'NATIVE') {
        setLoading(false);
      }
    }
  };

  // For Native Ad, we pass a "Ref" or just let the component handle logic.
  // We need to pass the "AdUnitID" to the CustomNativeAd components?
  // Actually CustomNativeAd wraps NativeAdView.

  return (
    <SafeAreaView style={styles.container}>
      <LoadingOverlay
        visible={loading}
        adType={currentAdType}
        requestStartTimestamp={requestStart}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>AdMob Performance</Text>
        <Text style={styles.subHeader}>New Architecture / Fabric</Text>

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
            unitId={TestIds.BANNER}
            size={BannerAdSize.FULL_BANNER}
            requestOptions={{
              requestNonPersonalizedAdsOnly: true,
            }}
          />
        </View>

        {nativeAd && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Native Ad Container</Text>
            {/* 
                  Real implementation of Native Ad requires AdLoader or AdManager usage 
                  We will use the CustomNativeAd component which should handle the ad repository 
                  OR we pass the adUnitID to the NativeAdView 
                */}
            <CustomNativeAd
              adId={nativeAd.id}
              nativeAd={null} // We need to fix this to actually load an ad or pass unitID
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subHeader: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginBottom: 30,
  },
  button: {
    backgroundColor: 'white',
    paddingVertical: 20,
    paddingHorizontal: 15,
    width: '47%',
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  section: {
    marginTop: 20,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
});

export default BenchmarkScreen;
