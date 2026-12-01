export interface AirformCutawayLayer {
  id: string;
  step: string;
  name: string;
  material: string;
  summary: string;
  offsetPx: number;
  illustrativeNote: string;
}

export interface AirformMaterialSwatch {
  id: string;
  name: string;
  finish: string;
  hexPreview: string;
  detail: string;
}

export interface AirformSpecRow {
  category: string;
  parameter: string;
  placeholderValue: string;
}

export const AIRFORM_SITE_CONFIG = {
  brand: {
    name: 'AIRFORM ONE',
    subtitle: 'Architectural Monobloc Hydronic System',
    note: 'Illustrative architectural prototype. Replace editable bracketed engineering values with certified regional datasheets before publishing.',
  },
  modes: {
    residential: {
      label: 'Residential',
      tagline: 'Quiet architectural climate envelope for private residences and renovations.',
      moduleCount: '1x Outdoor Monobloc · 1x Slimline Hydro Tower',
      footNote: 'Nominal output placeholder: [6 kW – 10 kW class, confirm per site load]',
    },
    multihome: {
      label: 'Multihome',
      tagline: 'Modular facade-aligned manifold array for multi-unit contemporary housing.',
      moduleCount: 'Cascaded Outdoor Units · Shared Hydronic Header',
      footNote: 'Nominal cascade placeholder: [12 kW – 32 kW class, confirm per mechanical schedule]',
    },
  },
  cutawayLayers: [
    {
      id: 'casing',
      step: '01',
      name: 'Outer Architectural Enclosure',
      material: 'Bead-blasted marine aluminum',
      summary: 'Seamless weather-sealed exterior shell engineered to sit flush against timber, concrete, or render facades.',
      offsetPx: 0,
      illustrativeNote: 'Illustrative assembly view',
    },
    {
      id: 'acoustic',
      step: '02',
      name: 'Acoustic Attenuation Liner',
      material: 'Closed-cell mineral damping baffle',
      summary: 'Decouples air intake paths and masks low-frequency compressor resonance around exterior terraces.',
      offsetPx: 14,
      illustrativeNote: 'Illustrative acoustic layer',
    },
    {
      id: 'fan',
      step: '03',
      name: 'Swept-Blade Axial Impeller',
      material: 'Glass-filled polyamide composite',
      summary: 'Low-RPM variable-speed intake fan drawing ambient air silently across rear micro-louvers.',
      offsetPx: 28,
      illustrativeNote: 'Illustrative airflow assembly',
    },
    {
      id: 'exchanger',
      step: '04',
      name: 'Micro-Channel Heat Exchanger',
      material: 'Hydrophilic coated aluminum fin coil',
      summary: 'Captures ambient thermal energy even in sub-zero conditions and transfers it into the sealed refrigerant loop.',
      offsetPx: 42,
      illustrativeNote: 'Illustrative thermal core',
    },
    {
      id: 'hydronic',
      step: '05',
      name: 'Insulated Hydronic Manifold',
      material: 'Brazed plate exchanger + brass valves',
      summary: 'Delivers conditioned water cleanly to the indoor manifold for radiant slabs, fan coils, and domestic hot water.',
      offsetPx: 56,
      illustrativeNote: 'Illustrative indoor/outdoor interface',
    },
  ] as AirformCutawayLayer[],
  materials: [
    {
      id: 'brushed-alu',
      name: 'Anodized Brushed Aluminum',
      finish: 'Satin Vertical Grain',
      hexPreview: '#D5D8DC',
      detail: 'Fine directional grain that softens specular glare in direct sunlight.',
    },
    {
      id: 'powder-chalk',
      name: 'Matte Chalk Powder Coat',
      finish: 'Fine Architectural Texture',
      hexPreview: '#F4F5F7',
      detail: 'UV-stabilized matte coating calibrated to match plaster and limewashed facades.',
    },
    {
      id: 'graphite-louver',
      name: 'Recessed Graphite Louvers',
      finish: 'Acoustic Powder Charcoal',
      hexPreview: '#18191B',
      detail: 'Concealed deep-shadow intake geometry hiding internal rotary fans from street sightlines.',
    },
  ] as AirformMaterialSwatch[],
  specifications: [
    { category: 'Dimensions', parameter: 'Outdoor Enclosure (W × H × D)', placeholderValue: '[Confirm mm per model tier]' },
    { category: 'Acoustics', parameter: 'Sound Pressure @ 5m Free Field', placeholderValue: '[Confirm dB(A) EN 12102 test]' },
    { category: 'Efficiency', parameter: 'Seasonal SCOP (35°C Flow)', placeholderValue: '[Confirm EN 14825 climate zone]' },
    { category: 'Hydronics', parameter: 'Max Flow Temperature', placeholderValue: '[Confirm °C & refrigerant spec]' },
    { category: 'Controls', parameter: 'Wall Interface Protocol', placeholderValue: '[Modbus / Matter / Dry Contact]' },
  ] as AirformSpecRow[],
};
