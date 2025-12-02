'use client';
import { track } from '@/lib/analytics';

export function SubscribeCta({ source }: { source: string }) {
  return (
    <div className="mt-10 rounded border p-4">
      <p className="mb-3 font-medium">Enjoyed this? Get our weekly drop.</p>
      <form onSubmit={(e) => { e.preventDefault(); track('subscribe_attempt', { source }); alert('Mock subscribe (local).'); }}>
        <input type="email" required placeholder="you@email.com" className="border p-2 mr-2"/>
        <button className="border px-3 py-2">Subscribe</button>
      </form>
    </div>
  );
}
