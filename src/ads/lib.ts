
import {
  AdEventType,
  InterstitialAd,
  RewardedAd,
  RewardedAdEventType,
  TestIds
} from "react-native-google-mobile-ads";

import {
  ADMOB_INTERSTITIAL_ID,
  ADMOB_REWARDED_ID,
} from "../ads/adsConfig";

const INTERSTITIAL_ID = __DEV__ ? TestIds.INTERSTITIAL : "ca-app-pub-xxxx/yyyy";


// Create ad instances with IDs from adsConfig
export const interstitial = InterstitialAd.createForAdRequest(INTERSTITIAL_ID, {
  requestNonPersonalizedAdsOnly: true,
});

export const rewarded = RewardedAd.createForAdRequest(ADMOB_REWARDED_ID, {
  requestNonPersonalizedAdsOnly: true,
});

// Re-export enums for convenience
// export { AdEventType, RewardedAdEventType }