/**
 * projects.js — single source of truth for the Work grid + ProjectDrawer.
 *
 * Two image systems, kept separate on purpose so they never mix:
 *
 *   • THUMBNAILS  → use `image` (main) + `variants` (array of up to 3 concept images).
 *                   Rendered as the clickable "Concept variants" grid (thumbnails only).
 *
 *   • BRANDING    → use `image` (hero) + `beforeAfter` (array of { label, before, after }).
 *                   Rendered as the "Before & after" gallery (branding only).
 *
 * To add a future before/after product to a branding case study, just append one
 * object to its `beforeAfter` array and drop the two images in:
 *
 *     public/assets/branding/
 *
 *     { label: 'New product', before: '/assets/branding/x-before.jpg', after: '/assets/branding/x-after.jpg' }
 *
 * (Paths are relative to /public, so they start at /assets/… )
 */
const projects = [
  { id: 'tn-007', title: 'Scribble Scholar - How Every ___ Died', category: 'thumbnails', subcategory: 'history', channel: 'Scribble Scholar', ctrBefore: '3.0%', ctrAfter: '9.0%', views: '2.0M', stat3: 'Total views', brief: 'A dark-history explainer series ("How Every ___ Died") that needed thumbnails shocking enough to stop the scroll without tripping YouTube limits - instantly readable faces, instantly clear premise.', approach: 'Hand-drawn comic-doodle caricatures with exaggerated final-moment expressions, isolated on clean white for max in-feed contrast, with chunky uppercase name labels so the topic reads in under a second.', style: 'Comic-cartoon doodle, heavy ink outlines, saturated gore-pop accents on white, bold uppercase display labels.', tools: ['Photoshop', 'Procreate', 'Illustrator'], ytUrl: '', ytTitle: '', image: '/assets/ss-how-every-gangster-died.jpg', variants: ['/assets/ss-how-every-celebrity-died.jpg', '/assets/ss-world-leaders-killed-by-us.jpg', '/assets/ss-celebrity-deaths-2.jpg'] },
  { id: 'tn-002', title: 'Strength Mode - PR Attempt', category: 'thumbnails', subcategory: 'fitness', channel: 'Strength Mode', ctrBefore: '4.2%', ctrAfter: '9.1%', views: '850K', stat3: 'Total views', brief: 'Fitness channel wanting thumbnails that look raw and powerful, not generic gym stock photo.', approach: 'Real athlete photography with aggressive crop, high-contrast duotone treatment, and minimal text focused on the number (weight PR).', style: 'Dark, gritty, duotone with amber + deep navy, bold numerals front and center.', tools: ['Photoshop', 'Lightroom'], ytUrl: '', ytTitle: '', image: '/assets/strength-73yo-bodybuilder.jpg', variants: ['/assets/strength-pavel-greasing-the-groove.jpg', '/assets/strength-mr-olympia-70-bodyweight.jpg', '/assets/strength-mr-olympia-70-bodyweight-2.jpg'] },
  { id: 'tn-003', title: 'The Steady Farmer - Harvest Day', category: 'thumbnails', subcategory: 'vlog', channel: 'The Steady Farmer', ctrBefore: '2.8%', ctrAfter: '6.3%', views: '420K', stat3: 'Total views', brief: 'Rural lifestyle channel - needed warmth and authenticity without looking amateur.', approach: 'Golden-hour grading, wide establishing shots, hand-lettered style title fonts for a homemade feel that still looks premium.', style: 'Warm earth tones, golden hour, natural textures, serif + script type.', tools: ['Photoshop', 'Figma'], ytUrl: '', ytTitle: '', image: '/assets/farmer-crankshafts-field.jpg', variants: ['/assets/farmer-water-pumps-lot.jpg', '/assets/farmer-broken-shafts-yard.jpg', '/assets/farmer-paper-maps-didnt-miss-a-row.jpg'] },
  { id: 'tn-005', title: 'Animal POV Series - Snake Hunt', category: 'thumbnails', subcategory: 'animal-pov', channel: 'Wild Lens', ctrBefore: '2.2%', ctrAfter: '11.3%', views: '3.4M', stat3: 'Total views', brief: 'Nature channel - animal POV format. Needed thumbnails that put the viewer inside the animal eyes.', approach: 'First-person fisheye crop, prey-in-frame composition, urgent sans-serif text, desaturated background with saturated subject.', style: 'First-person immersive, fisheye, high contrast, predator palette.', tools: ['Photoshop', 'Midjourney'], ytUrl: '', ytTitle: '', image: '/assets/animal-only-one-place.jpg', variants: ['/assets/animal-secretly-terrifying.jpg', '/assets/animal-cute-going-extinct.jpg', null] },
  { id: 'br-001', title: 'CarTech Explained - Full Brand Kit', category: 'branding', subcategory: null, channel: 'CarTech Explained', ctrBefore: 'Scattered', ctrAfter: 'Unified', views: '6 assets', stat3: 'Deliverables', brief: 'The channel had no visual system - each video looked like a different creator made it.', approach: 'Built a full brand system: wordmark, icon, type scale, colour system, banner template, end-card template.', style: 'Precision engineering meets dark UI - midnight navy, steel, amber accents, geometric sans.', tools: ['Illustrator', 'Figma', 'Photoshop'], ytUrl: '', ytTitle: '', image: null, variants: [] },
  { id: 'br-002', title: 'Wild Lens - Mascot & Identity', category: 'branding', subcategory: null, channel: 'Wild Lens', ctrBefore: 'Generic', ctrAfter: 'Iconic', views: '4 assets', stat3: 'Deliverables', brief: 'Nature channel wanted a mascot that could work across merch, thumbnails, and channel art.', approach: 'Designed a stylised owl mascot with multiple expressions, backed by an earthy colour system and custom badge lockup.', style: 'Hand-drawn vector illustration, earth tones, friendly-but-serious character design.', tools: ['Illustrator', 'Procreate'], ytUrl: '', ytTitle: '', image: null, variants: [] },
  {
    id: 'br-003',
    title: 'Air India — Branded Merch Range',
    category: 'branding',
    subcategory: null,
    isNew: true,
    channel: 'Air India',
    ctrBefore: 'Stock',
    ctrAfter: 'Air India',
    views: '4 products',
    stat3: 'Rebranded',
    brief: 'Air India needed a cohesive line of branded travel goods — duffels, a weekender, and a passport cover — that carried one identity across very different blank products from different suppliers.',
    approach: 'Each stock or other-brand product was rebuilt in the Air India identity: the wing mark, woven logo straps, the signature warm palette, and a monogram pattern derived from the wing — so a green whiskey duffel and a beige weekender read as one airline.',
    style: 'Air India identity — wing-derived monogram, woven logo webbing, signature warm palette, clean catalogue-style product shots on white.',
    tools: ['Photoshop', 'Illustrator'],
    ytUrl: '',
    ytTitle: '',
    image: '/assets/branding/airindia-duffel-red-after.jpg',
    variants: [],
    // BRANDING before/after pairs — append { label, before, after } to add more (see header note)
    beforeAfter: [
      { label: 'Passport cover', before: '/assets/branding/airindia-passport-before.jpg',     after: '/assets/branding/airindia-passport-after.jpg' },
      { label: 'Duffel — Red',   before: '/assets/branding/airindia-duffel-red-before.jpg',    after: '/assets/branding/airindia-duffel-red-after.jpg' },
      { label: 'Duffel — Black', before: '/assets/branding/airindia-duffel-black-before.jpg',  after: '/assets/branding/airindia-duffel-black-after.jpg' },
      { label: 'Weekender tote', before: '/assets/branding/airindia-tote-before.jpg',          after: '/assets/branding/airindia-tote-after.jpg' },
    ],
  },
  { id: 'vi-001', title: 'Scribble Scholar - Retention Cut', category: 'video', subcategory: null, channel: 'Scribble Scholar', ctrBefore: '38%', ctrAfter: '+31%', views: '620K', stat3: 'Views in 30 days', brief: 'Raw talking-head footage that was losing viewers in the first 2 minutes. Needed pace, energy, graphics.', approach: 'Rebuilt the opening hook, added motion graphics for every key concept, cut all breathing room to tighten pacing.', style: 'Kinetic text, smooth zoom cuts, animated callouts, fast pacing with breathing room only for impact moments.', tools: ['Premiere Pro', 'After Effects', 'Figma'], ytUrl: '', ytTitle: '', image: null, variants: [] },
  { id: 'dk-001', title: 'Pitch Deck - Creator Fund', category: 'decks', subcategory: null, channel: 'Internal', ctrBefore: '12 slides', ctrAfter: 'Funded', views: '40L ask', stat3: 'Pitch value', brief: 'A creator pitching a content fund to investors. Needed slides that looked as good as the idea.', approach: 'Dark premium aesthetic, data visualisations built from scratch, one-idea-per-slide discipline, heavy use of white space.', style: 'Dark mode, minimal, data-forward, premium investor deck aesthetic.', tools: ['Figma', 'Keynote'], ytUrl: '', ytTitle: '', image: null, variants: [] },
  { id: 'tn-008', title: 'PainFree Daily - Back Pain Fix', category: 'thumbnails', subcategory: 'health', isNew: true, channel: 'PainFree Daily', ctrBefore: '3.4%', ctrAfter: '10.2%', views: '1.6M', stat3: 'Total views', brief: 'A physiotherapy channel needed a consistent thumbnail system across a growing library of pain-relief videos - sciatica, knees, shoulders, back - that still felt like one trustworthy brand.', approach: 'Real demonstration photography on a treatment table, a single red "pain zone" glow on the affected joint, and a locked three-block headline format (claim / body part / promise) so every video reads in under a second.', style: 'Clinical-but-warm, red pain-glow callouts, bold red-yellow-black headline blocks, consistent presenter framing.', tools: ['Photoshop', 'Lightroom'], ytUrl: '', ytTitle: '', image: '/assets/health-back-pain-do-this.jpg', variants: ['/assets/health-fast-sciatica-relief.jpg', '/assets/health-no-more-knee-pain.jpg', '/assets/health-fast-shoulder-pain-relief.jpg'] },
  { id: 'tn-009', title: 'Forged in Time - Old Iron', category: 'thumbnails', subcategory: 'old-iron', isNew: true, channel: 'Forged in Time', ctrBefore: '2.6%', ctrAfter: '8.7%', views: '1.1M', stat3: 'Total views', brief: 'A history-of-craftsmanship channel covering blacksmiths, swordsmiths, and ancient builders across cultures - needed thumbnails that felt like a single documentary series, not four unrelated topics.', approach: 'Painterly, semi-realistic illustration with warm forge lighting and a consistent "hands at work" focal point, so a Roman road crew, a Viking shipyard, and a katana forge all sit on one shelf.', style: 'Warm forge-glow palette, painterly historical realism, tool-and-craft focal compositions.', tools: ['Midjourney', 'Photoshop'], ytUrl: '', ytTitle: '', image: '/assets/oldiron-medieval-blacksmith-forge.jpg', variants: ['/assets/oldiron-japanese-swordsmith.jpg', '/assets/oldiron-roman-road-construction.jpg', '/assets/oldiron-viking-shipbuilders.jpg'] },
  { id: 'tn-010', title: 'Would You Survive - POV History', category: 'thumbnails', subcategory: 'pov-history', isNew: true, channel: 'Would You Survive', ctrBefore: '3.1%', ctrAfter: '12.4%', views: '4.2M', stat3: 'Total views', brief: '"Why You Wouldn\'t Survive a Day in..." series needed the viewer to feel like they were actually there - dropped into the Colosseum or a plague-ridden street - not just watching a narrator talk over stock footage.', approach: 'First-person hand framing (your own bloodied hands on the shield, the sword, the alley wall) with the danger filling the rest of the frame, graded dark and cinematic so the format reads instantly as immersive.', style: 'First-person POV hands, cinematic low-key lighting, gritty desaturated grade with selective warm highlights.', tools: ['Midjourney', 'Photoshop', 'After Effects'], ytUrl: '', ytTitle: '', image: '/assets/povhistory-roman-gladiator-arena.jpg', variants: ['/assets/povhistory-medieval-london-plague-doctor.jpg', '/assets/povhistory-ancient-rome-colosseum-collapse.jpg', '/assets/povhistory-gladiator-tunnel-entrance.jpg'] },
]

export default projects
