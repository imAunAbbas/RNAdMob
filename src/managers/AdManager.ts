import mobileAds, {
  AppOpenAd,
  InterstitialAd,
  RewardedAd,
  NativeAd,
  AdEventType,
  RewardedAdEventType,
} from 'react-native-google-mobile-ads';

import { AD_UNITS } from '../constants/ads';
import { AdPerformanceMetrics } from '../types';

class AdManager {
  private static instance: AdManager;
  private currentMetrics: Record<string, AdPerformanceMetrics> = {};

  private constructor() {
    mobileAds()
      .initialize()
      .then(adapterStatuses => {
        console.log('AdMob Initialized', adapterStatuses);
      });
  }

  static getInstance(): AdManager {
    if (!AdManager.instance) {
      AdManager.instance = new AdManager();
    }
    return AdManager.instance;
  }

  getMetrics(id: string): AdPerformanceMetrics | undefined {
    return this.currentMetrics[id];
  }

  // --- App Open Ad ---
  async loadAppOpenAd(): Promise<{ ad: AppOpenAd; id: string }> {
    const id = `app_open_${Date.now()}`;
    this.startTracking(id);

    const appOpenAd = AppOpenAd.createForAdRequest(AD_UNITS.APP_OPEN, {
      requestNonPersonalizedAdsOnly: true,
    });

    return new Promise((resolve, reject) => {
      appOpenAd.addAdEventListener(AdEventType.LOADED, () => {
        this.markLoaded(id);
        resolve({ ad: appOpenAd, id });
      });
      appOpenAd.addAdEventListener(AdEventType.OPENED, () => {
        this.markShown(id);
      });
      appOpenAd.addAdEventListener(AdEventType.ERROR, error => {
        console.error('App Open Ad Failed', error);
        reject(error);
      });
      appOpenAd.load();
    });
  }

  // --- Interstitial Ad ---
  async loadInterstitialAd(): Promise<{ ad: InterstitialAd; id: string }> {
    const id = `interstitial_${Date.now()}`;
    this.startTracking(id);

    const interstitial = InterstitialAd.createForAdRequest(
      AD_UNITS.INTERSTITIAL,
      {
        requestNonPersonalizedAdsOnly: true,
      },
    );

    return new Promise((resolve, reject) => {
      interstitial.addAdEventListener(AdEventType.LOADED, () => {
        this.markLoaded(id);
        resolve({ ad: interstitial, id });
      });
      interstitial.addAdEventListener(AdEventType.OPENED, () => {
        this.markShown(id);
      });
      interstitial.addAdEventListener(AdEventType.ERROR, error => {
        reject(error);
      });
      interstitial.load();
    });
  }

  // --- Rewarded Ad ---
  async loadRewardedAd(): Promise<{ ad: RewardedAd; id: string }> {
    const id = `rewarded_${Date.now()}`;
    this.startTracking(id);

    const rewarded = RewardedAd.createForAdRequest(AD_UNITS.REWARDED, {
      requestNonPersonalizedAdsOnly: true,
    });

    return new Promise((resolve, reject) => {
      rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
        this.markLoaded(id);
        resolve({ ad: rewarded, id });
      });
      rewarded.addAdEventListener(AdEventType.OPENED, () => {
        this.markShown(id);
      });
      // RewardedAd uses AdEventType.ERROR for failures or just handle logical rejects
      // AdEventType.ERROR is safe
      rewarded.addAdEventListener(AdEventType.ERROR, error => {
        reject(error);
      });
      rewarded.load();
    });
  }

  // --- Native Ad ---
  async loadNativeAd(): Promise<{ ad: NativeAd; id: string }> {
    const id = `native_${Date.now()}`;
    this.startTracking(id);

    return new Promise((resolve, reject) => {
      NativeAd.createForAdRequest(AD_UNITS.NATIVE, {
        requestNonPersonalizedAdsOnly: true,
      })
        .then(nativeAd => {
          this.markLoaded(id);
          resolve({ ad: nativeAd, id });
        })
        .catch(error => {
          console.error('Native Ad Failed', error);
          reject(error);
        });
    });
  }

  // --- Metrics Helpers ---
  startTracking(id: string) {
    this.currentMetrics[id] = {
      requestStart: Date.now(),
      adLoaded: null,
      adShown: null,
      latencyLoad: null,
      latencyShow: null,
    };
  }

  markLoaded(id: string) {
    if (this.currentMetrics[id]) {
      const now = Date.now();
      this.currentMetrics[id].adLoaded = now;
      this.currentMetrics[id].latencyLoad =
        now - this.currentMetrics[id].requestStart;
    }
  }

  markShown(id: string) {
    if (this.currentMetrics[id]) {
      const now = Date.now();
      this.currentMetrics[id].adShown = now;
      if (this.currentMetrics[id].adLoaded) {
        this.currentMetrics[id].latencyShow =
          now - this.currentMetrics[id].adLoaded;
      }
    }
  }
}

export default AdManager.getInstance();
