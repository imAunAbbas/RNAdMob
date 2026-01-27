import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import AdManager from '../managers/AdManager';
import { AdType } from '../types';

interface NativeAdState {
  id: string;
  data: any;
}

interface LastMetrics {
  type: string;
  load: string;
  show: string;
}

export const useAdBenchmark = () => {
  const [loading, setLoading] = useState(false);
  const [currentAdType, setCurrentAdType] = useState<string>('');
  const [requestStart, setRequestStart] = useState(0);
  const [nativeAd, setNativeAd] = useState<NativeAdState | null>(null);
  const [lastMetrics, setLastMetrics] = useState<LastMetrics | null>(null);
  const [bannerVisible, setBannerVisible] = useState(false);

  const handleLoadAd = useCallback(async (type: AdType) => {
    setLoading(true);
    setCurrentAdType(type);
    const start = Date.now();
    setRequestStart(start);
    setNativeAd(null);
    setLastMetrics(null);

    // Reset banner if requesting a new one
    if (type === 'BANNER') {
      setBannerVisible(false);
      // Small delay to ensure unmount -> mount to trigger new request
      setTimeout(() => {
        setBannerVisible(true);
      }, 50);
      return;
    } else {
      setBannerVisible(false);
    }

    try {
      let adObject: any;
      let adId: string = '';

      if (type === 'APP_OPEN') {
        const result = await AdManager.loadAppOpenAd();
        adObject = result.ad;
        adId = result.id;
      } else if (type === 'INTERSTITIAL') {
        const result = await AdManager.loadInterstitialAd();
        adObject = result.ad;
        adId = result.id;
      } else if (type === 'REWARDED') {
        const result = await AdManager.loadRewardedAd();
        adObject = result.ad;
        adId = result.id;
      } else if (type === 'NATIVE') {
        const result = await AdManager.loadNativeAd();
        setNativeAd({ id: result.id, data: result.ad });
      }

      if (adObject) {
        adObject.addAdEventListener('closed', () => {
          setTimeout(() => {
            const m = AdManager.getMetrics(adId);
            if (m) {
              setLastMetrics({
                type,
                load: m.latencyLoad ? `${m.latencyLoad}ms` : 'N/A',
                show: m.latencyShow ? `${m.latencyShow}ms` : 'N/A',
              });
            }
          }, 100);
        });

        adObject.show();
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', `Failed to load ${type}`);
      setLoading(false);
    } finally {
      // Banner handles its own loading state via callback (and returns early)
      setLoading(false);
    }
  }, []);

  const handleBannerLoaded = useCallback(() => {
    setLoading(false);
    const now = Date.now();
    const loadTime = now - requestStart;

    setLastMetrics({
      type: 'BANNER',
      load: `${loadTime}ms`,
      show: 'N/A', // Banners are shown immediately
    });
  }, [requestStart]);

  return {
    loading,
    currentAdType,
    requestStart,
    nativeAd,
    bannerVisible,
    lastMetrics,
    handleLoadAd,
    setNativeAd,
    handleBannerLoaded,
  };
};
