# sing-box 1.14+ & v2rayN 7.x 原生 .srs 规则集配置模板

面向 **sing-box v1.12 / v1.13 / v1.14.10+** 与 **v2rayN v7.25.6+**（sing-box 内核模式）的现代 JSON 配置模板与兼容性检测脚本。彻底修复升级新版后常见的 `geoip/geosite is deprecated`、旧版 `dns-out` 及入站 `sniff` 废弃报错。

> 最近核验：`2026-12-24` · 适配 `sing-box v1.14.10` / `v2rayN v7.25.6`

## 目录结构

```text
singbox-ruleset-templates/
├── templates/
│   ├── singbox-1.14-tun-ai.json       # TUN 虚拟网卡 + FakeIP 防泄漏 + 原生 .srs + AI 独立分流模板
│   └── singbox-1.14-mixed-simple.json # 轻量本地混合端口 (127.0.0.1:7890) 桌面端极简模板
├── scripts/
│   └── validate-config.mjs            # Node.js 兼容性检查脚本（一键排查 1.12+ 废弃字段）
├── docs/
│   └── v2rayn-7.25-singbox-core.md    # v2rayN v7.25.6 双核配置与真连接 -1 ms 排查笔记
└── LICENSE                            # MIT License
```

## 核心迁移要点（sing-box 1.12+ → 1.14.10）

| 旧版写法（已废弃 / 报错） | 新版 1.14+ 推荐写法 |
| :--- | :--- |
| `route.geoip` / `route.geosite` | `route.rule_set` 远程二进制 `.srs` 文件 |
| `outbounds: [{ type: "dns" }]` | `route.rules: [{ protocol: "dns", action: "hijack-dns" }]` |
| `inbounds: [{ sniff: true }]` | `route.rules: [{ action: "sniff" }]` |
| `outbounds: [{ type: "block" }]` | `route.rules: [{ ..., action: "reject" }]` |

## 快速校验现有配置文件

无需安装任何第三方依赖（Node.js 18+ 即可运行）：

```bash
node scripts/validate-config.mjs templates/singbox-1.14-tun-ai.json
```

## 可视化在线生成器

如果想在浏览器中按需勾选规则集、TUN、FakeIP 与 AI 平台分流后直接导出可用 JSON（纯前端本地生成）：
- [sing-box Rule-Set Studio（在线 .srs 配置生成器）](https://singbox-ruleset-studio.pages.dev/)

## 相关技术文档与配套仓库

- **sing-box v1.14.10** `.srs` 迁移指南与排错文档：[sing-box.site](https://sing-box.site/) · [规则集迁移详解](https://sing-box.site/articles/rule-set-migration)
- **v2rayN v7.25.6** 双核（Xray + sing-box）配置与真连接排查：[v2rayn.icu](https://v2rayn.icu/) · [真连接延迟 -1 排查](https://v2rayn.icu/articles/real-ping-minus-one-timeout-fix)
- 如果你使用 **FlClash / Clash Verge Rev / Bettbox** 等 Mihomo 内核客户端，可参考：[rulekingx/mihomo-ai-rules](https://github.com/rulekingx/mihomo-ai-rules)
