// "Tezkor murojaat" boti (Google Apps Script) bilan bog'lanish.
// Saytdan yuborilgan murojaatlar bot murojaatlari bilan BITTA jadvalga tushadi.
// Web App manzilini shu yerga yozing (Apps Script → Deploy → Web app URL).
import type { CitizenAppeal } from '../types';

const BOT_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbz3jOURp1TC20icSgR_1awBWV2aHwhUBmsSh1-WeyrqieTfd8S_OdFS-vZsIeXChOgt/exec'; // Tezkor murojaat boti (Apps Script) Web App manzili

export const MUROJAAT_API: string =
  String((import.meta as any).env?.VITE_MUROJAAT_API || BOT_WEB_APP_URL).trim();

export const murojaatApiYoqilgan = (): boolean => MUROJAAT_API.startsWith('https://script.google.com/');

type YangiMurojaat = Omit<CitizenAppeal, 'id' | 'trackingCode' | 'date' | 'status'>;

export async function botgaMurojaatYuborish(data: YangiMurojaat): Promise<string> {
  const res = await fetch(MUROJAAT_API, {
    method: 'POST',
    // text/plain — Apps Script CORS (preflight) xatosi bermasligi uchun
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ source: 'sayt', ...data }),
  });
  const json = await res.json().catch(() => ({ ok: false, error: 'Server javobi noto‘g‘ri' }));
  if (!json.ok || !json.code) throw new Error(json.error || 'Murojaat yuborilmadi');
  return String(json.code);
}

const holatMap = (s: string): CitizenAppeal['status'] => {
  const v = String(s || '').toLowerCase().replace(/[‘’ʻ']/g, '');
  if (v.includes('ijro') || v.includes('javob berildi') || v.includes('hal')) return 'ijro_etildi';
  if (v.includes('rad')) return 'rad_etildi';
  if (v.includes('jarayon') || v.includes('korib')) return 'jarayonda';
  return 'yangi';
};

export async function botdanHolatOlish(code: string): Promise<CitizenAppeal | null> {
  const res = await fetch(`${MUROJAAT_API}?code=${encodeURIComponent(code.trim().toUpperCase())}`);
  const json = await res.json().catch(() => null);
  if (!json || !json.ok) return null;
  return {
    id: json.code,
    trackingCode: json.code,
    fullName: '',
    phone: '',
    address: '',
    organizationType: '',
    subject: '',
    message: '',
    date: json.date || '',
    status: holatMap(json.status),
    replyMessage: json.reply || undefined,
  };
}
