'use client';
import { useState, useMemo } from 'react';
import { track } from '@/lib/analytics';

export default function HrZones() {
  const [age, setAge] = useState<number>(35);
  const [rest, setRest] = useState<number>(60);

  const zones = useMemo(() => {
    const max = 220 - age;
    const reserve = max - rest;
    return [
      { name: 'Zone 1 (Recovery)', lo: 0.5, hi: 0.6 },
      { name: 'Zone 2 (Base)',     lo: 0.6, hi: 0.7 },
      { name: 'Zone 3 (Tempo)',    lo: 0.7, hi: 0.8 },
      { name: 'Zone 4 (Threshold)',lo: 0.8, hi: 0.9 },
      { name: 'Zone 5 (VO2max)',   lo: 0.9, hi: 1.0 },
    ].map(z => ({
      ...z,
      loBpm: Math.round(rest + reserve * z.lo),
      hiBpm: Math.round(rest + reserve * z.hi),
    }));
  }, [age, rest]);

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-semibold mb-4">Heart-Rate Zones</h1>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <label className="flex flex-col">Age
          <input type="number" value={age} onChange={e=>setAge(+e.target.value)} className="border p-2"/>
        </label>
        <label className="flex flex-col">Resting HR
          <input type="number" value={rest} onChange={e=>setRest(+e.target.value)} className="border p-2"/>
        </label>
      </div>
      <ul className="space-y-2">
        {zones.map(z => (
          <li key={z.name} className="rounded border p-3 flex items-center justify-between">
            <span>{z.name}</span><span>{z.loBpm}–{z.hiBpm} bpm</span>
          </li>
        ))}
      </ul>
      <button className="mt-6 border px-3 py-2"
        onClick={() => { track('tool_complete', { tool: 'hr_zones' }); alert('Saved (mock).'); }}>
        Save to my program
      </button>
    </main>
  );
}
