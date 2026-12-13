# Cash Predict website

Horizon is a static site for https://cashpredict.app. The first screen plays a
20.7-second silent tour of the Cash Predict dashboard and Future Outlook. The
app footage comes from a fresh iPhone Duo outer display recording on iOS 27.3
with isolated fictional data. The illustrated landscape, device surround and tap
indicators were added during editing. The interactive forecast example uses
a separate fictional balance and does not access any visitor data.

## Hosting and local review

The existing GitHub Pages repository publishes from the root of master. Keep
CNAME and the legal PDFs intact. Only publish when explicitly requested.
The local previews directory contains historical designs outside the release.

Open index.html or serve this directory on loopback for browser testing.

```sh
python3 scripts/check-site.py
node --check assets/js/site.js
node scripts/check-interactions.cjs
# Optional when the archived designs are present
python3 scripts/check-site.py --include-previews
```

## Hero video

Keep both H.264 MP4 files in assets/horizon with their matching JPEGs.
The mobile cut places the phone below the heading at 1:1 and narrower ratios.
Wider viewports show the desktop cut with the phone on the right. Match the
media queries for the poster, video and stylesheet. The clips have identical
timelines so playback can continue when the layout changes. Encode silent
30 fps video with the MP4 metadata at the beginning for streaming.

Verify that play and pause work, the loop returns to the opening dashboard,
and scrolling offscreen stops playback. Reduced motion or data saver starts
with the still image. Without JavaScript the poster, download links, sample
chart and native FAQ disclosures remain available. Exercise the date controls
and confirm the balance changes from $2,250 to $850 to $2,850.

## Product gallery

The December 11 gallery in img/horizon contains eight original iPhone 18 Pro
captures and one iPad (A16) landscape capture. The app ran in light mode on
the retained 27.3 simulators with fictional, isolated data and no cloud sync.
See provenance.json for dimensions, hashes and the app revision. The app
tour uses the original Apple frames from img/apple. The iPad PNG retains
its native orientation metadata. Open each screenshot and test zoom, Escape,
and keyboard focus return. Without script support each image links to its PNG.

The video landscape and page use the onboarding navy (#171C46) and the
shared AccentColor (#0CC775). Light sections use onboarding paper (#F8F7F2)
and darker green lettering for contrast. The site respects system appearance.

## Search and pricing

Keep the canonical URL and sitemap on https://cashpredict.app/. The crawler
policy allows public search and OAI-SearchBot while excluding GPTBot. The
HTML includes the app description, product screenshots, annual US Plus price
and FAQ without requiring JavaScript. When the US subscription changes, verify
the App Store listing and update the pricing section, FAQ, metadata, structured
offers and tests together. Keep regional pricing guidance visible.

Check the responsive menu, repeated privacy links, Escape and no-script behavior
in addition to the automated checks. The hero replaces the previous decorative
timeline. Reduced motion uses its still frame and disables copy reveals.

## Earlier feature and policy review

The previous review used version 27.0.4, commit
`5fca70cee1a9ae1d90065da37b800a8d41daa78a` in `kleber-maia/cash-predict`:

| Website claim | App source evidence |
| --- | --- |
| Savings goals and debt payoff | `Model/Account.swift`, `AI Tools/GoalsTool.swift`, current Goals screenshot |
| Multi-year Future Outlook and assumptions | `Model/ProjectionSettings.swift`, `Helpers/ProjectionCalculator.swift`, current Outlook screenshot |
| Financial insights | `Helpers/InsightsHelper.swift`, `Views/Cards/GlobalInsightsCard.swift` |
| 3-, 6-, 12-month dashboard chart range | App `README.md`, Settings display configuration |
| iCloud sync | `Helpers/Extensions/SyncEngine+Ext.swift`, `Helpers/SyncHelper.swift` |
| Widgets and Siri Shortcuts | `Widget/`, `Cash Predict/App Intents/`, app development guide |
| User-initiated one-year PDF export for AI | `SwiftUI/AIExportView.swift` |
| Private chat currently disabled | `SwiftUI/AIExperienceView.swift`: `privateChatEnabled = false` |
| iOS/iPadOS 26+, Apple silicon macOS 26+ | App `README.md` and deployment configuration |
| Analytics API calls supply aggregate account balances | `Helpers/AnalyticsHelper.swift`, `Model/Account.swift`, `AppDelegate.swift` |
| Free app advertising, Plus removes ads | `Helpers/AdManager.swift`, `Helpers/StoreHelper.swift` |

Paths in the table are relative to the app's `Cash Predict/` folder unless a
repository-level path is shown. No Apple Watch app exists. Old Watch support
claims and unverified rating/review-count metadata were removed. Absolute
no-transmission or complete-privacy claims were replaced with specific facts
about sign-up, iCloud, analytics, advertising and optional sharing. Existing
privacy-policy and terms PDFs are retained unchanged. A read-only comparison
found that the legacy privacy PDF’s no-transmission-except-iCloud promise and
complete-anonymity wording need review against current analytics API calls and a
persistent user ID. Actual production network transmission was not tested. The
GoogleService-Info.plist IS_ANALYTICS_ENABLED flag is false, but Firebase lists
that as an unread field; it is not a documented collection gate. This website
work does not change app telemetry or rewrite legal policies. The standard EULA
showed no additional material product-feature inconsistency in this comparison.

## Archived screenshots and Apple artwork

`img/current/provenance.json` is the source of truth for seven original native PNGs,
app baseline/version, device, runtime, fictional $60k dataset and capture method.
Those files have not been retouched, recomposed, cropped or re-encoded in this step.
Every screenshot in the archived gallery is displayed in full inside an official frame.
Links to original PNGs remain for inspection. The native app’s existing chart-label
clipping is visible faithfully; this website work does not change the app.

Official source: https://developer.apple.com/design/resources/#product-bezels
Guidelines: https://developer.apple.com/app-store/marketing/guidelines/

The user approved the bundled Apple Design Resources license LYL142 (06/21/2023):
“Yes, accept the Apple resource license”. Both official packages were opened read-only.
`img/apple/Apple-Design-Resources-License.txt` preserves the readable bundled terms;
`img/apple/provenance.json` records the exact downloads, hashes, screen geometry and
approval quote. This is licensed Apple artwork for depictions of the Apple-platform
app, not a general-purpose clip-art package or standalone asset redistribution.

| Capture | Official frame | Native canvas | Screen opening |
| --- | --- | --- | --- |
| Six iPhone 18 Pro portrait screens | iPhone 18 Pro, Black, Portrait | 1350×2760 | x72, y69, 1206×2622 |
| iPad (A16) landscape | iPad (A16), Silver, Landscape | 2760×2040 | x200, y200, 2360×1640 |

Apple PNGs are copied byte-for-byte and displayed without added shadows, tilt,
perspective, flipping, animation or crop. Screens scale uniformly to their matching
openings; the iPad capture’s original PNG orientation metadata is retained. Native
corner masking sits beneath the unmodified artwork. Promotional copy stays beside
the devices. The footer credits Apple trademarks and links the artwork license.

Review captures and temporary downloads live under `/tmp/cashpredict-site-review`
and `/tmp/cashpredict-apple-frames`; they are not deployment output. The app checkout,
normal financial store, existing stash and accepted App Store artwork are untouched.

## Link-share thumbnail

Render scripts/social-card.html at 1200 × 630 with a device scale of one.
Export to img/social/horizon.jpg. The share card uses the same opening
artwork as the website. Update both social URLs when changing the filename.

## Road trip film

The second section plays the 26-second film on demand using native controls.
Keep assets/horizon/road-trip.mp4 and its JPEG poster together. The film has
stereo sound and uses fictional balances. Check playback and seeking on mobile
and desktop separately from the silent hero tour.
