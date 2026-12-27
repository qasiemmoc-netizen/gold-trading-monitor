GOLD TRADING ASSISTANT — PWA V2

This is an installable PWA frontend prototype.
Includes:
- Web app manifest and 192/512 icons
- Service worker cache for offline app shell
- Install button (appears when browser supports install prompt)
- Android Chrome "Add to Home screen" fallback
- Daily bias and session dashboard placeholders
- Notification master switch and individual alert switches (saved in browser)
- Browser test notification
- Daily/weekly TP and SL statistics placeholders

IMPORTANT: This is NOT yet a live signal application.
Not connected yet:
- XAUUSD live price/candles
- Daily/weekly bias calculation
- ICT/SMC OB/FVG/CHoCH/BOS strategy engine
- Kill-zone timing engine
- Cloud push notifications / Telegram / WhatsApp
- Real signal outcome storage and TP/SL statistics

HOW TO INSTALL ON ANDROID:
1. Upload all files in this folder to a static HTTPS host (for example GitHub Pages).
2. Open the published HTTPS address in Google Chrome on Android.
3. Tap "Install Gold Monitor" if shown, otherwise Chrome menu ⋮ > Install app / Add to Home screen.
4. Open the installed app and test its notification permission.

You can edit files on Android with a code editor, but hosting is required for reliable PWA installation and push notifications.
For real push notifications when the app is closed, a secure backend and push subscription service must be added. Browser test notifications are only a local permission test.
