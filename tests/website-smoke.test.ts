import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, describe, expect, it } from 'vitest';
import { useStore } from '@/state/store';
import { App } from '@/App';
import { HeroCarousel } from '@/components/carousel/HeroCarousel';
import { MixStage } from '@/components/mix/MixStage';
import { CompareStage } from '@/components/compare/CompareStage';
import { PrototypeStage } from '@/components/prototype/PrototypeStage';
import { MotionStage } from '@/components/motion/MotionStage';
import { EffectSandbox } from '@/components/motion/EffectSandbox';
import { MOTION_EFFECTS } from '@/data/motionPlaybook';
import { ExportPanel } from '@/components/prototype/ExportPanel';
import { AddDesignModal } from '@/components/styles/AddDesignModal';
import { AiAccessModal } from '@/components/AiAccessModal';
import { AdvancedDrawer } from '@/components/mix/AdvancedDrawer';
import { BentoFeatures } from '@/components/blueprints/BentoFeatures';
import { SpatialLedShowcase } from '@/components/blueprints/SpatialLedShowcase';
import { SublevelStudioShowcase } from '@/components/blueprints/SublevelStudioShowcase';
import { AirformOneShowcase } from '@/components/blueprints/AirformOneShowcase';
import { RuthHeasmanShowcase } from '@/components/blueprints/RuthHeasmanShowcase';
import { ShaderFoundryShowcase } from '@/components/blueprints/ShaderFoundryShowcase';
import { CinematicScrollFilmShowcase } from '@/components/blueprints/CinematicScrollFilmShowcase';
import { getAllRegisteredStyles } from '@/data/styleRegistry';
import { ThemeScope } from '@/theme/ThemeScope';
import { exportCssVariables, exportTailwindConfig, exportShareUrl } from '@/theme/exporters';
import { parseThemeFromUrl, parseBlueprintFromUrl, parseModularBentoFromUrl } from '@/state/urlSync';
import { SliderCompare } from '@/components/compare/SliderCompare';
import { generateAiPrompt } from '@/theme/promptGen';
import { BLUEPRINTS } from '@/data/blueprints';
import { PALETTES } from '@/data/palettes';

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

    store.setGeometry({ radius: 12 });
    expect(useStore.getState().theme.geometry.radius).toBe(12);

    store.setMotion('expressive');
    expect(useStore.getState().theme.motion).toBe('expressive');

    store.setMotionSlot('cardHover', 'glare-tilt');
    store.setMotionSlot('buttonClick', 'confetti-pop');
    expect(useStore.getState().motionProfile.cardHover).toBe('glare-tilt');
    expect(useStore.getState().motionProfile.buttonClick).toBe('confetti-pop');

    // Modular overrides & Bento upgrades propagate across store, CSS/Tailwind/Prompt exporters, and UI
    store.setPaletteOverride('accent', '#10b981');
    store.setFontOverride({ headingWeight: 900, tracking: '0.04em' });
    const overriddenTheme = useStore.getState().theme;
    expect(overriddenTheme.paletteOverrides?.accent).toBe('#10b981');
    expect(overriddenTheme.fontOverrides?.headingWeight).toBe(900);
    expect(exportCssVariables(overriddenTheme)).toContain('--accent: #10b981;');
    expect(exportTailwindConfig(overriddenTheme)).toContain('#10b981');
    expect(generateAiPrompt(overriddenTheme, 'SaaS dashboard', { upgrades: ['Add ⌘K bar'] })).toContain('non-compulsory');

    store.setModularBento({ columns: 3 });
    store.toggleBentoUpgrade('cmd-k');
    expect(useStore.getState().modularBento.columns).toBe(3);
    expect(useStore.getState().modularBento.upgrades).toContain('cmd-k');

    const bentoHtml = renderToStaticMarkup(React.createElement(BentoFeatures));
    expect(bentoHtml).toContain('Modular Bento Architecture');
    expect(bentoHtml).toContain('Upgrade Modules:');

    const drawerHtml = renderToStaticMarkup(React.createElement(AdvancedDrawer, { isOpen: true, onClose: () => {} }));
    expect(drawerHtml).toContain('Modular Token Mixer');
    expect(drawerHtml).toContain('Custom Color Tokens');

    // 38th–43rd flagship art-directed & research-extracted templates
    expect(getAllRegisteredStyles()).toHaveLength(43);
    const ledFullHtml = renderToStaticMarkup(React.createElement(SpatialLedShowcase));
    expect(ledFullHtml).toContain('5 TEN');
    expect(ledFullHtml).toContain('Open Installation Dossier');
    expect(ledFullHtml).toContain('Virginia Capitol (Interactive LED Table)');
    expect(ledFullHtml).toContain('The Strauch Hypercube');
    expect(ledFullHtml).toContain('AMANT (Brooklyn, NY)');
    expect(ledFullHtml).toContain('Building 77 — Brooklyn Navy Yard');
    const ledCompactHtml = renderToStaticMarkup(React.createElement(SpatialLedShowcase, { compact: true }));
    expect(ledCompactHtml).toContain('POINT-CLOUD TUNNEL');

    const sublevelHtml = renderToStaticMarkup(React.createElement(SublevelStudioShowcase));
    expect(sublevelHtml).toContain('SUBLEVEL');
    expect(sublevelHtml).toContain('KRONO SOUND ARCHIVE');

    const airformHtml = renderToStaticMarkup(React.createElement(AirformOneShowcase));
    expect(airformHtml).toContain('AIRFORM ONE');
    expect(airformHtml).toContain('21.5°C');

    const ruthHtml = renderToStaticMarkup(React.createElement(RuthHeasmanShowcase));
    expect(ruthHtml).toContain('Ruth Heasman');
    expect(ruthHtml).toContain('PAPER MERIDIAN');
    expect(ruthHtml).toContain('Turntable &amp; Configurable Tracks');

    const foundryHtml = renderToStaticMarkup(React.createElement(ShaderFoundryShowcase));
    expect(foundryHtml).toContain('VIVID SHADER FOUNDRY');
    expect(foundryHtml).toContain('Silent Failure Guards');

    const filmHtml = renderToStaticMarkup(React.createElement(CinematicScrollFilmShowcase));
    expect(filmHtml).toContain('Signal Zero');
    expect(filmHtml).toContain('ACT I');

    store.resetThemeOverrides();
    expect(useStore.getState().theme.paletteOverrides).toBeUndefined();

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

    // Poisoned localStorage bucket should filter out invalid items while keeping 999px pill radii
    mem.set(
      'stylelab_saved_bucket_v1',
      JSON.stringify([
        {
          styleId: 'memphis',
          paletteId: 'clean-paper',
          fontId: 'inter-modern',
          geometry: { radius: 999, gap: 16, borderWidth: 1, shadow: 'soft', blur: 0 },
          motion: 'subtle',
          locks: { style: false, palette: false, font: false, geometry: false },
        },
        { styleId: '../evil', paletteId: 'bad', fontId: 'bad', geometry: { radius: 99999 }, motion: 'invalid' },
        'not-an-object',
      ])
    );
    const { loadBucketFromStorage } = await import('@/state/store');
    const bucket = loadBucketFromStorage();
    expect(bucket).toHaveLength(1);
    expect(bucket[0].styleId).toBe('memphis');
    expect(bucket[0].geometry.radius).toBe(999);

    // Reserved bp-* and solarpunk-utopia IDs must be rejected by addCustomStyle
    expect(
      useStore.getState().addCustomStyle({
        id: 'bp-spatial-led-systems',
        name: 'Hijack Blueprint',
        category: 'Custom',
        tagline: 'Reserved check',
        defaults: { paletteId: 'bento-midnight', fontId: 'inter-modern', geometry: { radius: 12, gap: 16, borderWidth: 1, shadow: 'soft', blur: 0 } },
        rules: [],
        bestFor: [],
        variant: 'standard',
      })
    ).toBe(false);

    // resetCustomStyles preserves all 43 registered styles (28 built-in + 1 custom + 14 blueprints)
    useStore.getState().resetCustomStyles();
    expect(useStore.getState().styles).toHaveLength(43);
    expect(MOTION_EFFECTS).toHaveLength(96);

    // Share URL without ?b= preserves null blueprint when ?s= is provided; r=999 survives round-trip
    globalThis.window.location.search = '?s=memphis&p=clean-paper&f=inter-modern&r=999&m=subtle';
    expect(parseBlueprintFromUrl()).toBeNull();
    expect(parseThemeFromUrl(useStore.getState().theme).geometry.radius).toBe(999);
    globalThis.window.location.search = '';
    expect(parseBlueprintFromUrl()).toBe('workspace-dashboard');

    const sliderHtml = renderToStaticMarkup(
      React.createElement(SliderCompare, { themeA: useStore.getState().theme, themeB: useStore.getState().theme })
    );
    expect(sliderHtml).toContain('role="slider"');

    // Share URL modular override round-trip & input validation
    const modularUrl = exportShareUrl(
      {
        styleId: 'bento-grid',
        paletteId: 'bento-midnight',
        fontId: 'plus-jakarta',
        geometry: { radius: 20, gap: 24, borderWidth: 2, shadow: 'glow', blur: 16 },
        motion: 'expressive',
        locks: { style: false, palette: false, font: false, geometry: false },
        paletteOverrides: { accent: '#10b981', bg: '#050608' },
        fontOverrides: { headingWeight: 800, tracking: '-0.04em' },
      },
      'bento-features',
      { columns: 3, density: 'balanced', upgrades: ['cmd-k', 'live-stream'] }
    );
    expect(modularUrl).toContain('po=bg%3A050608%2Caccent%3A10b981');
    expect(modularUrl).toContain('bc=3');
    expect(modularUrl).toContain('bu=cmd-k%2Clive-stream');

    globalThis.window.location.search = new URL(modularUrl).search;
    const restoredTheme = parseThemeFromUrl(useStore.getState().theme);
    const restoredBento = parseModularBentoFromUrl();
    expect(restoredTheme.paletteOverrides?.accent).toBe('#10b981');
    expect(restoredTheme.paletteOverrides?.bg).toBe('#050608');
    expect(restoredTheme.fontOverrides?.headingWeight).toBe(800);
    expect(restoredTheme.fontOverrides?.tracking).toBe('-0.04em');
    expect(restoredTheme.geometry.shadow).toBe('glow');
    expect(restoredTheme.geometry.blur).toBe(16);
    expect(restoredBento.columns).toBe(3);
    expect(restoredBento.upgrades).toEqual(['cmd-k', 'live-stream']);

    // Malicious/invalid URL overrides should be ignored safely
    globalThis.window.location.search = '?po=accent:nothex,__proto__:ff0000&tr=10px;alert(1)&bc=99&bu=../bad';
    const safeTheme = parseThemeFromUrl(useStore.getState().theme);
    const safeBento = parseModularBentoFromUrl();
    expect(safeTheme.paletteOverrides).toBeUndefined();
    expect(safeTheme.fontOverrides).toBeUndefined();
    expect(safeBento.columns).toBe(4);
    expect(safeBento.upgrades).toEqual([]);
  });
});
