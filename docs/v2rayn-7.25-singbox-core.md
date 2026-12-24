# v2rayN v7.25.6 + sing-box v1.14.10 Dual-Core & Real-Ping `-1 ms` Fix

> Verified: `2026-12-24` · Applies to **v2rayN v7.25.6+** (Windows / macOS / Linux) with **sing-box v1.14.10**

## 1. When to Use sing-box Core in v2rayN 7.x

v2rayN v7.25.6 supports running **Xray-core** for standard proxy traffic while delegating **TUN mode** or **Hysteria2 / TUIC / WireGuard** protocols to **sing-box v1.14.10**.

- Full v2rayN v7.25.6 Chinese Setup & Dual-Core Guide: [v2rayn.icu](https://v2rayn.icu/)
- sing-box v1.14.10 `.srs` Migration Reference: [sing-box.site/articles/rule-set-migration](https://sing-box.site/articles/rule-set-migration)

## 2. Fixing Real-Ping `-1 ms` / Timeout Errors

If nodes show valid TCP ping but fail with **`-1 ms`** on Real Delay (`Ctrl+R`) or fail to route traffic under sing-box core:

1. **Check System Clock Drift**: TLS 1.3, VLESS Reality, and VMess fail immediately if your OS clock is off by more than 60 seconds. Re-sync Windows/macOS NTP time.
2. **Validate `.srs` Schema Compatibility**: Legacy configs containing `route.geoip`, `route.geosite`, or `outbound.type = "dns"` fail silently or abort sing-box 1.12–1.14 startup. Run our checker:
   ```bash
   node scripts/validate-config.mjs path/to/your-singbox.json
   ```
3. **Avoid Port & TUN Collisions**: Ensure no background Clash/Mihomo TUN adapter is active when enabling v2rayN's **Enable TUN** toggle (requires Administrator privilege on Windows).
4. **Full Step-by-Step Checklist**: [v2rayn.icu/articles/real-ping-minus-one-timeout-fix](https://v2rayn.icu/articles/real-ping-minus-one-timeout-fix)

## 3. Ready-to-Use Templates in This Repo

- Full TUN + FakeIP + AI Unlock: [`../templates/singbox-1.14-tun-ai.json`](../templates/singbox-1.14-tun-ai.json)
- Minimal Local Mixed Port (`127.0.0.1:7890`): [`../templates/singbox-1.14-mixed-simple.json`](../templates/singbox-1.14-mixed-simple.json)
