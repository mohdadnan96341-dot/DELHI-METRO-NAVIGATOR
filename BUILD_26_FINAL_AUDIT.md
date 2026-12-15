# Build 26 — Final audit (1.9.2)

## Implemented
- Single fixed responsive bottom banner placement for online app sessions.
- Safe-area aware sizing and reserved bottom content space to avoid covering route controls.
- Banner hidden offline and when the ad provider returns no ad.
- Removed duplicate top ad placement.
- Documented AdSense Auto ads Vignette as the provider-controlled launch interstitial option for eligible PWA sites; no artificial countdown or guarantee of an ad on every app launch.
- Ads remain fail-closed and disabled until approved publisher/slot IDs and compliant consent setup are supplied.

## Verification
- Regression: 95 passed, 0 failed.
- Exhaustive route pairs: 75,625; unreachable pairs: 0; non-adjacent segments: 0; direction errors: 0; route-part errors: 0.
- Security: 8/8 passed.
- Mobile HTTP smoke: 16/16 passed.
- Station reconciliation: partial; DMRC row-by-row official verification remains open.

## Release limitations
- Real advertisements are not active: publisher and slot IDs are blank; `enabled:false` and `testMode:true` remain intentional.
- Vignette interstitial availability/frequency is controlled by AdSense account eligibility and settings, not guaranteed on every launch.
- This is a PWA, not a signed APK/AAB. HTTPS hosting and owner account setup are still required.
- No live train feed is integrated.
