import { describe, it, expect } from 'vitest';
import { buildSmartSearchIndex, smartSearch } from '@/lib/smartSearch';

describe('Smart Semantic Search (Descriptive / Forgotten-Name Queries)', () => {
  const index = buildSmartSearchIndex();

  const descriptiveCases: Array<{ query: string; expectedId: string; desc: string }> = [
    {
      query: 'candi mirip piramida',
      expectedId: 'sakral-candi-sukuh',
      desc: 'identifies Candi Sukuh from pyramid/trapezoid description',
    },
    {
      query: 'tempat dingin di atas awan dekat kawah',
      expectedId: 'sakral-dataran-tinggi-dieng',
      desc: 'identifies Dataran Tinggi Dieng from cold above-the-clouds crater clue',
    },
    {
      query: 'masjid tua yang tiangnya dari serpihan kayu',
      expectedId: 'sakral-masjid-agung-demak',
      desc: 'identifies Masjid Agung Demak from wood splinter pillar (Saka Tatal)',
    },
    {
      query: 'gorengan tempe tipis lembek setengah matang',
      expectedId: 'kuliner-tempe-mendoan-banyumas',
      desc: 'identifies Tempe Mendoan from thin half-cooked fried tempeh description',
    },
    {
      query: 'makanan gulung isi rebung dari semarang',
      expectedId: 'kuliner-lumpia-semarang',
      desc: 'identifies Lumpia Semarang from rolled bamboo shoot pastry clue',
    },
    {
      query: 'sate dari ampas tahu',
      expectedId: 'kuliner-sate-kere-solo',
      desc: 'identifies Sate Kere Solo from tempe gembus / tofu pulp clue',
    },
    {
      query: 'soto daging kerbau mangkuk kecil',
      expectedId: 'kuliner-soto-kudus',
      desc: 'identifies Soto Kudus from buffalo meat & small bowl clue',
    },
    {
      query: 'minuman es cendol hijau gula merah',
      expectedId: 'kuliner-dawet-ayu-banjarnegara',
      desc: 'identifies Dawet Ayu from green cendol & palm sugar drink clue',
    },
    {
      query: 'pahlawan perang gerilya yang ditandu karena sakit',
      expectedId: 'tokoh-jenderal-soedirman',
      desc: 'identifies Jenderal Soedirman from stretcher guerrilla clue',
    },
    {
      query: 'tokoh perempuan jawa yang menulis surat habis gelap',
      expectedId: 'tokoh-ra-kartini',
      desc: 'identifies R.A. Kartini from letters & Habis Gelap Terbitlah Terang',
    },
    {
      query: 'wayang yang bisa terbang otot kawat tulang besi',
      expectedId: 'wayang-gatotkaca',
      desc: 'identifies Gatotkaca from flying & wire-muscle iron-bone description',
    },
    {
      query: 'punokawan tinggi kurus hidung panjang lucu',
      expectedId: 'wayang-petruk',
      desc: 'identifies Petruk from tall thin long-nosed punokawan description',
    },
  ];

  it.each(descriptiveCases)('$desc', ({ query, expectedId }) => {
    const results = smartSearch(index, query);
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].item.id).toBe(expectedId);
    expect(results[0].matchReason).toBeTruthy();
  });

  it('handles minor typos in exact names cleanly', () => {
    const results = smartSearch(index, 'borobdur');
    expect(results[0]?.item.id).toBe('sakral-candi-borobudur');
  });
});
