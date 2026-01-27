export type AdType =
  | 'APP_OPEN'
  | 'BANNER'
  | 'INTERSTITIAL'
  | 'REWARDED'
  | 'NATIVE';

export interface AdPerformanceMetrics {
  requestStart: number;
  adLoaded: number | null;
  adShown: number | null;
  latencyLoad: number | null;
  latencyShow: number | null;
}

export interface NativeAdData {
  id: string;
  data: any;
}
