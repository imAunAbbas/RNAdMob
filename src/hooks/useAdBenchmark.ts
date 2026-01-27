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

  const handleLoadAd = useCallback(async (type: AdType) => {
    setLoading(true);
    setCurrentAdType(type);
    const start = Date.now();
    setRequestStart(start);
    setNativeAd(null);
    setLastMetrics(null);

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
        setNativeAd({ id: `native_${Date.now()}`, data: {} });
        setLoading(false);
        return;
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
    } finally {
      if (type !== 'NATIVE') {
        setLoading(false);
      }
    }
  }, []);

  return {
    loading,
    currentAdType,
    requestStart,
    nativeAd,
    lastMetrics,
    handleLoadAd,
    setNativeAd,
  };
};
