// ============================================================
// CONSTANTS & SEED DATA
// ============================================================
const STORAGE_KEY = 'chartline_saves_v1';

const THEMES = [
  { id: 'gold', name: 'Champagne Gold', hex: '#e6b85c', fg: '#0b0c10' },
  { id: 'blue', name: 'Royal Blue', hex: '#3b82f6', fg: '#ffffff' },
  { id: 'emerald', name: 'Emerald', hex: '#10b981', fg: '#031910' },
  { id: 'pink', name: 'Neon Pink', hex: '#ec4899', fg: '#ffffff' },
  { id: 'crimson', name: 'Crimson Red', hex: '#ef4444', fg: '#ffffff' },
  { id: 'cyan', name: 'Electric Cyan', hex: '#06b6d4', fg: '#04181d' },
  { id: 'violet', name: 'Violet', hex: '#8b5cf6', fg: '#ffffff' }
];

const PROD_TIERS = [
  { id: 'bedroom', name: 'Bedroom Demo', cost: 0, energy: 10, bonus: 4 },
  { id: 'indie', name: 'Indie Studio', cost: 2500, energy: 15, bonus: 16 },
  { id: 'pro', name: 'Pro Production', cost: 10000, energy: 20, bonus: 28 },
  { id: 'blockbuster', name: 'Blockbuster Studio', cost: 40000, energy: 25, bonus: 38 }
];

const SUPER_PRODUCERS = [
  { id: 'none', name: 'Self-Produced', fee: 0, floor: 20, bonus: 0 },
  { id: 'max', name: 'Max M.', fee: 35000, floor: 84, bonus: 16 },
  { id: 'jack', name: 'Jack A.', fee: 30000, floor: 82, bonus: 14 },
  { id: 'metro', name: 'Metro B.', fee: 32000, floor: 83, bonus: 15 },
  { id: 'teddy', name: 'TEDDY', fee: 36000, floor: 85, bonus: 16 },
  { id: 'pharrell', name: 'Pharrell W.', fee: 34000, floor: 84, bonus: 15 }
];

const SONGWRITERS = [
  { id: 'solo', name: 'Self-Written (Solo)', fee: 0, bonus: 0 },
  { id: 'hit', name: 'Hitmaker Co-Writers', fee: 12000, bonus: 8 },
  { id: 'poet', name: 'Acclaimed Lyricists', fee: 18000, bonus: 11 },
  { id: 'camp', name: 'Global Songwriting Camp', fee: 30000, bonus: 15 }
];

const FEATURE_ARTISTS = [
  { id: 'none', name: 'Solo (No Feature)', genre: 'All', fee: 0, split: 0, bonus: 0, boost: 0, region: null },
  { id: 'sabrina', name: 'Sabrina Carpenter', genre: 'Pop', fee: 45000, split: 15, bonus: 8, boost: 26, region: 'North America' },
  { id: 'sza', name: 'SZA', genre: 'R&B', fee: 65000, split: 18, bonus: 10, boost: 34, region: 'North America' },
  { id: 'kendrick', name: 'Kendrick Lamar', genre: 'Hip-Hop/Rap', fee: 95000, split: 20, bonus: 12, boost: 42, region: 'North America' },
  { id: 'bad_bunny', name: 'Bad Bunny', genre: 'Latin', fee: 110000, split: 22, bonus: 11, boost: 48, region: 'Latin America' },
  { id: 'billie', name: 'Billie Eilish', genre: 'Pop', fee: 85000, split: 18, bonus: 11, boost: 38, region: 'Europe' },
  { id: 'travis', name: 'Travis Scott', genre: 'Hip-Hop/Rap', fee: 80000, split: 20, bonus: 9, boost: 36, region: 'North America' },
  { id: 'jung_kook', name: 'Jung Kook', genre: 'K-Pop', fee: 100000, split: 20, bonus: 10, boost: 46, region: 'Asia' },
  { id: 'morgan', name: 'Morgan Wallen', genre: 'Country', fee: 75000, split: 18, bonus: 9, boost: 35, region: 'North America' }
];

const MV_TIERS = [
  { id: 'viz', name: 'Lyric / Visualizer', cost: 2000, energy: 10, boost: 26, hype: 6 },
  { id: 'indie', name: 'Indie Director Shoot', cost: 18000, energy: 18, boost: 58, hype: 14 },
  { id: 'studio', name: 'High-Concept Studio MV', cost: 65000, energy: 24, boost: 95, hype: 22 },
  { id: 'cinema', name: 'Blockbuster Cinema MV', cost: 200000, energy: 32, boost: 150, hype: 32 }
];
const OWN_LABEL_STREAM_BONUS = 35;

const TOUR_TIERS = [
  { id: 'club', name: 'Club Run', cost: 15000, cap: 900, price: 38, minPop: 5, showsMin: 6, showsMax: 12, merchPerTicket: 12, weeklyOverhead: 4500, venueCut: 0.16 },
  { id: 'theater', name: 'Theater Tour', cost: 65000, cap: 3400, price: 68, minPop: 20, showsMin: 8, showsMax: 16, merchPerTicket: 18, weeklyOverhead: 22000, venueCut: 0.18 },
  { id: 'arena', name: 'Arena World Tour', cost: 350000, cap: 17000, price: 128, minPop: 42, showsMin: 10, showsMax: 24, merchPerTicket: 26, weeklyOverhead: 135000, venueCut: 0.22 },
  { id: 'stadium', name: 'Stadium Mega-Tour', cost: 1200000, cap: 54000, price: 185, minPop: 68, showsMin: 8, showsMax: 20, merchPerTicket: 35, weeklyOverhead: 420000, venueCut: 0.25 }
];

const TOUR_REGIONS = ['World', 'North America', 'Europe', 'Latin America', 'Asia', 'Oceania'];

const FESTIVALS = [
  { id: 'coachella', name: 'Coachella Valley', region: 'North America', minPop: 18, fee: 45000, crowd: 75000, fanGain: 14000, hype: 18 },
  { id: 'rolling_loud', name: 'Rolling Loud', region: 'North America', minPop: 12, fee: 22000, crowd: 45000, fanGain: 8500, hype: 12 },
  { id: 'lolla', name: 'Lollapalooza', region: 'North America', minPop: 15, fee: 32000, crowd: 60000, fanGain: 11000, hype: 14 },
  { id: 'glastonbury', name: 'Glastonbury', region: 'Europe', minPop: 25, fee: 55000, crowd: 90000, fanGain: 18000, hype: 16 },
  { id: 'summer_sonic', name: 'Summer Sonic', region: 'Asia', minPop: 22, fee: 40000, crowd: 55000, fanGain: 13000, hype: 14 }
];

const OPENING_ACT_SLOTS = [
  { id: 'arena_open', name: 'Arena Support Slot (for Headliner)', region: 'North America', minPop: 6, maxPop: 48, shows: 8, payoutPerShow: 4500, cap: 15000, fanSteal: 2200 },
  { id: 'stadium_open', name: 'Stadium Mega-Tour Opener', region: 'World', minPop: 22, maxPop: 65, shows: 10, payoutPerShow: 14000, cap: 48000, fanSteal: 6500 }
];

const RADIO_TIERS = [
  { id: 'regional', name: 'Regional Promo', cost: 8000, weeks: 4, maxAudience: 120000 },
  { id: 'national', name: 'National Radio Push', cost: 25000, weeks: 6, maxAudience: 650000 },
  { id: 'top40', name: 'Top 40 Impact', cost: 65000, weeks: 8, maxAudience: 1800000 }
];

const RADIO_FORMATS = [
  { id: 'pop', name: 'Pop / Top 40', genres: ['Pop', 'K-Pop'], adjacent: ['Latin', 'R&B'] },
  { id: 'rhythmic', name: 'Rhythmic', genres: ['Hip-Hop/Rap', 'R&B', 'Latin'], adjacent: ['Pop', 'K-Pop'] },
  { id: 'alternative', name: 'Alternative', genres: ['Indie/Alt'], adjacent: ['Pop', 'R&B'] },
  { id: 'country', name: 'Country', genres: ['Country'], adjacent: ['Indie/Alt'] }
];

const MANAGER_TIERS = [
  { id: 'starter', name: 'Starter Manager', monthlyFee: 1500, radioPitches: 1, brandDeals: 2 },
  { id: 'rising', name: 'Rising Manager', monthlyFee: 8000, radioPitches: 2, brandDeals: 3 },
  { id: 'major', name: 'Major Manager', monthlyFee: 30000, radioPitches: 4, brandDeals: 5 },
  { id: 'elite', name: 'Elite Manager', monthlyFee: 100000, radioPitches: 8, brandDeals: 8 }
];

const BRAND_DEALS = [
  { id: 'converse', name: 'Converse', minPop: 6, minListeners: 1000, basePayout: 3000 },
  { id: 'red_bull', name: 'Red Bull', minPop: 12, minListeners: 8000, basePayout: 8000 },
  { id: 'adidas', name: 'Adidas', minPop: 20, minListeners: 25000, basePayout: 15000 },
  { id: 'coca_cola', name: 'Coca-Cola', minPop: 30, minListeners: 100000, basePayout: 25000 },
  { id: 'spotify', name: 'Spotify', minPop: 35, minListeners: 250000, basePayout: 40000 },
  { id: 'nike', name: 'Nike', minPop: 45, minListeners: 600000, basePayout: 75000 },
  { id: 'samsung', name: 'Samsung', minPop: 55, minListeners: 1500000, basePayout: 150000 },
  { id: 'apple', name: 'Apple', minPop: 65, minListeners: 3000000, basePayout: 250000 },
  { id: 'gucci', name: 'Gucci', minPop: 75, minListeners: 5000000, basePayout: 450000 },
  { id: 'louis_vuitton', name: 'Louis Vuitton', minPop: 85, minListeners: 10000000, basePayout: 850000 }
];

const PRE_SAVE_PROMOS = [
  { id: 'tracklist', name: 'Tracklist (-6% En)', cost: 0, energy: 6, countFactor: 0.08, countFlat: 100, launchBoost: 0.03 },
  { id: 'trailer', name: 'Trailer ($3.5K)', cost: 3500, energy: 0, countFactor: 0.2, countFlat: 250, launchBoost: 0.08 },
  { id: 'presave', name: 'Pre-Save ($2K)', cost: 2000, energy: 0, countFactor: 0.25, countFlat: 300, launchBoost: 0.1 },
  { id: 'listening_party', name: 'Listening Party ($4.5K)', cost: 4500, energy: 10, countFactor: 0.35, countFlat: 500, launchBoost: 0.12, hype: 14 }
];

const RIAA_TIERS = [
  { id: 'gold', name: 'Gold', units: 500000, fee: 7500, icon: '🥇', color: '#d9a51b' },
  { id: 'platinum', name: 'Platinum', units: 1000000, fee: 20000, icon: '💿', color: '#aab4c3' },
  { id: 'diamond', name: 'Diamond', units: 10000000, fee: 75000, icon: '💎', color: '#68c7f1' }
];

const MERCH_DROP_TEMPLATES = [
  { id: 'cd', name: 'Standard / Alt Cover CD', category: 'Physical Music', defaultPrice: 16, unitCost: 4.5, demand: 1.0, chartEligible: true, bundleUnits: 1 },
  { id: 'vinyl', name: '180g Color Vinyl LP', category: 'Physical Music', defaultPrice: 38, unitCost: 13, demand: 0.58, chartEligible: true, bundleUnits: 1 },
  { id: 'signed_vinyl', name: 'Signed Exclusive Vinyl', category: 'Limited Vinyl', defaultPrice: 54, unitCost: 15, demand: 0.85, chartEligible: true, bundleUnits: 1 },
  { id: 'cassette', name: 'Collector Cassette', category: 'Physical Music', defaultPrice: 15, unitCost: 4, demand: 0.32, chartEligible: true, bundleUnits: 1 },
  { id: 'single_cd', name: 'Single CD', category: 'Single Format', defaultPrice: 9, unitCost: 2.5, demand: 0.72, chartEligible: true, chartTarget: 'track', bundleUnits: 1 },
  { id: 'single_vinyl', name: '7-inch Single Vinyl', category: 'Single Format', defaultPrice: 22, unitCost: 7, demand: 0.48, chartEligible: true, chartTarget: 'track', bundleUnits: 1 },
  { id: 'single_cassette', name: 'Single Cassette', category: 'Single Format', defaultPrice: 12, unitCost: 3.2, demand: 0.34, chartEligible: true, chartTarget: 'track', bundleUnits: 1 },
  { id: 'box_set', name: 'Deluxe CD + Hoodie Box Set', category: 'Fan Box Set', defaultPrice: 88, unitCost: 29, demand: 0.45, chartEligible: true, bundleUnits: 1 },
  { id: 'hoodie', name: 'Heavyweight Tour Hoodie', category: 'Apparel', defaultPrice: 75, unitCost: 24, demand: 0.62, chartEligible: false, tourBonus: 14 },
  { id: 'tee', name: 'Graphic Era Tee', category: 'Apparel', defaultPrice: 38, unitCost: 11, demand: 0.78, chartEligible: false, tourBonus: 8 },
  { id: 'poster', name: 'Lithograph Poster', category: 'Accessory', defaultPrice: 22, unitCost: 5, demand: 0.52, chartEligible: false, tourBonus: 4 }
];
const DISTRIBUTION_PUSH_COST = 10000;
const DISTRIBUTION_PUSH_WEEKS = 4;

const BRAND_CATEGORIES = [
  { id: 'makeup', name: 'Makeup & Beauty', startup: 250000, margin: 0.64, demandMult: 1.25, sampleProducts: ['Soft Velvet Lip Tint', 'Skin Glow Serum Foundation', 'Highlighter Palette'] },
  { id: 'fashion', name: 'Fashion & Streetwear', startup: 400000, margin: 0.56, demandMult: 1.05, sampleProducts: ['Oversized Capsule Hoodie', 'Selvedge Denim Jacket', 'Signature Sneaker'] },
  { id: 'fragrance', name: 'Luxury Fragrance', startup: 180000, margin: 0.72, demandMult: 1.15, sampleProducts: ['Midnight Eau de Parfum', 'Velvet Mist Discovery Set'] },
  { id: 'skincare', name: 'Skincare Line', startup: 220000, margin: 0.66, demandMult: 1.18, sampleProducts: ['Barrier Repair Cleanser', 'Peptide Night Cream'] },
  { id: 'beverage', name: 'Beverage & Spirits', startup: 350000, margin: 0.52, demandMult: 1.32, sampleProducts: ['Botanical Sparkling Tequila', 'Zero-Proof Citrus Spritz'] }
];

const BRAND_RETAIL_TIERS = [
  { id: 'dtc', name: 'Direct-to-Consumer', upgradeCost: 0, mult: 1.0, minPop: 10 },
  { id: 'specialty', name: 'Sephora / Ulta / Specialty', upgradeCost: 350000, mult: 2.3, minPop: 35 },
  { id: 'global', name: 'Global Luxury Flagships', upgradeCost: 1200000, mult: 4.6, minPop: 65 }
];

const FORBES_CELEBRITIES = [
  { name: 'Jay-Z', role: 'Music · Roc Nation · Spirits', netWorth: 2500000000 },
  { name: 'Taylor Swift', role: 'Music · Touring · Catalog', netWorth: 1600000000 },
  { name: 'Rihanna', role: 'Fenty Beauty · Savage X · Music', netWorth: 1400000000 },
  { name: 'Selena Gomez', role: 'Rare Beauty · Music · TV', netWorth: 1300000000 },
  { name: 'Paul McCartney', role: 'Music · Publishing Catalog', netWorth: 1300000000 },
  { name: 'Bruce Springsteen', role: 'Music · Catalog Sale', netWorth: 1200000000 },
  { name: 'Madonna', role: 'Music · Touring · Real Estate', netWorth: 850000000 },
  { name: 'Dr. Dre', role: 'Music · Beats · Catalog', netWorth: 800000000 },
  { name: 'Beyoncé', role: 'Music · Touring · Parkwood', netWorth: 780000000 },
  { name: 'Dolly Parton', role: 'Publishing · Dollywood', netWorth: 650000000 },
  { name: 'Drake', role: 'Music · OVO · Touring', netWorth: 350000000 },
  { name: 'The Weeknd', role: 'Music · XO · Touring', netWorth: 320000000 },
  { name: 'Bad Bunny', role: 'Music · Touring · Merch', netWorth: 185000000 },
  { name: 'Billie Eilish', role: 'Music · Fragrance · Touring', netWorth: 95000000 },
  { name: 'Kendrick Lamar', role: 'Music · pgLang · Touring', netWorth: 140000000 },
  { name: 'Sabrina Carpenter', role: 'Music · Touring · Fragrance', netWorth: 38000000 }
];

const PLATFORM_RATES = {
  spotify: 0.0034, apple: 0.0072, tidal: 0.011, deezer: 0.0055,
  soundcloud: 0.0022, youtube: 0.0018, asia: 0.0030
};

const GENRE_PLATFORM_SPLITS = {
  'Pop':         { spotify: 0.41, apple: 0.21, tidal: 0.08, deezer: 0.09, soundcloud: 0.06, asia: 0.15, ytRatio: 0.30 },
  'Hip-Hop/Rap': { spotify: 0.34, apple: 0.32, tidal: 0.10, deezer: 0.06, soundcloud: 0.12, asia: 0.06, ytRatio: 0.28 },
  'R&B':         { spotify: 0.35, apple: 0.31, tidal: 0.12, deezer: 0.07, soundcloud: 0.08, asia: 0.07, ytRatio: 0.24 },
  'Indie/Alt':   { spotify: 0.48, apple: 0.19, tidal: 0.10, deezer: 0.09, soundcloud: 0.09, asia: 0.05, ytRatio: 0.18 },
  'Latin':       { spotify: 0.43, apple: 0.18, tidal: 0.06, deezer: 0.13, soundcloud: 0.07, asia: 0.13, ytRatio: 0.42 },
  'K-Pop':       { spotify: 0.31, apple: 0.14, tidal: 0.05, deezer: 0.05, soundcloud: 0.05, asia: 0.40, ytRatio: 0.48 },
  'Country':     { spotify: 0.39, apple: 0.30, tidal: 0.07, deezer: 0.08, soundcloud: 0.06, asia: 0.10, ytRatio: 0.20 }
};

const LABELS = [
  { id: 'awal', name: 'AWAL', group: 'Sony Indie', tier: 'Indie', streamBonus: 12, advance: 15000, split: 80, minListeners: 10000, minPop: 10, minFans: 5000, albumsReq: 1, singlesReq: 2, mvReq: 1 },
  { id: 'empire', name: 'EMPIRE', group: 'Independent Dist.', tier: 'Indie', streamBonus: 20, advance: 65000, split: 75, minListeners: 75000, minPop: 20, minFans: 20000, albumsReq: 1, singlesReq: 2, mvReq: 1 },
  { id: 'bmg', name: 'BMG', group: 'Bertelsmann', tier: 'Mid-Major', streamBonus: 35, advance: 250000, split: 68, minListeners: 500000, minPop: 32, minFans: 80000, albumsReq: 2, singlesReq: 3, mvReq: 1 },
  { id: 'virgin', name: 'Virgin Music', group: 'UMG Mid-Major', tier: 'Mid-Major', streamBonus: 42, advance: 400000, split: 65, minListeners: 1200000, minPop: 40, minFans: 150000, albumsReq: 2, singlesReq: 3, mvReq: 2 },
  { id: 'republic', name: 'Republic Records', group: 'Big 3 · UMG', tier: 'Big 3 Major', streamBonus: 75, advance: 2200000, split: 60, minListeners: 8000000, minPop: 58, minFans: 600000, albumsReq: 3, singlesReq: 4, mvReq: 2 },
  { id: 'interscope', name: 'Interscope', group: 'Big 3 · UMG', tier: 'Big 3 Major', streamBonus: 68, advance: 1800000, split: 62, minListeners: 6000000, minPop: 54, minFans: 450000, albumsReq: 3, singlesReq: 4, mvReq: 2 },
  { id: 'columbia', name: 'Columbia Records', group: 'Big 3 · SME', tier: 'Big 3 Major', streamBonus: 72, advance: 2000000, split: 60, minListeners: 7000000, minPop: 56, minFans: 500000, albumsReq: 3, singlesReq: 4, mvReq: 2 },
  { id: 'atlantic', name: 'Atlantic Records', group: 'Big 3 · WMG', tier: 'Big 3 Major', streamBonus: 64, advance: 1500000, split: 62, minListeners: 5000000, minPop: 50, minFans: 350000, albumsReq: 2, singlesReq: 3, mvReq: 2 },
  { id: 'hybe', name: 'HYBE Labels', group: 'K-Pop Major', tier: 'K-Pop Major', streamBonus: 78, advance: 2100000, split: 58, minListeners: 7500000, minPop: 55, minFans: 550000, albumsReq: 3, singlesReq: 4, mvReq: 2 }
];

const IMPRINT_PARTNERS = [
  { id: 'cash-money', name: 'Cash Money Records', group: 'Universal Music Group', tier: 'Major Label', streamBonus: 75 },
  ...LABELS.filter(label => label.tier !== 'Indie')
];

const CEO_LABEL_ARTISTS = [
  { id: 'billie-eilish', name: 'Billie Eilish', genre: 'Pop', fee: 650000, daily: 620000 },
  { id: 'kendrick-lamar', name: 'Kendrick Lamar', genre: 'Hip-Hop/Rap', fee: 900000, daily: 780000 },
  { id: 'sza', name: 'SZA', genre: 'R&B', fee: 420000, daily: 500000 },
  { id: 'bad-bunny', name: 'Bad Bunny', genre: 'Latin', fee: 1200000, daily: 900000 },
  { id: 'olivia-rodrigo', name: 'Olivia Rodrigo', genre: 'Pop', fee: 540000, daily: 600000 },
  { id: 'the-weeknd', name: 'The Weeknd', genre: 'R&B', fee: 1400000, daily: 1000000 },
  { id: 'doja-cat', name: 'Doja Cat', genre: 'Pop', fee: 380000, daily: 450000 },
  { id: 'sabrina-carpenter', name: 'Sabrina Carpenter', genre: 'Pop', fee: 400000, daily: 430000 },
  { id: 'tyler-the-creator', name: 'Tyler, The Creator', genre: 'Hip-Hop/Rap', fee: 500000, daily: 500000 },
  { id: 'dua-lipa', name: 'Dua Lipa', genre: 'Pop', fee: 600000, daily: 600000 },
  { id: 'travis-scott', name: 'Travis Scott', genre: 'Hip-Hop/Rap', fee: 900000, daily: 750000 },
  { id: 'post-malone', name: 'Post Malone', genre: 'Pop', fee: 700000, daily: 700000 }
];

const NPC_SEED_TRACKS = [
  ['Blinding Lights', 'The Weeknd', 4200], ['Birds of a Feather', 'Billie Eilish', 3850],
  ['Espresso', 'Sabrina Carpenter', 3500], ['A Bar Song (Tipsy)', 'Shaboozey', 3180],
  ['Die with a Smile', 'Lady Gaga & Bruno Mars', 2840], ['Please Please Please', 'Sabrina Carpenter', 2520],
  ['Not Like Us', 'Kendrick Lamar', 2240], ['I Had Some Help', 'Post Malone feat. Morgan Wallen', 1980],
  ['Beautiful Things', 'Benson Boone', 1760], ['Lose Control', 'Teddy Swims', 1550],
  ['Too Sweet', 'Hozier', 1360], ['Good Luck, Babe!', 'Chappell Roan', 1190],
  ["Texas Hold 'Em", 'Beyoncé', 1020], ['Cruel Summer', 'Taylor Swift', 880],
  ['Last Night', 'Morgan Wallen', 760], ['Flowers', 'Miley Cyrus', 650],
  ['Snooze', 'SZA', 540], ['Kill Bill', 'SZA', 440],
  ['Water', 'Tyla', 350], ['Levitating', 'Dua Lipa', 280],
  ['As It Was', 'Harry Styles', 220], ['Starboy', 'The Weeknd feat. Daft Punk', 175],
  ['Anti-Hero', 'Taylor Swift', 140], ['Shape of You', 'Ed Sheeran', 115],
  ['HUMBLE.', 'Kendrick Lamar', 105], ['One Dance', 'Drake feat. Wizkid & Kyla', 95],
  ['Uptown Funk', 'Mark Ronson feat. Bruno Mars', 85], ["Don't Start Now", 'Dua Lipa', 75],
  ['Old Town Road', 'Lil Nas X feat. Billy Ray Cyrus', 65], ['Sunflower', 'Post Malone & Swae Lee', 58],
  ['WAP', 'Cardi B feat. Megan Thee Stallion', 52], ['Save Your Tears', 'The Weeknd', 46],
  ['Shallow', 'Lady Gaga & Bradley Cooper', 40], ['Luther', 'Kendrick Lamar & SZA', 35],
  ['All I Want for Christmas Is You', 'Mariah Carey', 30]
];

const NPC_SEED_ALBUMS = [
  ['The Tortured Poets Department', 'Taylor Swift', 148000], ['One Thing at a Time', 'Morgan Wallen', 106000],
  ['SOS', 'SZA', 79000], ['Midnights', 'Taylor Swift', 58000],
  ['Cowboy Carter', 'Beyoncé', 41000], ['The Rise and Fall of a Midwest Princess', 'Chappell Roan', 26000],
  ["Short n' Sweet", 'Sabrina Carpenter', 19500], ['Hit Me Hard and Soft', 'Billie Eilish', 17000],
  ['GNX', 'Kendrick Lamar', 15500], ['After Hours', 'The Weeknd', 14000],
  ['Un Verano Sin Ti', 'Bad Bunny', 12500], ['Utopia', 'Travis Scott', 11000],
  ["Harry's House", 'Harry Styles', 9800], ['GUTS', 'Olivia Rodrigo', 8600],
  ["Hollywood's Bleeding", 'Post Malone', 7600], ['25', 'Adele', 6800],
  ['Dangerous: The Double Album', 'Morgan Wallen', 6000], ["1989 (Taylor's Version)", 'Taylor Swift', 5300],
  ['The Fame Monster', 'Lady Gaga', 4700], ['÷', 'Ed Sheeran', 4200]
];

const NPC_SPAWN_TRACK_TITLES = [
  'Neon Rush', 'Velvet Horizon', 'Midnight Confessions', 'Golden Hourglass', 'Paper Crown',
  'Electric Heartbeat', 'Sugar & Static', 'Runaway Train', 'Crystal Rain', 'Afterglow',
  'Westside Anthem', 'Wildflower', 'Silver Lining', 'Shadow Boxer', 'Cherry Soda'
];
const NPC_SPAWN_ARTISTS = [
  'Sabrina Carpenter', 'Billie Eilish', 'Kendrick Lamar', 'SZA', 'The Weeknd',
  'Bad Bunny', 'Dua Lipa', 'Chappell Roan', 'Travis Scott', 'Olivia Rodrigo', 'Morgan Wallen', 'Tyla'
];

const COVER_COLORS = ['#7c5cff', '#e6b85c', '#ec4899', '#10b981', '#3b82f6', '#ef4444', '#06b6d4', '#f97316'];

const APPS_LIST = [
  { id: 'spotify', name: 'Spotify', cat: 'Streaming', icon: '🎧', bg: '#1db954', fg: '#04140a' },
  { id: 'spotify_artists', name: 'Spotify for Artists', cat: 'Analytics', icon: '📈', bg: '#064e3b', fg: '#1ed760' },
  { id: 'apple_music', name: 'Apple Music', cat: 'Streaming', icon: '', bg: 'linear-gradient(135deg,#fc3c44,#fa243c)', fg: '#ffffff' },
  { id: 'apple_artists', name: 'Apple for Artists', cat: 'Analytics', icon: '📊', bg: 'linear-gradient(135deg,#881337,#fa243c)', fg: '#ffffff' },
  { id: 'youtube', name: 'YouTube', cat: 'Streaming', icon: '▶️', bg: '#ff0000', fg: '#ffffff' },
  { id: 'youtube_studio', name: 'YouTube Studio', cat: 'Analytics', icon: '🎬', bg: '#1f2937', fg: '#ff4444' },
  { id: 'wrapped', name: 'Yearly Wrapped', cat: 'Analytics', icon: '🎁', bg: 'linear-gradient(135deg,#7c3aed,#1ed760)', fg: '#ffffff' },
  { id: 'tidal', name: 'Tidal', cat: 'Streaming', icon: '◆', bg: '#111827', fg: '#ffffff' },
  { id: 'deezer', name: 'Deezer', cat: 'Streaming', icon: '▥', bg: '#312e81', fg: '#ffffff' },
  { id: 'soundcloud', name: 'SoundCloud', cat: 'Streaming', icon: '☁️', bg: '#f97316', fg: '#ffffff' },
  { id: 'tiktok', name: 'TikTok', cat: 'Social', icon: '🎵', bg: '#111827', fg: '#22d3ee' },
  { id: 'instagram', name: 'Instagram', cat: 'Social', icon: '📸', bg: 'linear-gradient(135deg,#f59e0b,#ec4899,#8b5cf6)', fg: '#ffffff' },
  { id: 'twitter', name: 'X (Twitter)', cat: 'Social', icon: '𝕏', bg: '#09090b', fg: '#ffffff' },
  { id: 'discord', name: 'Discord', cat: 'Social', icon: '💬', bg: '#5865f2', fg: '#ffffff' },
  { id: 'patreon', name: 'Patreon', cat: 'Social', icon: '⭐', bg: '#ff424d', fg: '#ffffff' },
  { id: 'twitch', name: 'Twitch', cat: 'Social', icon: '🔴', bg: '#9146ff', fg: '#ffffff' },
  { id: 'forbes', name: 'Forbes List', cat: 'Career', icon: '💵', bg: '#1c1917', fg: '#e6b85c' },
  { id: 'brands', name: 'Brand Empire', cat: 'Career', icon: '💄', bg: 'linear-gradient(135deg,#be185d,#9333ea)', fg: '#ffffff' },
  { id: 'merch_store', name: 'Merch Store', cat: 'Career', icon: '🛍️', bg: '#e6b85c', fg: '#09090d' },
  { id: 'distribution', name: 'Distribution', cat: 'Career', icon: '📡', bg: '#0f766e', fg: '#ffffff' },
  { id: 'management', name: 'Management', cat: 'Career', icon: '🤝', bg: '#8b5cf6', fg: '#ffffff' },
  { id: 'riaa', name: 'RIAA Plaques', cat: 'Career', icon: '🏆', bg: '#d9a51b', fg: '#17120a' },
  { id: 'touring', name: 'Ticketmaster', cat: 'Career', icon: '🎟️', bg: '#026cdf', fg: '#ffffff' },
  { id: 'labels', name: 'Labels', cat: 'Career', icon: '🏛️', bg: '#3b82f6', fg: '#ffffff' },
  { id: 'ceo_label', name: 'CEO Label', cat: 'Career', icon: '👑', bg: '#e6b85c', fg: '#09090d' },
  { id: 'critics', name: 'Metacritic', cat: 'Charts', icon: 'Ⓜ️', bg: '#10b981', fg: '#041b11' },
  { id: 'awards', name: 'Awards', cat: 'Career', icon: '🎖️', bg: '#f59e0b', fg: '#160d00' },
  { id: 'security', name: 'Drive & Deep Web', cat: 'Career', icon: '🛡️', bg: '#6366f1', fg: '#ffffff' }
];

function ensureFullNpcCharts(s) {
  if (s.industry.npcRosterVersion !== 2) {
    s.industry.npcTracks = NPC_SEED_TRACKS.map((t, i) => {
      const streams = t[2] * 1400;
      return {
        id: 'npc_' + i, title: t[0], artist: t[1], pts: t[2], trend: rand(0.95, 1.03),
        lastWeek: i + 1, peak: i + 1, gLastWeek: i + 1, gPeak: i + 1,
        woc: Math.floor(rand(2, 16)), streams, ytdStreams: streams,
        sales: Math.round(t[2] * 0.2), radio: Math.round(t[2] * 0.18), mv: Math.round(t[2] * 0.12),
        isHoliday: t[0].includes('Christmas')
      };
    });
    s.industry.npcAlbums = NPC_SEED_ALBUMS.map((a, i) => ({
      id: 'npca_' + i, title: a[0], artist: a[1], units: a[2],
      lastWeek: i + 1, peak: i + 1, woc: Math.floor(rand(2, 12))
    }));
    s.industry.npcRosterVersion = 2;
    s.industry.hot100 = [];
    s.industry.bb200 = [];
    s.industry.global200 = [];
    s.industry.artist100 = [];
  }
}

// ============================================================
// STATE & MIGRATION
// ============================================================
let state = null;
let currentSlot = null;
let activeTab = 'home';
let chartSubTab = 'official';
let chartBoard = 'hot100';
let expandedChartKey = null;
let catalogFilter = 'all';
let appsFilter = 'all';
let activeAppId = null;

let spDiscoFilter = 'all';
let spFollowing = true;
let playingTrackId = null;

let studioState = {
  mode: 'single', prodId: 'indie', superProdId: 'none', writerId: 'solo', featureId: 'none',
  genre: 'Pop', theme: 'Standard', mins: 3, secs: 15, pendingCoverUrl: '',
  title: '', batchText: ''
};

let weekAcc = null;
let localSaveWarningShown = false;

function resetWeekAcc() {
  weekAcc = {
    incomeWindowVersion: 2, cashStart: state ? Math.round(state.artist.cash || 0) : 0,
    streamRev: 0, salesRev: 0, ytRev: 0, tourRev: 0, labelNet: 0, brandRev: 0, platformRev: 0,
    ownBrandRev: 0, digitalSalesRev: 0, albumSalesRev: 0, merchRev: 0, communityRev: 0,
    investmentRev: 0, assetUpkeep: 0,
    managerCosts: 0, certificationCosts: 0, tourOverhead: 0,
    ticketsSold: 0, showsPlayed: 0, newCerts: [], fansStart: state ? state.artist.fans : 0,
    listenersStart: state ? state.artist.monthlyListeners : 0, popStart: state ? state.artist.popularity : 0
  };
}

// Older careers may contain only some of the weekly totals.
function normalizeWeekAcc() {
  const saved = weekAcc;
  resetWeekAcc();
  if (!saved || typeof saved !== 'object') return;
  if (saved.incomeWindowVersion !== 2) return;
  const defaults = weekAcc;
  weekAcc = { ...saved };
  for (const [key, fallback] of Object.entries(defaults)) {
    const value = saved[key];
    if (Array.isArray(fallback) ? !Array.isArray(value) : !Number.isFinite(value)) {
      weekAcc[key] = fallback;
    }
  }
}

function getManagementMonthKey(date = state.meta.date) {
  return date.slice(0, 7);
}

function getNextManagementMonthKey(date = state.meta.date) {
  const nextMonth = new Date(`${getManagementMonthKey(date)}-01T00:00:00.000Z`);
  nextMonth.setUTCMonth(nextMonth.getUTCMonth() + 1);
  return getManagementMonthKey(nextMonth.toISOString());
}

function getLabelContractEndDate(startDate, years) {
  const endDate = new Date(startDate);
  endDate.setFullYear(endDate.getFullYear() + years);
  return endDate.toISOString();
}

function getRosterPromoNextDate(startDate, cadence) {
  const nextDate = new Date(startDate);
  if (cadence === 'monthly') {
    const day = nextDate.getUTCDate();
    nextDate.setUTCDate(1);
    nextDate.setUTCMonth(nextDate.getUTCMonth() + 1);
    const lastDay = new Date(Date.UTC(nextDate.getUTCFullYear(), nextDate.getUTCMonth() + 1, 0)).getUTCDate();
    nextDate.setUTCDate(Math.min(day, lastDay));
  } else {
    nextDate.setUTCDate(nextDate.getUTCDate() + 7);
  }
  return nextDate.toISOString();
}

function getRosterNextAutoReleaseDate(fromDate, isAlbum) {
  const d = new Date(fromDate);
  d.setDate(d.getDate() + (isAlbum ? Math.floor(rand(95, 145)) : Math.floor(rand(28, 52))));
  return d.toISOString();
}

function getRosterPromoMultiplier(artist) {
  if (!artist.promoActive || artist.promoBudget <= 0) return 1;
  const budgetThreshold = artist.promoCadence === 'monthly' ? 100000 : 25000;
  return clamp(1 + artist.promoBudget / budgetThreshold, 1, 2.5);
}

function getRosterReleaseBoost(artist, date) {
  const boost = (artist.releases || []).reduce((total, release) => {
    const daysOld = Math.max(0, Math.floor((new Date(date) - new Date(release.releaseDate)) / 86400000));
    const launchBoost = release.format === 'Album' ? 0.55 : 0.30;
    return total + launchBoost * Math.pow(0.95, daysOld);
  }, 0);
  return Math.min(2.8, boost);
}

function resetManagementMonth(management, monthKey) {
  management.monthKey = monthKey;
  management.radioPitches = 0;
  management.brandDeals = 0;
  management.pitchedTrackIds = [];
  management.signedBrandIds = [];
}

function migrateState(s) {
  s.meta.wrappedArchive ||= [];
  s.industry.automation ||= {};
  Object.assign(s.industry.automation, { autoSave: true, releasePlanner: true, labelAutopilot: true, autoRestockMerch: false, merchRestockThreshold: 500, merchRestockQty: 5000, merchRestockBudget: 25000, promoAutopilot: false, weeklyPromoTrackId: '', weeklyPromoBudget: 25000, fanbaseAutopost: true, ...(s.industry.automation || {}) });
  s.industry.merchStore ||= {};
  Object.assign(s.industry.merchStore, { drops: [], totalRevenue: 0, totalProfit: 0, totalUnitsSold: 0, lastWeekRevenue: 0, lastWeekUnits: 0, lastWeekChartUnits: 0, lastWeekHot100Units: 0, restockSpentThisWeek: 0, ...(s.industry.merchStore || {}) });
  s.meta.lastWrappedYear ||= s.meta.year;
  if (!s.industry.activeTour && s.industry.activeTour !== null) s.industry.activeTour = null;
  if (s.industry.activeTour) {
    const t = s.industry.activeTour;
    t.tourType ||= 'headline';
    t.region ||= 'World';
    t.merchRev ??= 0;
    t.ticketRev ??= Math.max(0, (t.grossRevenue || 0) - t.merchRev);
    t.weeklyOverhead ??= 0;
    t.venueCut ??= 0.18;
    t.canceled ??= false;
  }
  s.industry.lastTourFinishedWeek ??= -20;
  if (s.industry.labelContract) {
    const contract = s.industry.labelContract;
    contract.years ||= 3;
    contract.signedDate ||= s.meta.date;
    contract.endDate ||= getLabelContractEndDate(contract.signedDate, contract.years);
    contract.albumsDone ||= 0;
    contract.singlesDone ||= 0;
    contract.mvsDone ||= 0;
    contract.advance ??= 0;
    contract.recoupBalance ??= 0;
    contract.recoupedTotal ??= 0;
  }
  if (s.industry.ownedLabel) {
    const ownedLabel = s.industry.ownedLabel;
    ownedLabel.roster ||= [];
    ownedLabel.partnerLabelId ??= null;
    ownedLabel.roster.forEach((artist, index) => {
      artist.artistId ||= `legacy-${index}-${artist.name}`;
      artist.releases ||= [];
      artist.labelSplit ??= 45;
      artist.artistSplit ??= 100 - artist.labelSplit;
      artist.totalArtistEarnings ||= 0;
      artist.promoBudget ||= 0;
      artist.promoCadence ||= 'weekly';
      artist.promoActive ??= artist.promoBudget > 0;
      artist.autoReleaseEnabled ??= true;
      artist.nextSingleDate ||= getRosterNextAutoReleaseDate(s.meta.date, false);
      artist.nextAlbumDate ||= getRosterNextAutoReleaseDate(s.meta.date, true);
      if (artist.promoActive && !artist.promoNextPaymentDate) {
        artist.promoNextPaymentDate = getRosterPromoNextDate(s.meta.date, artist.promoCadence);
      }
    });
  }
  s.industry.radioCampaigns ||= [];
  s.industry.brands ||= [];
  s.industry.spotifyEditorialPitches ||= [];
  s.catalog.preSaves ||= [];
  s.catalog.preSaves.forEach(ps => { ps.promos ||= {}; ps.launchBoost ||= 0; });
  s.industry.management ||= {};
  const m = s.industry.management;
  m.managerId ??= null;
  m.monthKey ||= getManagementMonthKey(s.meta.date);
  m.radioPitches ||= 0; m.brandDeals ||= 0;
  m.pitchedTrackIds ||= []; m.signedBrandIds ||= [];
  m.activeBrandDeals ||= []; m.lastHiredMonth ||= null;

  s.industry.community ||= { discordMembers: 0, patreonMembers: 0, twitchStreams: 0 };
  s.industry.merchStore.drops ||= [];
  for (const key of ['totalRevenue','totalProfit','totalUnitsSold','lastWeekRevenue','lastWeekUnits','lastWeekChartUnits','lastWeekHot100Units','restockSpentThisWeek']) s.industry.merchStore[key] ??= 0;
  s.industry.pastTours ||= [];
  s.industry.tiktokClips ||= [];
  s.industry.lastWeeklyRecap ||= null;
  s.industry.incomeHistory ||= [];
  s.industry.lastRestWeek ||= 0;
  s.industry.promoPushes ||= {};
  s.industry.submittedAwards ||= {};
  s.industry.awardsWon ||= [];
  s.industry.reviews ||= [];
  s.industry.security ||= { encryption: 0, twoFA: false, vault: false, leakedTitles: [] };
  s.industry.deepWeb ||= { bots: 0, payola: 0, suspicion: 0, totalPurged: 0 };

  (s.catalog.tracks || []).forEach(t => {
    t.certs ||= [];
    t.duration ||= 195;
    t.platforms ||= { spotify: 0, youtube: 0, apple: 0, asia: 0, tidal: 0, deezer: 0, soundcloud: 0 };
    t.distributionWeeks ||= 0;
    t.genre ||= s.artist.genre || 'Pop';
    t.woc ||= 0;
    t.peakHot100 ||= null; t.lastWeekHot100 ||= null;
    t.peakG200 ||= null; t.lastWeekG200 ||= null;
    t.recurrent ||= false;
    t.isFocusSingle ??= (t.type === 'Single');
    t.calloutScore ??= clamp(Math.round((t.quality || 60) * 0.85 + 10), 25, 98);
    t.radioBurnout ??= 0;
    t.saves ??= Math.round((t.platforms.spotify || 0) * 0.08);
    t.shazams ??= Math.round((t.platforms.apple || 0) * 0.05);
    t.playlistReach ??= 0;
    t.featuredArtist ??= null;
    t.featureSplit ??= 0;
    if (t.ownsMasters === undefined) t.ownsMasters = !s.industry.labelContract;
    t.releasedUnder ||= (s.industry.labelContract ? s.industry.labelContract.name : 'Independent');
    t.mastersSold ||= false;
    t.totalRev ||= 0;
    t.ytdStreams = t.ytdStreams ?? (t.totalStreams || 0);
    if (t.contractSplit === undefined) t.contractSplit = t.ownsMasters ? 100 : (s.industry.labelContract ? s.industry.labelContract.split : 65);
  });

  (s.catalog.albums || []).forEach(a => {
    if (a.ownsMasters === undefined) a.ownsMasters = !s.industry.labelContract;
    a.releasedUnder ||= (s.industry.labelContract ? s.industry.labelContract.name : 'Independent');
    a.mastersSold ||= false;
    a.woc ||= 0;
    a.peakBB200 ||= null; a.lastWeekBB200 ||= null;
    a.weekPhysicalSales ||= 0; a.totalPhysicalSales ||= 0;
    a.deluxeAdded ??= false;
    a.cohesionScore ??= 78;
    if (a.contractSplit === undefined) a.contractSplit = a.ownsMasters ? 100 : (s.industry.labelContract ? s.industry.labelContract.split : 65);
  });

  s.industry.radioCampaigns = s.industry.radioCampaigns.filter(c => c.remainingWeeks > 0);
  ensureFullNpcCharts(s);
  return s;
}

function loadAllSlots() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[null,null,null,null]'); }
  catch { return [null, null, null, null]; }
}

function saveCurrentSlot(force = false) {
  if (currentSlot === null || !state) return;
  if (!force && state.industry.automation?.autoSave === false) return;
  const slots = loadAllSlots();
  slots[currentSlot] = { ...state, _weekAcc: weekAcc };
  try {
    writeCareerSlots(slots);
    localSaveWarningShown = false;
  } catch (err) {
    console.error('Chartline could not save this career locally:', err);
    if (!localSaveWarningShown) {
      localSaveWarningShown = true;
      showToast('The date advanced, but this change could not be saved on this device. Browser storage may be full; export a backup before closing.');
    }
  }
}

// Keep all changes to the career library on the same save path.
function writeCareerSlots(slots) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slots));
  if (window.ChartlineCloud) window.ChartlineCloud.localChanged();
}

function replaceCareerLibrary(slots) {
  writeCareerSlots(slots);
  currentSlot = null;
  state = null;
  weekAcc = null;
  openLauncher();
}

// ============================================================
// UTILITIES
// ============================================================
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const rand = (min, max) => Math.random() * (max - min) + min;
const uid = (prefix) => prefix + Date.now() + Math.random().toString(16).slice(2, 6);
const fmtInt = (n) => Math.round(n || 0).toLocaleString('en-US');
const fmtMoney = (n) => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n || 0)).toLocaleString('en-US');

function fbImg(url, ch) {
  return url ? `<img src="${esc(url)}" data-fb="${esc(ch)}" onerror="this.parentElement.textContent=this.dataset.fb">` : esc(ch);
}

function fmtDur(secs) {
  const s = Math.max(60, Math.round(secs || 195));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function fmtCompact(n) {
  const v = Number(n || 0);
  if (v >= 1e9) return (v / 1e9).toFixed(2) + 'B';
  if (v >= 1e6) return (v / 1e6).toFixed(2) + 'M';
  if (v >= 1e3) return (v / 1e3).toFixed(1) + 'K';
  return String(Math.round(v));
}

function fmtDateStr(iso) {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function getFridayForYear(year) {
  const d = new Date(year, 0, 1, 12, 0, 0);
  while (d.getDay() !== 5) d.setDate(d.getDate() + 1);
  return d.toISOString();
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(window.__tTimer);
  window.__tTimer = setTimeout(() => { el.style.display = 'none'; }, 3500);
}

function openModal(html) {
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modalBackdrop').classList.add('open');
}
function closeModal() { document.getElementById('modalBackdrop').classList.remove('open'); }

async function fetchJsonWithTimeout(url, ms = 5000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } finally { clearTimeout(timer); }
}

async function fetchSpotifyLink(rawUrl) {
  const m = String(rawUrl || '').match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album)\/([A-Za-z0-9]+)/i);
  if (!m) throw new Error('Paste a valid open.spotify.com track or album link.');
  const clean = `https://open.spotify.com/${m[1].toLowerCase()}/${m[2]}`;
  const spOembed = `https://open.spotify.com/oembed?url=${encodeURIComponent(clean)}`;
  const sources = [spOembed, `https://noembed.com/embed?url=${encodeURIComponent(clean)}`, `https://api.allorigins.win/raw?url=${encodeURIComponent(spOembed)}`];
  for (const url of sources) {
    try {
      const data = await fetchJsonWithTimeout(url, 5000);
      if (data && !data.error && data.title) return { title: data.title.trim(), coverUrl: data.thumbnail_url || '' };
    } catch {}
  }
  throw new Error('Could not reach Spotify metadata. Try pasting the cover URL manually.');
}

async function importSpotifyToStudio() {
  const inp = document.getElementById('spStudioLink');
  if (!inp) return;
  try {
    showToast('Fetching Spotify info...');
    const info = await fetchSpotifyLink(inp.value);
    studioState.title = info.title;
    const titleEl = document.getElementById('trkTitleInput');
    if (titleEl) titleEl.value = info.title;
    studioState.pendingCoverUrl = info.coverUrl;
    const prev = document.getElementById('spStudioPreview');
    if (prev) prev.innerHTML = info.coverUrl ? `<img src="${esc(info.coverUrl)}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;">` : '';
    showToast(info.coverUrl ? `✅ Imported "${info.title}" + cover art!` : `✅ Imported "${info.title}".`);
  } catch (err) { showToast(err.message); }
}

async function importSpotifyToRelease() {
  const inp = document.getElementById('spReleaseLink');
  if (!inp) return;
  try {
    showToast('Fetching Spotify info...');
    const info = await fetchSpotifyLink(inp.value);
    const covEl = document.getElementById('relCoverUrl');
    const albEl = document.getElementById('relAlbTitle');
    if (covEl && info.coverUrl) covEl.value = info.coverUrl;
    if (albEl && !albEl.value.trim()) albEl.value = info.title;
    showToast(info.coverUrl ? `✅ Imported "${info.title}" + cover art!` : `✅ Imported "${info.title}".`);
  } catch (err) { showToast(err.message); }
}

function applyTheme(themeId) {
  const t = THEMES.find(x => x.id === themeId) || THEMES[0];
  document.documentElement.style.setProperty('--accent', t.hex);
  document.documentElement.style.setProperty('--accent-fg', t.fg);
  document.documentElement.style.setProperty('--accent-soft', t.hex + '24');
}

function playTrack(trackId, appName) {
  const t = trackId ? state.catalog.tracks.find(x => x.id === trackId) : state.catalog.tracks[0];
  if (!t) return showToast('No tracks released yet — visit the Studio first!');
  playingTrackId = t.id;
  showToast('▶ Playing "' + t.title + '" on ' + appName);
  renderAll();
}

function playAlbum(albumId, appName) {
  const t = state.catalog.tracks.find(x => x.albumId === albumId);
  playTrack(t ? t.id : '', appName);
}

function shuffleArtist(appName) {
  if (!state.catalog.tracks.length) return showToast('No tracks released yet!');
  const pick = state.catalog.tracks[Math.floor(Math.random() * state.catalog.tracks.length)];
  playingTrackId = pick.id;
  showToast('🔀 Shuffling "' + pick.title + '" on ' + appName);
  renderAll();
}

function toggleLikeTrack(trackId, ev) {
  if (ev) ev.stopPropagation();
  const t = state.catalog.tracks.find(x => x.id === trackId);
  if (!t) return;
  t.liked = !t.liked;
  saveCurrentSlot(); renderAll();
}

// ============================================================
// LAUNCHER & SAVE SLOTS
// ============================================================
function openLauncher() {
  saveCurrentSlot();
  document.getElementById('shellView').classList.remove('active');
  document.getElementById('launcherView').style.display = 'flex';
  renderLauncher();
}

function renderLauncher() {
  const slots = loadAllSlots();
  document.getElementById('slotsGrid').innerHTML = slots.map((s, idx) => {
    if (!s) {
      return `
        <div class="slot-card">
          <div>
            <div class="muted mono" style="font-size:0.72rem;">SLOT ${idx + 1} · EMPTY</div>
            <h3 style="margin-top:6px;">New Music Career</h3>
            <p class="muted" style="font-size:0.84rem; margin-top:4px;">Start a solo era with custom photo, Billboard 2026 charts, touring, and label/brand empires.</p>
          </div>
          <button class="btn" onclick="openNewCareerModal(${idx})">+ Create In Slot ${idx + 1}</button>
        </div>
      `;
    }
    return `
      <div class="slot-card filled">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="badge badge-accent">SLOT ${idx + 1} · ${esc(s.meta.difficulty)}</span>
            <span class="muted mono" style="font-size:0.74rem;">${fmtDateStr(s.meta.date)}</span>
          </div>
          <div style="display:flex; align-items:center; gap:12px; margin-top:14px;">
            <div class="avatar">${fbImg(s.artist.photoUrl, s.artist.name[0])}</div>
            <div>
              <h3>${esc(s.artist.name)}</h3>
              <div class="muted" style="font-size:0.82rem;">${esc(s.artist.genre)} · ${fmtCompact(s.artist.monthlyListeners)} listeners</div>
            </div>
          </div>
          <div style="display:flex; gap:16px; margin-top:14px;" class="mono">
            <div><div class="muted" style="font-size:0.68rem;">BALANCE</div><strong style="color:var(--green);">${fmtMoney(s.artist.cash)}</strong></div>
            <div><div class="muted" style="font-size:0.68rem;">POPULARITY</div><strong>${s.artist.popularity}/100</strong></div>
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn" style="flex:1;" onclick="loadSlot(${idx})">Load Career</button>
          <button class="btn btn-ghost btn-sm" onclick="openNewCareerModal(${idx})">Overwrite</button>
          <button class="btn btn-danger btn-sm" onclick="deleteSlot(${idx})">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function deleteSlot(idx) {
  if (!confirm(`Delete career in slot ${idx + 1}? This cannot be undone.`)) return;
  const slots = loadAllSlots();
  slots[idx] = null;
  writeCareerSlots(slots);
  renderLauncher();
}

function openNewCareerModal(slotIdx) {
  openModal(`
    <h2 style="margin-bottom:4px;">Launch New Career (Slot ${slotIdx + 1})</h2>
    <p class="muted" style="font-size:0.84rem; margin-bottom:18px;">Customize your artist identity and starting era.</p>
    <div class="grid-2" style="gap:12px; margin-bottom:12px;">
      <div><label>Stage Name</label><input id="ncName" value="Nova Vance" /></div>
      <div><label>Fandom Name</label><input id="ncFandom" value="Novas" /></div>
    </div>
    <div style="margin-bottom:12px;"><label>Artist Photo URL (Optional)</label><input id="ncPhoto" placeholder="https://... (leave blank for avatar)" /></div>
    <div class="grid-2" style="gap:12px; margin-bottom:12px;">
      <div>
        <label>Primary Genre</label>
        <select id="ncGenre"><option>Pop</option><option>Hip-Hop/Rap</option><option>R&B</option><option>Indie/Alt</option><option>Latin</option><option>K-Pop</option><option>Country</option></select>
      </div>
      <div><label>Starting Year</label><input id="ncYear" type="number" min="2005" max="2030" value="2027" /></div>
    </div>
    <div class="grid-2" style="gap:12px; margin-bottom:18px;">
      <div>
        <label>Origin Story</label>
        <select id="ncOrigin">
          <option value="underground">Underground ($5K · 500 Fans)</option>
          <option value="viral">Viral Hit ($20K · 35K Fans)</option>
          <option value="industry">Industry Backed ($100K · 140K Fans)</option>
          <option value="comeback">Comeback Icon ($250K · 350K Fans)</option>
        </select>
      </div>
      <div>
        <label>Difficulty</label>
        <select id="ncDiff">
          <option value="Realistic">Realistic</option>
          <option value="Easy">Easy</option>
          <option value="Sandbox">Sandbox (Unlimited Energy + $5M)</option>
        </select>
      </div>
    </div>
    <div style="display:flex; gap:10px; justify-content:flex-end;">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="createCareer(${slotIdx})">Start Career →</button>
    </div>
  `);
}

function createCareer(slotIdx) {
  const name = document.getElementById('ncName').value.trim() || 'Nova Vance';
  const fandom = document.getElementById('ncFandom').value.trim() || 'Fans';
  const photoUrl = document.getElementById('ncPhoto').value.trim();
  const genre = document.getElementById('ncGenre').value;
  const year = clamp(parseInt(document.getElementById('ncYear').value, 10) || 2027, 2000, 2035);
  const origin = document.getElementById('ncOrigin').value;
  const difficulty = document.getElementById('ncDiff').value;

  const origins = {
    underground: { cash: 5000, fans: 500, listeners: 1500, pop: 6, hype: 15, prestige: 10 },
    viral: { cash: 20000, fans: 35000, listeners: 120000, pop: 24, hype: 42, prestige: 22 },
    industry: { cash: 100000, fans: 140000, listeners: 450000, pop: 38, hype: 52, prestige: 35 },
    comeback: { cash: 250000, fans: 350000, listeners: 1200000, pop: 48, hype: 60, prestige: 62 }
  };
  const o = origins[origin];
  const isSandbox = difficulty === 'Sandbox';
  const startIso = getFridayForYear(year);

  state = {
    meta: {
      date: startIso, week: 1, year, difficulty, theme: 'gold', quickStep: 'week',
      lastDayRev: 0, eraName: 'Debut Era', hiatusMultiplier: 1,
      wrappedArchive: [], lastWrappedYear: year
    },
    artist: {
      name, fandom, photoUrl, genre, origin,
      cash: isSandbox ? 5000000 : o.cash, energy: 100,
      popularity: o.pop, hype: o.hype, prestige: o.prestige, reputation: 55,
      monthlyListeners: o.listeners, fans: o.fans,
      skills: { vocals: isSandbox ? 80 : 18, songwriting: isSandbox ? 80 : 18, charisma: isSandbox ? 80 : 18 },
      regions: {
        'North America': Math.round(o.pop * 0.9), 'Europe': Math.round(o.pop * 0.75),
        'Latin America': Math.round(o.pop * 0.6), 'Asia': Math.round(o.pop * 0.55), 'Oceania': Math.round(o.pop * 0.45)
      }
    },
    catalog: { unreleased: [], tracks: [], albums: [], preSaves: [] },
    industry: {
      videos: [], tiktokClips: [], socialCooldowns: {},
      community: { discordMembers: 0, patreonMembers: 0, twitchStreams: 0 },
      merchStore: { drops: [], totalRevenue: 0, totalProfit: 0, totalUnitsSold: 0, lastWeekRevenue: 0, lastWeekUnits: 0, lastWeekChartUnits: 0, lastWeekHot100Units: 0 },
      automation: { autoSave: true, releasePlanner: true, labelAutopilot: true, autoRestockMerch: false, merchRestockThreshold: 500, merchRestockQty: 5000, merchRestockBudget: 25000, promoAutopilot: false, weeklyPromoTrackId: '', weeklyPromoBudget: 25000, fanbaseAutopost: true },
      brands: [], spotifyEditorialPitches: [],
      feed: [{ handle: '@PopBase', name: 'Pop Base', date: startIso, text: `NEW ERA: ${name} officially enters the ${genre} landscape. All eyes are on their upcoming debut.`, likes: Math.round(o.fans * 0.1) + 120 }],
      careerLog: [{ title: 'Career Launched', date: startIso, desc: `${name} debuted in ${year} (${genre} · ${origin}).` }],
      labelContract: null, ownedLabel: null, activeTour: null, pastTours: [], lastTourFinishedWeek: -20,
      reviews: [], awardsWon: [], submittedAwards: {}, lastRestWeek: 0, lastWeeklyRecap: null,
      incomeHistory: [],
      security: { encryption: 0, twoFA: false, vault: false, leakedTitles: [] },
      deepWeb: { bots: 0, payola: 0, suspicion: 0, totalPurged: 0 }, promoPushes: {},
      radioCampaigns: [],
      management: {
        managerId: null, monthKey: getManagementMonthKey(startIso), radioPitches: 0,
        brandDeals: 0, pitchedTrackIds: [], signedBrandIds: [], activeBrandDeals: [], lastHiredMonth: null
      },
      npcTracks: NPC_SEED_TRACKS.map((t, i) => ({
        id: 'npc_' + i, title: t[0], artist: t[1], pts: t[2], trend: rand(0.95, 1.03),
        lastWeek: i + 1, peak: i + 1, gLastWeek: i + 1, gPeak: i + 1, woc: Math.floor(rand(2, 16)),
        streams: t[2] * 1400, ytdStreams: t[2] * 1400, sales: Math.round(t[2] * 0.2), radio: Math.round(t[2] * 0.18), mv: Math.round(t[2] * 0.12),
        isHoliday: t[0].includes('Christmas')
      })),
      npcAlbums: NPC_SEED_ALBUMS.map((a, i) => ({
        id: 'npca_' + i, title: a[0], artist: a[1], units: a[2],
        lastWeek: i + 1, peak: i + 1, woc: Math.floor(rand(2, 12))
      })),
      npcRosterVersion: 2,
      hot100: [], bb200: [], global200: [], artist100: []
    }
  };

  ensureFullNpcCharts(state);
  currentSlot = slotIdx;
  studioState.genre = genre;
  studioState.title = ''; studioState.batchText = ''; studioState.pendingCoverUrl = ''; studioState.featureId = 'none';
  chartSubTab = 'official'; chartBoard = 'hot100'; expandedChartKey = null; catalogFilter = 'all'; appsFilter = 'all'; spDiscoFilter = 'all';
  playingTrackId = null;
  resetWeekAcc();
  computeAllCharts(true);
  saveCurrentSlot();
  closeModal();
  enterShell();
}

function loadSlot(idx) {
  const slots = loadAllSlots();
  if (!slots[idx]) return;
  state = migrateState(slots[idx]);
  currentSlot = idx;
  studioState.genre = state.artist.genre;
  studioState.title = ''; studioState.batchText = ''; studioState.pendingCoverUrl = ''; studioState.featureId = 'none';
  chartSubTab = 'official'; chartBoard = 'hot100'; expandedChartKey = null; catalogFilter = 'all'; appsFilter = 'all'; spDiscoFilter = 'all';
  playingTrackId = null;
  weekAcc = state._weekAcc || null;
  delete state._weekAcc;
  normalizeWeekAcc();
  if (state.industry.hot100.length < Math.min(100, state.industry.npcTracks.length) || state.industry.artist100.length === 0) {
    computeAllCharts(true);
  }
  enterShell();
}

function enterShell() {
  applyTheme(state.meta.theme);
  document.getElementById('launcherView').style.display = 'none';
  document.getElementById('shellView').classList.add('active');
  activeAppId = null;
  setTab('home');
}

function triggerImportSave() { document.getElementById('importFileInput').click(); }
function handleImportSave(e) {
  const file = e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const parsed = migrateState(JSON.parse(r.result));
      const slots = loadAllSlots();
      let target = slots.findIndex(x => !x);
      if (target === -1) {
        const pick = parseInt(prompt('All 4 save slots are full. Enter slot number (1–4) to overwrite:', '1'), 10);
        if (!pick || pick < 1 || pick > 4) { e.target.value = ''; return; }
        target = pick - 1;
      }
      slots[target] = parsed;
      writeCareerSlots(slots);
      renderLauncher();
      showToast(`Imported into Slot ${target + 1}!`);
    } catch { showToast('Invalid JSON save file.'); }
    e.target.value = '';
  };
  r.readAsText(file);
}

function exportCurrentSave() {
  const blob = new Blob([JSON.stringify({ ...state, _weekAcc: weekAcc }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${state.artist.name.replace(/\s+/g, '_')}_chartline.json`;
  a.click();
}


