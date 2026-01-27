import mobileAds, {
  AppOpenAd,
  InterstitialAd,
  RewardedAd,
  TestIds,
  AdEventType,
  RewardedAdEventType,
} from 'react-native-google-mobile-ads';

// Ad Unit IDs (Test IDs)
const AD_UNITS = {
  APP_OPEN: TestIds.APP_OPEN,
  BANNER: TestIds.BANNER,
  INTERSTITIAL: TestIds.INTERSTITIAL,
  REWARDED: TestIds.REWARDED,
  NATIVE: 'ca-app-pub-3940256099942544/2247696110', // Native Advanced Test ID
};

export type AdType =
  | 'APP_OPEN'
  | 'BANNER'
  | 'INTERSTITIAL'
  | 'REWARDED'
  | 'NATIVE';

interface AdPerformanceMetrics {
  requestStart: number;
  adLoaded: number | null;
  adShown: number | null;
  latencyLoad: number | null;
  latencyShow: number | null;
}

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
  async loadAppOpenAd(): Promise<AppOpenAd> {
    const id = `app_open_${Date.now()}`;
    this.startTracking(id);

    const appOpenAd = AppOpenAd.createForAdRequest(AD_UNITS.APP_OPEN, {
      requestNonPersonalizedAdsOnly: true,
    });

    return new Promise((resolve, reject) => {
      appOpenAd.addAdEventListener(AdEventType.LOADED, () => {
        this.markLoaded(id);
        resolve(appOpenAd);
      });
      appOpenAd.addAdEventListener(AdEventType.ERROR, error => {
        console.error('App Open Ad Failed', error);
        reject(error);
      });
      appOpenAd.load();
    });
  }

  // --- Interstitial Ad ---
  async loadInterstitialAd(): Promise<InterstitialAd> {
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
        resolve(interstitial);
      });
      interstitial.addAdEventListener(AdEventType.ERROR, error => {
        reject(error);
      });
      interstitial.load();
    });
  }

  // --- Rewarded Ad ---
  async loadRewardedAd(): Promise<RewardedAd> {
    const id = `rewarded_${Date.now()}`;
    this.startTracking(id);

    const rewarded = RewardedAd.createForAdRequest(AD_UNITS.REWARDED, {
      requestNonPersonalizedAdsOnly: true,
    });

    return new Promise((resolve, reject) => {
      rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
        this.markLoaded(id);
        resolve(rewarded);
      });
      // RewardedAd uses AdEventType.ERROR for failures or just handle logical rejects
      // AdEventType.ERROR is safe
      rewarded.addAdEventListener(AdEventType.ERROR, error => {
        reject(error);
      });
      rewarded.load();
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
