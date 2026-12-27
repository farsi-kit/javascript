import type { CardBank } from '../resolveCardBank/types.js';

const titlesEn: Record<string, string> = {
  ansar: 'Sepah (Ansar)',
  ayandeh: 'Melli (Ayandeh)',
  ayandeh_hamrah_card: 'Hamrah Card',
  blu: 'Blu',
  dey: 'Day',
  eghtesadnovin: 'Eghtesad Novin',
  gardeshgari: 'Tourism Bank',
  ghavamin: 'Sepah (Ghavamin)',
  hekmat: 'Sepah (Hekmat)',
  iranvenezoela: 'Iran–Venezuela',
  iranzamin: 'Iran Zamin',
  karafarin: 'Karafarin',
  keshavarzi: 'Keshavarzi',
  khavarmiane: 'Middle East Bank',
  kowsar: 'Sepah (Kosar)',
  markazi: 'Central Bank',
  maskan: 'Maskan',
  mehr: 'Mehr Iran',
  mehreghtesad: 'Sepah (Mehr Eghtesad)',
  melal: 'Melal',
  mellat: 'Mellat',
  melli: 'Melli',
  noor: 'Noor',
  parsian: 'Parsian',
  pasargad: 'Pasargad',
  postbankiran: 'Post Bank',
  refah: 'Refah',
  resalat: 'Resalat',
  saderat: 'Saderat',
  saman: 'Saman',
  sanatvamadan: 'Industry and Mine',
  sarmaye: 'Sarmayeh',
  sepah: 'Sepah',
  shahr: 'Shahr',
  sina: 'Sina',
  tejarat: 'Tejarat',
  tosee: 'Tosee',
  toseesaderat: 'Export Development Bank',
  toseetaavon: 'Tosee Taavon',
  unknown: 'Unknown bank',
};

/**
 * Select a display title for a card issuer.
 *
 * @category Banking
 * @param bank - A non-null CardBank returned by resolveCardBank.
 * @param locale - Use 'fa' for the Persian title. Other values select English.
 * @returns A title with the original Persian name as the fallback.
 * @example
 * ```ts
 * const bank = resolveCardBank('62198618')
 * if (bank) bankTitle(bank, 'en') // 'Blu'
 * ```
 */
export function bankTitle(bank: CardBank, locale: string): string {
  return locale === 'fa' ? bank.title : (titlesEn[bank.bankId] ?? bank.title);
}
