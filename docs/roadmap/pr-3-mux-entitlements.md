# PR 3: Mux passthrough correlation + entitlement/verification checks

Scope:
- Add Mux Upload `passthrough` with videoId; persist on webhook
- Update DB on asset.ready: muxAssetId, playbackId, durationSec
- Enforce 180s/500MB limits server-side; reject oversize
- Entitlement checks on playback-token and download-offer
- Premium detection: active university seat => free downloads
- Verification gate: only verified coaches get offers
- Add audit logs for every view/download

Deliverables:
- Code + tests + migration
- Postman updates + README notes
