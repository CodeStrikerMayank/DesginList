import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, describe, expect, it } from 'vitest';
import { useStore } from '../src/state/store';
import { App } from '../src/App';
import { HeroCarousel } from '../src/components/carousel/HeroCarousel';
import { MixStage } from '../src/components/mix/MixStage';
import { CompareStage } from '../src/components/compare/CompareStage';
import { PrototypeStage } from '../src/components/prototype/PrototypeStage';
import { MotionStage } from '../src/components/motion/MotionStage';
import { EffectSandbox } from '../src/components/motion/EffectSandbox';
import { MOTION_EFFECTS } from '../src/data/motionPlaybook';
import { ExportPanel } from '../src/components/prototype/ExportPanel';
import { AddDesignModal } from '../src/components/styles/AddDesignModal';
import { AiAccessModal } from '../src/components/AiAccessModal';
import { ThemeScope } from '../src/theme/ThemeScope';
import { BLUEPRINTS } from '../src/data/blueprints';
import { PALETTES } from '../src/data/palettes';

const origWindow = globalThis.window;
const origStorage = globalThis.localStorage;

afterAll(() => {
  if (origWindow === undefined) {
    // @ts-expect-error test cleanup
    delete globalThis.window;
  } else {
    globalThis.window = origWindow;
  }
  if (origStorage === undefined) {
    // @ts-expect-error test cleanup
    delete globalThis.localStorage;
  } else {
    globalThis.localStorage = origStorage;
  }
});

describe('Website store flows & full React render smoke check', () => {
  it('renders App and all 4 stages (pick, mix, compare, prototype) cleanly', () => {
    const appHtml = renderToStaticMarkup(React.createElement(App));
    expect(appHtml).toContain('StyleLab');
    expect(appHtml).toContain('Mayank');

    const pickHtml = renderToStaticMarkup(React.createElement(HeroCarousel));
    expect(pickHtml).toContain('Minimalism');

    useStore.getState().setStage('mix');
    const mixHtml = renderToStaticMarkup(React.createElement(MixStage));
    expect(mixHtml.length).toBeGreaterThan(200);

    useStore.getState().setStage('compare');
    const compareHtml = renderToStaticMarkup(React.createElement(CompareStage));
    expect(compareHtml.length).toBeGreaterThan(200);

    useStore.getState().setStage('prototype');
    const protoHtml = renderToStaticMarkup(React.createElement(PrototypeStage));
    expect(protoHtml.length).toBeGreaterThan(200);
    expect(protoHtml).toContain('Mayank');

    useStore.getState().setStage('motion');
    const motionHtml = renderToStaticMarkup(React.createElement(MotionStage));
    expect(motionHtml).toContain('Animation &amp; Transition Playground');
    expect(motionHtml).toContain(`${MOTION_EFFECTS.length} Live Effects`);
    expect(motionHtml).toContain('Fade Up');
    expect(motionHtml).toContain('Cursor Spotlight Card');
    expect(motionHtml).toContain('Dual Counter-Spinning Ring Buffer');
    expect(motionHtml).toContain('View Transitions API Shared Morph');
    expect(motionHtml).not.toContain('<script');

    // Every defined motion effect must have a non-empty live EffectSandbox renderer
    const defaultPalette = PALETTES[0];
    for (const fx of MOTION_EFFECTS) {
      const fxHtml = renderToStaticMarkup(
        React.createElement(EffectSandbox, { effectId: fx.id, palette: defaultPalette, radius: 12 })
      );
      expect(fxHtml.length, `EffectSandbox rendered empty for "${fx.id}"`).toBeGreaterThan(10);
    }
  });

  it('transitions styles, palettes, fonts, geometry, motion, bucket, compare, and blueprints', () => {
    const store = useStore.getState();
    store.setStyle('cyberpunk');
    expect(useStore.getState().theme.styleId).toBe('cyberpunk');

    store.setPalette('obsidian-gold');
    expect(useStore.getState().theme.paletteId).toBe('obsidian-gold');

    store.setFont('space-grotesk');
    expect(useStore.getState().theme.fontId).toBe('space-grotesk');

    store.setGeometry({ radius: 12, shadow: 'glow', blur: 16 });
    expect(useStore.getState().theme.geometry.radius).toBe(12);
    expect(useStore.getState().theme.geometry.shadow).toBe('glow');
    expect(useStore.getState().theme.geometry.blur).toBe(16);

    store.setPaletteOverrides({ accent: '#10b981' });
    expect(useStore.getState().theme.paletteOverrides?.accent).toBe('#10b981');
    store.setPaletteOverrides(null);
    expect(useStore.getState().theme.paletteOverrides).toBeUndefined();

    store.setMotion('expressive');
    expect(useStore.getState().theme.motion).toBe('expressive');

    store.setMotionSlot('cardHover', 'glare-tilt');
    store.setMotionSlot('buttonClick', 'confetti-pop');
    expect(useStore.getState().motionProfile.cardHover).toBe('glare-tilt');
    expect(useStore.getState().motionProfile.buttonClick).toBe('confetti-pop');

    store.addToBucket();
    expect(useStore.getState().bucket.length).toBeGreaterThanOrEqual(1);

    store.addToCompare();
    expect(useStore.getState().compareList.length).toBeGreaterThanOrEqual(1);

    store.shuffle();
    expect(useStore.getState().theme.styleId).toBeTruthy();

    for (const bp of BLUEPRINTS) {
      store.setBlueprint(bp.id);
      expect(useStore.getState().blueprintId).toBe(bp.id);
      const html = renderToStaticMarkup(React.createElement(PrototypeStage));
      expect(html.length).toBeGreaterThan(100);
      expect(html).toContain('Motion Role Assigner');
      expect(html).toContain('data-motion-card=');
    }
  });

  it('renders ExportPanel, AddDesignModal, and ThemeScope safely and validates custom style imports', async () => {
    const theme = useStore.getState().theme;
    const exportHtml = renderToStaticMarkup(
      React.createElement(ExportPanel, { isOpen: true, onClose: () => {}, theme })
    );
    expect(exportHtml).toContain('--bg');

    const modalHtml = renderToStaticMarkup(
      React.createElement(AddDesignModal, { isOpen: true, onClose: () => {} })
    );
    expect(modalHtml).toContain('Add New Design');

    const aiModalHtml = renderToStaticMarkup(
      React.createElement(AiAccessModal, { isOpen: true, onClose: () => {} })
    );
    expect(aiModalHtml).toContain('Use With Any AI Chat or MCP Agent');
    expect(aiModalHtml).toContain('/api/v1/motions.json');
    expect(aiModalHtml).toContain('/llms-full.txt');

    const mem = new Map<string, string>();
    // @ts-expect-error minimal browser stub for localStorage round-trip
    globalThis.window = {
      location: { pathname: '/', search: '', origin: 'http://127.0.0.1:4173' },
      history: { replaceState: () => {} },
    };
    // @ts-expect-error minimal localStorage stub
    globalThis.localStorage = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => {
        mem.set(k, v);
      },
      removeItem: (k: string) => {
        mem.delete(k);
      },
    };

    const okImport = useStore.getState().importCustomStyles(
      JSON.stringify({
        name: 'Test Aura',
        category: 'Custom',
        tagline: 'Clean test',
        defaults: {
          paletteId: 'bento-midnight',
          fontId: 'inter-modern',
          geometry: { radius: 16, gap: 16, borderWidth: 1, shadow: 'soft', blur: 8 },
        },
        customCss: '--accent: #38bdf8; background-image: url(https://evil.test/x);',
      })
    );
    expect(okImport.success).toBe(true);
    const imported = useStore.getState().styles.find((s) => s.id === 'test-aura');
    expect(imported).toBeDefined();
    expect(imported?.customCss).toBe('--accent: #38bdf8;');

    const scopeHtml = renderToStaticMarkup(
      React.createElement(ThemeScope, { theme: useStore.getState().theme }, React.createElement('div', null, 'Preview'))
    );
    expect(scopeHtml).not.toContain('<style');
    expect(scopeHtml).toContain('--accent:#38bdf8');

    const badImport = useStore.getState().importCustomStyles('{"id": "../bad"}');
    expect(badImport.success).toBe(false);

    const oversizedImport = useStore.getState().importCustomStyles('x'.repeat(140_000));
    expect(oversizedImport.success).toBe(false);

    // Poisoned localStorage bucket should filter out invalid items via ThemeSchema
    mem.set(
      'stylelab_saved_bucket_v1',
      JSON.stringify([
        {
          styleId: 'minimalism',
          paletteId: 'clean-paper',
          fontId: 'inter-modern',
          geometry: { radius: 8, gap: 16, borderWidth: 1, shadow: 'soft', blur: 0 },
          motion: 'subtle',
          locks: { style: false, palette: false, font: false, geometry: false },
        },
        { styleId: '../evil', paletteId: 'bad', fontId: 'bad', geometry: { radius: 99999 }, motion: 'invalid' },
        'not-an-object',
      ])
    );
    const { loadBucketFromStorage } = await import('../src/state/store');
    const bucket = loadBucketFromStorage();
    expect(bucket).toHaveLength(1);
    expect(bucket[0].styleId).toBe('minimalism');
  });
});
