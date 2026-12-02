import { spawn } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { getDefaultIndex } from '../core/data.js';
import { composeBentoBoard, composeDesignSystem, exploreCombinations, resolveStyleEntry, validateSafeBaseUrl } from '../core/compose.js';
import { searchStyles } from '../core/search.js';
import {
  exportCssVariables,
  exportJsonTheme,
  exportShareUrl,
  exportTailwindConfig,
} from '../src/theme/exporters';
import { assemblePrompt } from '../src/theme/assemblePrompt';
import { generateAiPrompt } from '../src/theme/promptGen';
import { BLUEPRINTS } from '../src/data/blueprints';
import type { Theme } from '../core/types.js';

const index = getDefaultIndex();

async function runStdioRpc(requests: Array<Record<string, unknown>>) {
  return await new Promise<{ responses: Array<Record<string, any>>; stderr: string }>((resolve, reject) => {
    const child = spawn('node', ['server/index.mjs'], { stdio: ['pipe', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    const responses: Array<Record<string, any>> = [];
    const expectedIds = new Set(requests.filter((r) => 'id' in r).map((r) => r.id));

    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
      const lines = stdout.split('\n');
      stdout = lines.pop() ?? '';
      for (const line of lines) {
        if (!line.trim()) continue;
        const msg = JSON.parse(line);
        responses.push(msg);
        if (msg.id !== undefined) expectedIds.delete(msg.id);
        if (expectedIds.size === 0) {
          child.stdin.end();
        }
      }
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });
    child.on('error', reject);
    child.on('close', () => resolve({ responses, stderr }));

    const init = {
      jsonrpc: '2.0',
      id: '__init__',
      method: 'initialize',
      params: {
        protocolVersion: '2025-11-25',
        capabilities: {},
        clientInfo: { name: 'vitest', version: '1.0.0' },
      },
    };
    const initialized = { jsonrpc: '2.0', method: 'notifications/initialized' };
    expectedIds.add('__init__');

    child.stdin.write(JSON.stringify(init) + '\n');
    child.stdin.write(JSON.stringify(initialized) + '\n');
    for (const req of requests) {
      child.stdin.write(JSON.stringify(req) + '\n');
    }
  });
}

describe('core search', () => {
  it('ranks exact slug/name matches above secondary hits', () => {
    const res = searchStyles(index, 'cyberpunk', { limit: 5 });
    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results[0].id).toBe('cyberpunk');
  });

  it('supports tokenized multi-word queries', () => {
    const res = searchStyles(index, 'dark dashboard bento', { limit: 5 });
    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results[0].id).toBe('bento-grid');
  });

  it('returns empty results and hint for non-matching or blank queries', () => {
    const miss = searchStyles(index, 'xylophone-quantum-unicorn', { limit: 5 });
    expect(miss.results).toEqual([]);
    expect(miss.hint).toBeTruthy();

    const blank = searchStyles(index, '   ', { limit: 5 });
    expect(blank.results).toEqual([]);
    expect(blank.hint).toBeTruthy();
  });

  it('clamps limit to 10', () => {
    const res = searchStyles(index, 'design', { limit: 99 });
    expect(res.results.length).toBeLessThanOrEqual(10);
  });
});

describe('website <-> MCP output parity', () => {
  it('produces identical CSS variables, Tailwind config, JSON tokens, prompts, and share URLs', () => {
    const style = resolveStyleEntry(index, 'bento-grid')!;
    const theme: Theme = {
      styleId: style.id,
      paletteId: 'obsidian-gold',
      fontId: 'space-grotesk',
      geometry: { ...style.defaults.geometry, radius: 16 },
      motion: 'expressive',
      locks: { style: false, palette: false, font: false, geometry: false },
    };

    const mcp = composeDesignSystem(index, {
      styleId: theme.styleId,
      paletteId: theme.paletteId,
      fontPairId: theme.fontId,
      radius: theme.geometry.radius,
      motion: theme.motion,
    });

    expect(exportCssVariables(theme)).toBe(mcp.cssVariables);
    expect(exportTailwindConfig(theme)).toBe(mcp.tailwindConfig);
    expect(JSON.parse(exportJsonTheme(theme))).toEqual(mcp.tokens);
    expect(generateAiPrompt(theme)).toBe(mcp.prompt);
    expect(exportShareUrl(theme)).toBe(mcp.studioUrl);

    const bp = BLUEPRINTS.find((b) => b.id === 'workspace-dashboard')!;
    const mcpBp = composeDesignSystem(index, {
      styleId: theme.styleId,
      paletteId: theme.paletteId,
      fontPairId: theme.fontId,
      blueprintId: bp.id,
      radius: theme.geometry.radius,
      motion: theme.motion,
    });
    expect(assemblePrompt(bp, theme)).toBe(mcpBp.prompt);
  });
});

describe('stdio MCP server tools, resources, prompts, and security guards', () => {
  it('executes every tool happy path and resource/prompt lookup', async () => {
    const calls = [
      { id: 1, method: 'tools/list' },
      { id: 2, method: 'tools/call', params: { name: 'open_in_studio', arguments: { s: 'minimalism', p: 'clean-paper', f: 'inter-modern', r: 8, m: 'subtle', b: 'launch-page' } } },
      { id: 3, method: 'tools/call', params: { name: 'list_styles', arguments: { family: 'Retro' } } },
      { id: 4, method: 'tools/call', params: { name: 'get_style', arguments: { id: '03' } } },
      { id: 5, method: 'tools/call', params: { name: 'search_styles', arguments: { query: 'terminal hacker', limit: 3 } } },
      { id: 6, method: 'tools/call', params: { name: 'list_palettes', arguments: {} } },
      { id: 7, method: 'tools/call', params: { name: 'list_font_pairs', arguments: {} } },
      { id: 8, method: 'tools/call', params: { name: 'suggest_font_pairings', arguments: { styleIdOrMood: 'editorial-design' } } },
      { id: 9, method: 'tools/call', params: { name: 'list_blueprints', arguments: {} } },
      { id: 10, method: 'tools/call', params: { name: 'compose_design_system', arguments: { styleId: 'cyberpunk', paletteId: 'cyberpunk-neon', fontPairId: 'jetbrains-terminal', radius: 4, motion: 'expressive', paletteOverrides: { accent: '#00ffaa' }, upgrades: ['Add ⌘K search bar'] } } },
      { id: 11, method: 'tools/call', params: { name: 'compose_bento', arguments: { title: 'Metrics', styleId: 'neo-brutalism', columns: 5, rowHeight: 180, upgrades: ['Add telemetry sparkline'], cards: [{ title: 'Hero', type: 'hero', colSpan: 3, interactive: true }, { title: 'KPI', type: 'compact_badge' }] } } },
      { id: 12, method: 'tools/call', params: { name: 'get_audit_rubric', arguments: { rubric_id: 'accessibility-review' } } },
      { id: 13, method: 'tools/call', params: { name: 'list_motion_effects', arguments: { category: 'Hover' } } },
      { id: 14, method: 'tools/call', params: { name: 'get_motion_effect', arguments: { id: 'spotlight-card' } } },
      { id: 19, method: 'tools/call', params: { name: 'explore_combinations', arguments: { goal: 'SaaS analytics bento dashboard', motionMood: 'buffering', limit: 3 } } },
      { id: 15, method: 'resources/read', params: { uri: 'designlist://catalog' } },
      { id: 16, method: 'resources/read', params: { uri: 'designlist://styles/minimalism' } },
      { id: 17, method: 'resources/read', params: { uri: 'designlist://motions' } },
      { id: 18, method: 'prompts/get', params: { name: 'build-dashboard-in-style', arguments: { styleId: 'bento-grid', projectName: 'AcmeOps' } } },
    ].map((c) => ({ jsonrpc: '2.0', ...c }));

    const { responses, stderr } = await runStdioRpc(calls);
    expect(stderr).toContain('stdio MCP server ready');

    const byId = new Map(responses.map((r) => [r.id, r]));

    // All 14 tools annotated readOnlyHint: true
    const toolList = byId.get(1)!.result.tools;
    expect(toolList).toHaveLength(14);
    for (const t of toolList) {
      expect(t.annotations?.readOnlyHint).toBe(true);
    }

    // open_in_studio deep link
    const studio = JSON.parse(byId.get(2)!.result.content[0].text);
    expect(studio.url).toContain('s=minimalism');
    expect(studio.url).toContain('b=launch-page');

    // list_styles family filter
    const retro = JSON.parse(byId.get(3)!.result.content[0].text);
    expect(retro.count).toBe(6);

    // get_style
    const bento = JSON.parse(byId.get(4)!.result.content[0].text);
    expect(bento.id).toBe('bento-grid');
    expect(bento.prompt_template.startsWith('B U I L D')).toBe(false);

    // search_styles
    const searched = JSON.parse(byId.get(5)!.result.content[0].text);
    expect(searched.results[0].id).toBe('cybercore');

    // palettes, fonts (no loader), font pairings, blueprints
    expect(JSON.parse(byId.get(6)!.result.content[0].text).count).toBe(32);
    const fonts = JSON.parse(byId.get(7)!.result.content[0].text);
    expect(fonts.count).toBe(14);
    expect(fonts.fontPairs[0].loader).toBeUndefined();
    expect(JSON.parse(byId.get(8)!.result.content[0].text).primary[0].id).toBe('playfair-editorial');
    expect(JSON.parse(byId.get(9)!.result.content[0].text).count).toBe(14);

    // compose_design_system
    const composed = JSON.parse(byId.get(10)!.result.content[0].text);
    expect(composed.cssVariables).toContain('--bg: #07070b;');
    expect(composed.cssVariables).toContain('--accent: #00ffaa;');
    expect(composed.tailwindConfig).toContain('module.exports');
    expect(composed.prompt).toContain('Add ⌘K search bar');
    expect(composed.modularFreedom.nonCompulsory).toBe(true);
    expect(composed.studioUrl).toContain('s=cyberpunk');

    // compose_bento uses style tokens and supports modular columns, spans, and upgrades
    const bentoBoard = JSON.parse(byId.get(11)!.result.content[0].text);
    expect(bentoBoard.palette.id).toBe('neo-brutalist');
    expect(bentoBoard.columns).toBe(5);
    expect(bentoBoard.grid_container_class).toContain('md:grid-cols-5');
    expect(bentoBoard.layout_blueprint[0].tailwind_classes).toContain('md:col-span-3');
    expect(bentoBoard.layout_blueprint[0].tailwind_classes).not.toContain('#141418');
    expect(bentoBoard.layout_blueprint[0].inline_tokens.backgroundColor).toBe('#ffffff');
    expect(bentoBoard.upgrades).toContain('Add telemetry sparkline');

    // explore_combinations
    const combos = JSON.parse(byId.get(19)!.result.content[0].text);
    expect(combos.nonCompulsoryPolicy).toContain('modular starting recipe');
    expect(combos.combinations).toHaveLength(3);
    expect(combos.combinations[0].recommendedMotions.length).toBeGreaterThanOrEqual(1);
    expect(combos.combinations[0].modularUpgradeIdeas.length).toBeGreaterThanOrEqual(2);

    // rubric & motion playbook
    const rubric = JSON.parse(byId.get(12)!.result.content[0].text);
    expect(rubric.id).toBe('accessibility-review');
    const motionsList = JSON.parse(byId.get(13)!.result.content[0].text);
    expect(motionsList.matched).toBeGreaterThanOrEqual(8);
    const spotMotion = JSON.parse(byId.get(14)!.result.content[0].text);
    expect(spotMotion.id).toBe('spotlight-card');

    // resources & prompts
    expect(JSON.parse(byId.get(15)!.result.contents[0].text)).toHaveLength(28);
    expect(JSON.parse(byId.get(16)!.result.contents[0].text).id).toBe('minimalism');
    expect(JSON.parse(byId.get(17)!.result.contents[0].text).effects).toHaveLength(96);
    expect(byId.get(18)!.result.messages[0].content.text).toContain('AcmeOps');

    // hero card partial colSpan override must preserve row-span-2
    expect(bentoBoard.layout_blueprint[0].tailwind_classes).toContain('row-span-2');
    // validateSafeBaseUrl supports IPv6 loopback [::1] and rejects credentials
    expect(validateSafeBaseUrl('http://[::1]:5173/app')).toBe('http://[::1]:5173/app/');
    expect(validateSafeBaseUrl('https://user:pass@evil.test/')).toBe('https://desginlist.rexclave66.workers.dev/');
    // exploreCombinations fallback & moods
    const fallbackCombos = exploreCombinations(index, { goal: 'zzzxq-unmatched', motionMood: '3d', limit: 2 });
    expect(fallbackCombos.combinations).toHaveLength(2);
    expect(fallbackCombos.combinations[0].recommendedMotions.length).toBeGreaterThanOrEqual(1);
    const pillBento = composeBentoBoard(index, {
      styleId: 'memphis',
      cards: [{ title: 'Hero', type: 'hero', colSpan: 3 }],
    });
    expect(pillBento.css_variables['--radius']).toBe('999px');
    expect(pillBento.layout_blueprint[0].tailwind_classes).toContain('md:col-span-3 row-span-2');
  });

  it('rejects invalid IDs, path traversal, null bytes, and oversized inputs cleanly', async () => {
    const attacks = [
      { id: 1, method: 'tools/call', params: { name: 'get_style', arguments: { id: '../etc/passwd' } } },
      { id: 2, method: 'tools/call', params: { name: 'get_style', arguments: { id: '%2e%2e%2fsecret' } } },
      { id: 3, method: 'tools/call', params: { name: 'get_style', arguments: { id: '/etc/passwd' } } },
      { id: 4, method: 'tools/call', params: { name: 'get_style', arguments: { id: 'minimalism\0.json' } } },
      { id: 5, method: 'tools/call', params: { name: 'get_style', arguments: { id: 'nonexistent-style-xyz' } } },
      { id: 6, method: 'tools/call', params: { name: 'search_styles', arguments: { query: 'a'.repeat(300) } } },
      { id: 7, method: 'tools/call', params: { name: 'compose_bento', arguments: { cards: Array.from({ length: 30 }, (_, i) => ({ title: `Card ${i}`, type: 'compact_badge' })) } } },
      { id: 8, method: 'resources/read', params: { uri: 'designlist://styles/..%2F..%2Fpackage.json' } },
    ].map((c) => ({ jsonrpc: '2.0', ...c }));

    const { responses } = await runStdioRpc(attacks);
    const byId = new Map(responses.map((r) => [r.id, r]));

    for (const id of [1, 2, 3, 4, 5, 6, 7]) {
      const resp = byId.get(id)!;
      const isRejected = Boolean(resp.error) || Boolean(resp.result?.isError);
      expect(isRejected).toBe(true);
      const serialized = JSON.stringify(resp);
      expect(serialized).not.toContain('D:\\');
      expect(serialized).not.toContain('at Object.');
    }
    expect(byId.get(8)!.error).toBeDefined();
  });

  it('rejects strict-schema extra fields, prototype keys, unknown prompt styleId, and formats Tailwind font tokens safely', async () => {
    // 1. Tailwind config properly quotes multi-word / hyphenated font tokens and neutralizes injection
    const composed = composeDesignSystem(index, { styleId: 'minimalism' });
    expect(composed.tailwindConfig).toContain('"-apple-system"');
    expect(composed.tailwindConfig).not.toContain('[-apple-system');

    // 2. Rejects strict Zod extra keys on tools and unknown styleId on prompts via stdio MCP
    const { responses } = await runStdioRpc([
      {
        jsonrpc: '2.0',
        id: 101,
        method: 'tools/call',
        params: { name: 'get_style', arguments: { id: 'minimalism', unexpectedFlag: true } },
      },
      {
        jsonrpc: '2.0',
        id: 102,
        method: 'prompts/get',
        params: { name: 'build-dashboard-in-style', arguments: { styleId: 'missing-style-999' } },
      },
      {
        jsonrpc: '2.0',
        id: 103,
        method: 'tools/call',
        params: {
          name: 'compose_design_system',
          arguments: {
            styleId: 'minimalism',
            paletteId: 'obsidian-gold',
            radius: 999,
          },
        },
      },
      {
        jsonrpc: '2.0',
        id: 104,
        method: 'tools/call',
        params: {
          name: 'compose_design_system',
          arguments: {
            styleId: 'minimalism',
            radius: 12.5,
          },
        },
      },
      JSON.parse('{"jsonrpc":"2.0","id":105,"method":"tools/call","params":{"name":"compose_design_system","arguments":{"styleId":"minimalism","paletteOverrides":{"__proto__":"#000000"}}}}'),
    ]);

    const byId = new Map(responses.map((r) => [r.id, r]));
    const extraKeyResp = byId.get(101)!;
    expect(Boolean(extraKeyResp.error) || Boolean(extraKeyResp.result?.isError)).toBe(true);
    expect(byId.get(102)!.error).toBeDefined();
    const composedResp = JSON.parse(byId.get(103)!.result.content[0].text);
    expect(composedResp.studioUrl).toContain('p=obsidian-gold');
    expect(composedResp.studioUrl).toContain('r=999');
    expect(composedResp.tokens.geometry.radius).toBe(999);
    const floatRadiusResp = byId.get(104)!;
    expect(Boolean(floatRadiusResp.error) || Boolean(floatRadiusResp.result?.isError)).toBe(true);
    const protoResp = byId.get(105)!;
    expect(Boolean(protoResp.error) || Boolean(protoResp.result?.isError)).toBe(true);
  });
});
