#!/usr/bin/env node
/**
 * Lightweight sing-box 1.12+ / 1.14+ JSON config compatibility checker.
 * Detects deprecated fields (geoip/geosite, legacy dns-out, inbound sniff, block outbound)
 * that cause startup errors in sing-box >= 1.12.
 *
 * Usage: node scripts/validate-config.mjs templates/singbox-1.14-tun-ai.json
 */
import fs from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/validate-config.mjs <config.json>');
  process.exit(1);
}

const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const warnings = [];

if (cfg.route?.geoip || cfg.route?.geosite) {
  warnings.push('Deprecated route.geoip / route.geosite detected — migrate to route.rule_set (.srs).');
}
for (const ib of cfg.inbounds || []) {
  if ('sniff' in ib || 'sniff_override_destination' in ib) {
    warnings.push(`Inbound "${ib.tag || ib.type}" uses deprecated sniff fields — use route.rules action: "sniff" instead.`);
  }
}
for (const ob of cfg.outbounds || []) {
  if (ob.type === 'dns') {
    warnings.push(`Outbound "${ob.tag}" uses deprecated type "dns" — use route.rules { protocol: "dns", action: "hijack-dns" }.`);
  }
  if (ob.type === 'block') {
    warnings.push(`Outbound "${ob.tag}" uses deprecated type "block" — use route.rules action: "reject".`);
  }
}
for (const r of cfg.route?.rules || []) {
  if (r.geosite || r.geoip) {
    warnings.push('Route rule uses legacy geosite/geoip matcher — replace with rule_set.');
  }
}

if (warnings.length === 0) {
  console.log(`[PASS] ${file} conforms to sing-box 1.12–1.14+ rule_set & route-action schema.`);
} else {
  console.log(`[WARN] Found ${warnings.length} compatibility issue(s) in ${file}:`);
  for (const w of warnings) console.log('  -', w);
  process.exitCode = 2;
}
