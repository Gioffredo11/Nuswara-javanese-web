import { useMemo } from 'react';
import { tempatSakralArticles } from '@/data/tempatSakralArticles';
import { kulinerArticles } from '@/data/kulinerArticles';
import { tokohArticles } from '@/data/tokohArticles';
import { sejarahArticles } from '@/data/sejarahArticles';
import charactersRaw from '../../prisma/seed-data/characters.json';
import { getTarotImagePath } from '@/components/ui/WayangVectors';

export type SearchCategory = 'sakral' | 'kuliner' | 'tokoh' | 'sejarah' | 'wayang';

export interface SmartSearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: SearchCategory;
  categoryLabel: string;
  href: string;
  image?: string;
  city?: string;
  facts: string[];
  semanticTags: string[];
  searchText: string;
}

export interface SmartSearchResult {
  item: SmartSearchItem;
  score: number;
  matchReason?: string;
}

interface RawCharacterSeed {
  slug: string;
  name: string;
  javaneseName?: string;
  title?: string;
  categorySlug: string;
  shortDescription: string;
  personality?: string[];
  uniqueFacts?: string;
  storySummary?: string;
  traitTags?: string[];
  kingdom?: string;
}

const WAYANG_CATEGORY_NAMES: Record<string, string> = {
  pandawa: 'Pandawa',
  kurawa: 'Kurawa',
  punokawan: 'Punokawan',
  'kesatria-dewa': 'Ksatria & Pahlawan',
  ksatria: 'Ksatria & Pahlawan',
};

/**
 * Curated descriptive clues so natural-language queries ("lupa nama, hanya ingat ciri-cirinya")
 * resolve cleanly even when the user does not use exact archival terminology.
 */
const ITEM_SEMANTIC_CLUES: Record<string, string[]> = {
  // Tempat Sakral
  'sakral-candi-borobudur': [
    'stupa batu andesit raksasa candi buddha terbesar di dunia magelang',
    'monumen terkenal relief karmawibhangga tiga tingkatan kamadhatu rupadhatu arupadhatu',
    'dinasti syailendra unesco waisak matahari terbit stupa lonceng',
  ],
  'sakral-dataran-tinggi-dieng': [
    'candi hindu tertua di atas awan dingin berkabut kabut tinggi wonosobo banjarnegara',
    'kompleks candi arjuna kawah sikidang kawah belerang telaga warna pegunungan sejuk',
    'negeri di atas awan dataran tinggi vulkanik dingin sekali',
  ],
  'sakral-candi-cetho': [
    'candi tinggi di lereng gunung lawu karanganyar berkabut gapura gerbang mirip bali',
    'punden berundak teras batu majapahit akhir menyatu dengan alam kabut sejuk',
  ],
  'sakral-candi-sukuh': [
    'candi mirip piramida suku maya aztec trapesium datar di lereng lawu karanganyar',
    'candi unik bentuk piramida terpancung relief ruwatan garuda bima',
  ],
  'sakral-masjid-agung-demak': [
    'masjid tua bersejarah peninggalan wali songo raden patah atap tumpang tiga kayu jati',
    'tiang utama saka tatal serpihan kayu buatan sunan kalijaga masjid kuno di demak',
  ],
  'sakral-candi-gedong-songo': [
    'sembilan candi tersebar di lereng gunung ungaran kabupaten semarang berkabut',
    'wisata candi pegunungan sejuk pemandian air panas belerang naik kuda',
  ],

  // Kuliner
  'kuliner-lumpia-semarang': [
    'makanan gulung kulit tipis renyah isi rebung muda telur udang ayam semarang',
    'camilan akulturasi tionghoa jawa dimakan pakai daun bawang dan saus kental manis',
  ],
  'kuliner-nasi-liwet-solo': [
    'nasi gurih dimasak santan lauk ayam suwir opor telur pindang labu siam areh kental',
    'makanan khas solo surakarta disajikan di atas daun pisang pincuk pincukan lesehan',
  ],
  'kuliner-tempe-mendoan-banyumas': [
    'gorengan tempe diiris tipis lebar digoreng setengah matang lembek tepung daun bawang',
    'makanan gurih hangat khas purwokerto banyumas dimakan dengan sambal kecap cabai rawit',
  ],
  'kuliner-soto-kudus': [
    'soto kuah bening gurih disajikan di mangkuk kecil pakai daging kerbau atau ayam',
    'kuliner toleransi tidak memakai daging sapi ajaran sunan kudus kota kudus',
  ],
  'kuliner-dawet-ayu-banjarnegara': [
    'minuman dingin manis es cendol hijau daun pandan kuah santan gula jawa aren merah',
    'minuman segar pelepas dahaga khas banjarnegara gerobak tokoh punokawan',
  ],
  'kuliner-sate-kere-solo': [
    'sate unik dari tempe gembus ampas tahu dan jeroan sapi dibakar dengan bumbu kacang',
    'makanan wong cilik masyarakat kecil tradisional khas solo surakarta',
  ],
  'kuliner-garang-asem-kudus': [
    'ayam kuah santan dibungkus daun pisang dikukus rasa asam segar belimbing wuluh pedas cabai',
    'masakan berkuah segar gurih bungkus daun pisang khas kudus pekalongan',
  ],

  // Tokoh
  'tokoh-ra-kartini': [
    'pahlawan wanita perempuan pelopor emansipasi pendidikan menulis surat habis gelap terbitlah terang',
    'tokoh wanita berjilbab atau berkonde dari jepara rembang hari kartini 21 april',
  ],
  'tokoh-pangeran-diponegoro': [
    'pahlawan berkuda memakai sorban jubah putih keris memimpin perang jawa melawan belanda',
    'perang terbesar 1825 1830 ontowiryo guwa selarong',
  ],
  'tokoh-ki-hadjar-dewantara': [
    'bapak pendidikan nasional pendiri taman siswa semboyan ing ngarso sung tulodo tut wuri handayani',
    'suwardi suryoningrat hari pendidikan nasional 2 mei',
  ],
  'tokoh-jenderal-soedirman': [
    'panglima besar tni jenderal kurus sakit paru memimpin perang gerilya ditandu masuk hutan',
    'pahlawan militer dengan mantel panjang ikat kepala blangkon ditandu prajurit',
  ],
  'tokoh-kh-ahmad-dahlan': [
    'tokoh ulama kiai pendiri organisasi muhammadiyah di kauman yogyakarta pembaharu islam pendidikan',
    'muhammad darwis sekolah modern rumah sakit pku gerakan sosial kemanusiaan',
  ],
  'tokoh-nyi-ageng-serang': [
    'pahlawan perempuan panglima perang wanita sepuh memakai daun lumbu kelambu untuk menyamar perang',
    'pejuang wanita keturunan sunan kalijaga ikut perang jawa membantu diponegoro',
  ],

  // Sejarah
  'sejarah-era-keagungan-candi': [
    'zaman kerajaan mataram kuno dinasti syailendra sanjaya membangun borobudur prambanan abad 8',
  ],
  'sejarah-akulturasi-wayang-kulit': [
    'zaman kesultanan islam demak walisongo menyebarkan agama lewat wayang kulit gamelan macapat',
  ],
  'sejarah-ksatria-modern': [
    'zaman pergerakan kemerdekaan literasi pendidikan melawan penjajah abad 19 20',
  ],

  // Wayang
  'wayang-gatotkaca': [
    'wayang yang bisa terbang di langit otot kawat tulang besi ksatria pringgandani anak bima',
    'superhero jawa kotang antakusuma gugur di perang baratayuda',
  ],
  'wayang-arjuna': [
    'ksatria panah tampan rupawan pandawa tengah fokus tinggi pertapa janaka permadi',
  ],
  'wayang-bima': [
    'raksasa besar gagah kuat berkuku panjang pancanaka berbicara tegas blak-blakan ngoko werkudara',
  ],
  'wayang-yudhistira': [
    'raja bijaksana berdarah putih tidak pernah berbohong jujur sabar sulung pandawa puntadewa',
  ],
  'wayang-nakula': [
    'ksatria kembar pandawa ahli kuda dan logistik rapi cermat',
  ],
  'wayang-sadewa': [
    'bungsu pandawa saudara kembar nakula ahli meramal bintang astrologi firasat masa depan',
  ],
  'wayang-srikandi': [
    'wayang prajurit perempuan wanita tangguh jago memanah maju perang membela pandawa',
  ],
  'wayang-semar': [
    'wayang bertubuh gemuk buncit berkuncung putih dewa turun ke bumi jadi abdi rakyat bisa senyum dan menangis',
    'pemimpin punokawan bijaksana pamomong ksatria',
  ],
  'wayang-gareng': [
    'punokawan bertubuh kecil kaki pincang tangan bengkok ceko mata juling anak sulung semar',
  ],
  'wayang-petruk': [
    'punokawan berbadan tinggi jangkung kurus hidung panjang sangat lucu jenaka kanthong bolong suka sedekah',
  ],
  'wayang-bagong': [
    'punokawan gemuk pendek bermata lebar bulat mulut lebar suka bercanda dan mengkritik penguasa dari bayangan semar',
  ],
  'wayang-duryodana': [
    'raja astina pemimpin seratus kurawa bersenjata gada ambisius musuh pandawa',
  ],
  'wayang-karna': [
    'ksatria anak dewa surya sangat dermawan tidak pernah menolak sedekah saudara tertua pandawa memihak kurawa',
  ],
};

const STOPWORDS = new Set([
  'yang', 'di', 'ke', 'dari', 'dan', 'atau', 'untuk', 'pada', 'dengan', 'adalah',
  'itu', 'ini', 'ada', 'punya', 'sebuah', 'suatu', 'oleh', 'sebagai', 'dalam',
  'apa', 'siapa', 'mana', 'dimana', 'kapan', 'bagaimana', 'kenapa', 'mengapa',
  'namanya', 'nama', 'lupa', 'ingat', 'ingatnya', 'cari', 'carikan', 'tolong',
  'kasih', 'tahu', 'tentang', 'soal', 'yg', 'dg', 'dgn', 'nya', 'kah', 'lah',
  'kayak', 'mirip', 'seperti', 'semacam', 'jenis', 'biasa', 'biasanya', 'sering',
  'terkenal', 'banget', 'sekali', 'sangat', 'paling', 'cuma', 'hanya', 'sama',
  'bikin', 'buat', 'pakai', 'pake', 'jadi', 'bisa', 'ada', 'orang', 'sesuatu',
]);

const INTENT_KEYWORDS: Record<SearchCategory, string[]> = {
  sakral: ['tempat', 'wisata', 'candi', 'kuil', 'masjid', 'situs', 'gunung', 'kawah', 'awan', 'dingin', 'sejuk', 'piramida', 'stupa', 'monumen', 'bangunan', 'makam', 'dieng', 'lawu'],
  kuliner: ['makan', 'makanan', 'kuliner', 'jajanan', 'kudapan', 'hidangan', 'masakan', 'gorengan', 'minum', 'minuman', 'es', 'sate', 'soto', 'nasi', 'tempe', 'ayam', 'lumpia', 'dawet', 'rasa', 'enak', 'gurih', 'manis', 'pedas', 'asam', 'kuah', 'bumbu', 'makan'],
  tokoh: ['tokoh', 'pahlawan', 'pejuang', 'nasional', 'belanda', 'perang', 'ulama', 'kiai', 'kyai', 'jenderal', 'bapak', 'ibu', 'pelopor', 'pendiri', 'surat', 'tandu'],
  wayang: ['wayang', 'tokoh wayang', 'ksatria', 'satria', 'pandawa', 'kurawa', 'punokawan', 'panah', 'gada', 'terbang', 'otot', 'raksasa', 'hidung', 'gemuk', 'kuncung', 'kembar', 'ramal'],
  sejarah: ['sejarah', 'zaman', 'era', 'abad', 'kerajaan', 'dinasti', 'kesultanan', 'walisongo', 'pergerakan'],
};

const SYNONYM_MAP: Record<string, string[]> = {
  piramida: ['trapesium', 'terpancung', 'maya', 'aztec', 'sukuh', 'berundak'],
  pyramid: ['piramida', 'trapesium', 'maya', 'aztec', 'sukuh'],
  dingin: ['sejuk', 'awan', 'kabut', 'mdpl', 'pegunungan', 'vulkanik', 'dieng', 'gedong', 'cetho'],
  sejuk: ['dingin', 'kabut', 'awan', 'mdpl', 'pegunungan', 'lereng'],
  awan: ['tinggi', 'kabut', 'dieng', 'mdpl', 'pegunungan', 'gunung'],
  kawah: ['belerang', 'vulkanik', 'dieng', 'panas'],
  gorila: ['kera', 'raksasa'],
  gorengan: ['goreng', 'tepung', 'renyah', 'mendoan', 'lumpia'],
  lembek: ['setengah', 'matang', 'basah', 'mendoan'],
  tipis: ['mendoan', 'rebung', 'kulit', 'lumpia'],
  rebung: ['bambu', 'muda', 'lumpia'],
  kerbau: ['soto', 'kudus', 'sapi', 'toleransi'],
  ampas: ['gembus', 'tahu', 'kere', 'sate'],
  gembus: ['ampas', 'tahu', 'kere', 'sate'],
  cendol: ['dawet', 'pandan', 'santan', 'gula'],
  santan: ['gurih', 'liwet', 'garang', 'dawet'],
  asem: ['asam', 'garang', 'belimbing', 'wuluh'],
  kayu: ['jati', 'tatal', 'tiang', 'saka', 'masjid', 'demak'],
  terbang: ['angkasa', 'langit', 'otot', 'kawat', 'gatotkaca'],
  superhero: ['gatotkaca', 'kawat', 'terbang', 'baja'],
  raksasa: ['besar', 'perkasa', 'bima', 'werkudara'],
  hidung: ['panjang', 'jangkung', 'petruk'],
  panjang: ['jangkung', 'hidung', 'petruk', 'kuku'],
  gemuk: ['buncit', 'kuncung', 'semar', 'bagong'],
  lucu: ['humor', 'humoris', 'jenaka', 'punokawan', 'petruk', 'semar', 'bagong', 'gareng'],
  perempuan: ['wanita', 'emansipasi', 'kartini', 'serang', 'srikandi'],
  wanita: ['perempuan', 'emansipasi', 'kartini', 'serang', 'srikandi'],
  memanah: ['panah', 'busur', 'arjuna', 'srikandi', 'karna'],
  panah: ['memanah', 'pasopati', 'arjuna', 'srikandi', 'karna'],
  pendidikan: ['sekolah', 'literasi', 'guru', 'pelajar', 'kartini', 'dewantara', 'taman'],
  tandu: ['sakit', 'gerilya', 'soedirman'],
  berkuda: ['kuda', 'diponegoro', 'nakula', 'gedong'],
  kuda: ['berkuda', 'diponegoro', 'nakula', 'ungaran'],
  surat: ['tulisan', 'pena', 'gelap', 'terang', 'kartini'],
  pincang: ['ceko', 'waspada', 'gareng'],
};

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stemIndonesian(word: string): string {
  if (word.length < 6) return word;
  let w = word;
  w = w.replace(/^(meng|meny|mem|men|me|peng|peny|pem|pen|ber|ter|per|ke|se|di)/, '');
  if (w.length >= 5) {
    w = w.replace(/(nya|kan|lah|pun)$/, '');
  }
  return w.length >= 3 ? w : word;
}

function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[b.length];
}

function splitFacts(...blocks: Array<string | undefined>): string[] {
  const out: string[] = [];
  for (const b of blocks) {
    if (!b) continue;
    const parts = b
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 16);
    out.push(...parts);
  }
  return out;
}

/**
 * Builds the unified semantic search knowledge base from static cultural datasets.
 */
export function buildSmartSearchIndex(): SmartSearchItem[] {
    const items: SmartSearchItem[] = [];

    // 1. Tempat Sakral & Candi Jawa Tengah
    tempatSakralArticles.forEach((art) => {
      const id = `sakral-${art.slug}`;
      const semanticTags = ITEM_SEMANTIC_CLUES[id] || [];
      const facts = [
        ...splitFacts(
          art.shortSummary,
          art.sacredArchitecture?.symbolism,
          ...(art.sacredArchitecture?.features || []),
          ...(art.keyTakeaways || []),
          art.philosophicalMeaning?.quote,
        ),
        art.locationDetails?.elevation ? `Berada di ketinggian ${art.locationDetails.elevation}, ${art.locationDetails.address}.` : '',
        art.locationDetails?.builtBy ? `Dibangun oleh ${art.locationDetails.builtBy}.` : '',
      ].filter(Boolean);

      const narrativeText = (art.spiritualAndHistoricalNarrative || [])
        .map((n) => `${n.title} ${n.content.join(' ')}`)
        .join(' ');

      const raw = [
        art.name,
        art.javaneseName,
        art.city,
        art.region,
        art.categoryLabel,
        art.spiritualTheme,
        art.shortSummary,
        art.leadParagraph,
        (art.highlights || []).join(' '),
        art.sacredArchitecture?.symbolism,
        (art.sacredArchitecture?.features || []).join(' '),
        (art.sacredArchitecture?.sacredRelicsOrArtifacts || []).join(' '),
        art.locationDetails?.address,
        art.locationDetails?.builtBy,
        art.locationDetails?.elevation,
        art.philosophicalMeaning?.quote,
        (art.keyTakeaways || []).join(' '),
        narrativeText,
        ...semanticTags,
      ]
        .filter(Boolean)
        .join(' ');

      items.push({
        id,
        title: art.name,
        subtitle: `${art.city} • ${art.categoryLabel}`,
        category: 'sakral',
        categoryLabel: 'Tempat Sakral',
        href: `/tempat-sakral/${art.slug}`,
        image: art.heroImage,
        city: art.city,
        facts,
        semanticTags,
        searchText: normalizeText(raw),
      });
    });

    // 2. Kuliner Warisan Jawa Tengah
    kulinerArticles.forEach((art) => {
      const id = `kuliner-${art.slug}`;
      const semanticTags = ITEM_SEMANTIC_CLUES[id] || [];
      const facts = splitFacts(
        art.shortSummary,
        art.ingredientsAndSpices?.processNote,
        art.tastingEtiquette?.servingStyle,
        art.tastingEtiquette?.traditionalPairing,
        ...(art.keyTakeaways || []),
        art.philosophicalMeaning?.quote,
      );

      const raw = [
        art.name,
        art.javaneseName,
        art.city,
        art.region,
        art.categoryLabel,
        art.culturalTheme,
        art.shortSummary,
        art.leadParagraph,
        (art.flavorProfile || []).join(' '),
        (art.ingredientsAndSpices?.mainIngredients || []).join(' '),
        (art.ingredientsAndSpices?.secretSpices || []).join(' '),
        art.ingredientsAndSpices?.processNote,
        art.tastingEtiquette?.servingStyle,
        art.tastingEtiquette?.traditionalPairing,
        (art.keyTakeaways || []).join(' '),
        (art.historyAndOrigin || []).map((h) => `${h.title} ${h.content.join(' ')}`).join(' '),
        ...semanticTags,
      ]
        .filter(Boolean)
        .join(' ');

      items.push({
        id,
        title: art.name,
        subtitle: `${art.city} • ${art.categoryLabel}`,
        category: 'kuliner',
        categoryLabel: 'Kuliner',
        href: `/kuliner/${art.slug}`,
        image: art.heroImage,
        city: art.city,
        facts,
        semanticTags,
        searchText: normalizeText(raw),
      });
    });

    // 3. Tokoh & Pahlawan Jawa
    tokohArticles.forEach((art) => {
      const id = `tokoh-${art.slug}`;
      const semanticTags = ITEM_SEMANTIC_CLUES[id] || [];
      const facts = splitFacts(
        art.summary,
        art.quote,
        art.personalData?.falsafahHidup,
        art.personalData?.senjataAtauAtribut,
        ...(art.keyLegacies || []),
        ...(art.funFacts || []),
      );

      const raw = [
        art.name,
        art.fullName,
        art.honorificTitle,
        art.originCity,
        art.category,
        art.badgeLabel,
        art.summary,
        art.quote,
        art.personalData?.tempatLahir,
        art.personalData?.gelarPahlawan,
        art.personalData?.falsafahHidup,
        art.personalData?.senjataAtauAtribut,
        (art.keyLegacies || []).join(' '),
        (art.funFacts || []).join(' '),
        (art.sections || []).map((s) => `${s.title} ${s.content.join(' ')}`).join(' '),
        ...semanticTags,
      ]
        .filter(Boolean)
        .join(' ');

      items.push({
        id,
        title: art.name,
        subtitle: `${art.originCity} • ${art.badgeLabel}`,
        category: 'tokoh',
        categoryLabel: 'Tokoh',
        href: `/tokoh/${art.slug}`,
        image: art.photoUrl,
        city: art.originCity,
        facts,
        semanticTags,
        searchText: normalizeText(raw),
      });
    });

    // 4. Sejarah Jawa Tengah
    sejarahArticles.forEach((art) => {
      const id = `sejarah-${art.slug}`;
      const semanticTags = ITEM_SEMANTIC_CLUES[id] || [];
      const facts = splitFacts(
        art.shortSummary,
        art.leadParagraph,
        ...(art.keyTakeaways || []),
      );

      const raw = [
        art.title,
        art.eraSubheading,
        art.eraPeriod,
        art.shortSummary,
        art.leadParagraph,
        art.heroImageCaption,
        (art.historicalFigures || []).join(' '),
        (art.keyTakeaways || []).join(' '),
        (art.sections || []).map((s) => `${s.title} ${s.content.join(' ')}`).join(' '),
        ...semanticTags,
      ]
        .filter(Boolean)
        .join(' ');

      items.push({
        id,
        title: art.title,
        subtitle: `${art.eraPeriod} • ${art.eraSubheading}`,
        category: 'sejarah',
        categoryLabel: 'Sejarah',
        href: `/sejarah/${art.slug}`,
        image: art.heroImage,
        facts,
        semanticTags,
        searchText: normalizeText(raw),
      });
    });

    // 5. Wayangpedia Characters
    (charactersRaw as RawCharacterSeed[]).forEach((char) => {
      const id = `wayang-${char.slug}`;
      const categoryName = WAYANG_CATEGORY_NAMES[char.categorySlug] || 'Wayang';
      const semanticTags = ITEM_SEMANTIC_CLUES[id] || [];
      const facts = splitFacts(
        char.shortDescription,
        char.uniqueFacts,
        char.storySummary,
      );

      const raw = [
        char.name,
        char.javaneseName,
        char.title,
        categoryName,
        char.kingdom,
        char.shortDescription,
        char.uniqueFacts,
        char.storySummary,
        (char.personality || []).join(' '),
        (char.traitTags || []).join(' '),
        ...semanticTags,
      ]
        .filter(Boolean)
        .join(' ');

      items.push({
        id,
        title: char.name,
        subtitle: `${categoryName} • ${char.title || 'Ksatria Purwa'}`,
        category: 'wayang',
        categoryLabel: 'Wayang',
        href: `/wayangpedia/${char.slug}`,
        image: getTarotImagePath(char.slug),
        facts,
        semanticTags,
        searchText: normalizeText(raw),
      });
    });

    return items;
}

export function useSmartSearchIndex(): SmartSearchItem[] {
  return useMemo(() => buildSmartSearchIndex(), []);
}

/**
 * AI-style semantic + fuzzy search. Ranks exact names first, then matches natural
 * descriptions ("candi mirip piramida", "gorengan tempe tipis", "wayang bisa terbang"),
 * synonyms, stems, and typos, returning the best explanatory snippet for each result.
 */
export function smartSearch(index: SmartSearchItem[], rawQuery: string): SmartSearchResult[] {
  const normQuery = normalizeText(rawQuery);
  if (!normQuery) return [];

  const allWords = normQuery.split(' ').filter(Boolean);
  const meaningfulTokens = allWords.filter((w) => !STOPWORDS.has(w) && w.length >= 2);
  const tokens = meaningfulTokens.length > 0 ? meaningfulTokens : allWords;

  // Detect category intent from conversational keywords
  const intentScores: Record<SearchCategory, number> = {
    sakral: 0,
    kuliner: 0,
    tokoh: 0,
    wayang: 0,
    sejarah: 0,
  };
  for (const w of allWords) {
    (Object.keys(INTENT_KEYWORDS) as SearchCategory[]).forEach((cat) => {
      if (INTENT_KEYWORDS[cat].includes(w)) {
        intentScores[cat] += 1;
      }
    });
  }

  const results: SmartSearchResult[] = [];

  for (const item of index) {
    let score = 0;
    let matchedTokenCount = 0;
    const itemTitle = normalizeText(item.title);
    const itemSubtitle = normalizeText(item.subtitle);
    const itemWords = item.searchText.split(' ');
    const itemWordSet = new Set(itemWords);

    // 1. Direct exact / prefix / substring name match
    if (itemTitle === normQuery) score += 160;
    else if (itemTitle.startsWith(normQuery)) score += 110;
    else if (itemTitle.includes(normQuery)) score += 80;
    else if (itemSubtitle.includes(normQuery)) score += 45;
    else if (item.searchText.includes(normQuery)) score += 40;

    // 2. Semantic token, synonym, stem & typo-tolerant matching
    const activeTokenVariants: string[] = [];

    for (const token of tokens) {
      const stem = stemIndonesian(token);
      const synonyms = SYNONYM_MAP[token] || SYNONYM_MAP[stem] || [];
      activeTokenVariants.push(token, stem, ...synonyms);

      let tokenBest = 0;

      if (itemTitle.includes(token)) {
        tokenBest = Math.max(tokenBest, 38);
      } else if (itemSubtitle.includes(token)) {
        tokenBest = Math.max(tokenBest, 24);
      }

      if (itemWordSet.has(token)) {
        tokenBest = Math.max(tokenBest, 22);
      } else if (stem !== token && item.searchText.includes(stem)) {
        tokenBest = Math.max(tokenBest, 16);
      } else if (item.searchText.includes(token)) {
        tokenBest = Math.max(tokenBest, 15);
      }

      // Synonym & concept clue boost
      for (const syn of synonyms) {
        if (itemWordSet.has(syn)) {
          tokenBest = Math.max(tokenBest, 18);
        } else if (item.searchText.includes(syn)) {
          tokenBest = Math.max(tokenBest, 13);
        }
      }

      // Semantic clue direct hit
      const clueText = item.semanticTags.join(' ');
      if (clueText.includes(token) || synonyms.some((s) => clueText.includes(s))) {
        tokenBest += 8;
      }

      // Typo tolerance via edit distance for tokens >= 4 chars
      if (tokenBest === 0 && token.length >= 4) {
        const titleWords = itemTitle.split(' ');
        if (titleWords.some((tw) => editDistance(token, tw) <= 1)) {
          tokenBest = 22;
        } else if (itemWords.some((iw) => iw.length >= 4 && Math.abs(iw.length - token.length) <= 1 && editDistance(token, iw) <= 1)) {
          tokenBest = 10;
        }
      }

      if (tokenBest > 0) {
        matchedTokenCount += 1;
        score += tokenBest;
      }
    }

    if (score === 0) continue;

    // Bonus when a descriptive multi-word query hits multiple keywords
    if (tokens.length > 1 && matchedTokenCount >= Math.min(tokens.length, 2)) {
      score += matchedTokenCount * 14;
    }
    if (tokens.length >= 2 && matchedTokenCount === tokens.length) {
      score += 24;
    }

    // Category intent bonus only when item already has a content hit
    if (intentScores[item.category] > 0) {
      score += intentScores[item.category] * 10;
    }

    // 3. Pick best human-readable snippet explaining why this matches the description
    let bestFact: string | undefined;
    let bestFactScore = 0;

    if (tokens.length >= 1) {
      for (const fact of item.facts) {
        const normFact = normalizeText(fact);
        let hits = 0;
        for (const variant of new Set(activeTokenVariants)) {
          if (variant.length >= 3 && normFact.includes(variant)) {
            hits += 1;
          }
        }
        if (hits > bestFactScore) {
          bestFactScore = hits;
          bestFact = fact;
        }
      }
      if (!bestFact && !itemTitle.includes(normQuery) && item.facts.length > 0) {
        bestFact = item.facts[0];
      }
    }

    results.push({
      item,
      score,
      matchReason: bestFact,
    });
  }

  return results.sort((a, b) => b.score - a.score);
}
