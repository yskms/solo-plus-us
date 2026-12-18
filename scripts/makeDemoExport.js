#!/usr/bin/env node
/**
 * ストアのスクリーンショット用の、ダミーの Export（JSON）を標準出力へ書き出す。
 * アプリの「Export & Import」から「Add only new records」で読み込む（手順: docs/store-listing-i18n.md
 * 「スクリーンショットの作り方」）。実際の記録は含まない。
 *
 * 使い方: node scripts/makeDemoExport.js <年> <月> > demo.json   （例: 2026 12）
 *
 * - 11 件（Solo 7・Partnered 4）。日付は、その月の 1〜18 日に固定。**撮影する日は、その月の 18 日以降にする**
 *   （「今日」の記録が 18 日で、時刻は 07:30。撮影の時刻がこれより前だと、未来の記録になる）
 * - タイムゾーンは Asia/Tokyo（+540）で、端末のタイムゾーンと揃える。ずれると「今日」の判定が狂う
 * - 設定（週の開始日・時刻形式・外観）は、「Add only new records」では反映されない。アプリの設定で直接変える
 */
'use strict';

const { randomUUID } = require('node:crypto');

const [year, month] = process.argv.slice(2).map(Number);
if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) {
  console.error('usage: node scripts/makeDemoExport.js <year> <month> > demo.json');
  process.exit(1);
}

const OFFSET_MINUTES = 540;
const TIMEZONE_ID = 'Asia/Tokyo';

// [日, 'HH:MM', context]
const ROWS = [
  [1, '22:10', 'solo'],
  [3, '21:30', 'partnered'],
  [5, '23:05', 'solo'],
  [6, '08:40', 'solo'],
  [8, '22:15', 'partnered'],
  [10, '21:50', 'solo'],
  [12, '23:20', 'solo'],
  [13, '20:45', 'partnered'],
  [15, '22:30', 'solo'],
  [17, '21:55', 'solo'],
  [18, '07:30', 'partnered'],
];

const pad = (n) => String(n).padStart(2, '0');

const activities = ROWS.map(([day, hm, context]) => {
  const [h, m] = hm.split(':').map(Number);
  // 現地の壁時計 → UTC（秒は常に :00）
  const utc = new Date(Date.UTC(year, month - 1, day, h, m) - OFFSET_MINUTES * 60 * 1000);
  const iso = `${utc.getUTCFullYear()}-${pad(utc.getUTCMonth() + 1)}-${pad(utc.getUTCDate())}T${pad(utc.getUTCHours())}:${pad(utc.getUTCMinutes())}:00Z`;
  return {
    id: randomUUID(),
    context,
    occurredAtUtc: iso,
    occurredLocalDate: `${year}-${pad(month)}-${pad(day)}`,
    occurredLocalTime: hm,
    timezoneOffsetMinutes: OFFSET_MINUTES,
    timezoneId: TIMEZONE_ID,
    orgasm: null,
    ejaculation: null,
    protectionUsed: null,
    durationSeconds: null,
    moodBefore: null,
    moodAfter: null,
    note: null,
    syncVersion: 1,
    createdAt: iso,
    updatedAt: iso,
  };
});

const file = {
  version: 1,
  exportedAt: `${year}-${pad(month)}-18T09:30:00Z`,
  settings: {
    'preferences.firstDayOfWeek': 'monday',
    'preferences.timeFormat': '24h',
    'preferences.appearance': 'light',
  },
  activities,
};

process.stdout.write(`${JSON.stringify(file, null, 2)}\n`);
