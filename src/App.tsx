/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Radio, Share2, BookOpen, MapPin, Mic, Headphones, Music, Star, Wrench, Network, Wifi } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Section */}
        <header className="border-b border-neutral-800 pb-8">
          <div className="flex items-center gap-3 text-amber-500 mb-2">
            <Radio className="w-8 h-8" />
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">Noah's Radio For The Road</h1>
          </div>
          <p className="text-xl text-neutral-400 font-medium">Flagstaff Foundational Sounds • Sovereign-ISP Mesh • Sponsored by Bobby's Tyres</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-neutral-500">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Flagstaff, Hamilton</span>
            <span className="flex items-center gap-1.5"><Network className="w-4 h-4 text-emerald-500" /> Sovereign-ISP Node</span>
            <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-amber-500" /> Featuring Noah's Picks</span>
            <span className="flex items-center gap-1.5 text-red-400"><Wrench className="w-4 h-4" /> Sponsor: Bobby's Tyres</span>
          </div>
        </header>

        <main className="space-y-10">
          
          {/* Deliverable 1: Radio Script */}
          <section className="bg-neutral-800 rounded-2xl shadow-xl border border-neutral-700 overflow-hidden">
            <div className="bg-black text-white px-6 py-4 flex items-center gap-3 border-b border-neutral-700">
              <Mic className="w-6 h-6 text-amber-500" />
              <h2 className="text-xl font-bold">1. Station Promo Script (30 Seconds)</h2>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <div className="flex gap-3 mb-2">
                <div className="inline-block bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full text-sm font-bold">
                  Segment: Noah's Picks
                </div>
                <div className="inline-block bg-red-500/10 text-red-400 px-3 py-1 rounded-full text-sm font-bold">
                  Sponsor: Bobby's Tyres
                </div>
              </div>
              <div className="space-y-4 text-lg font-medium leading-relaxed text-neutral-200">
                <p className="text-neutral-500 italic">
                  [SFX: Vintage radio dial tuning, static dissolving into a heavy, deep roots bassline layered with subtle digital mesh telemetry chirps]
                </p>
                <p>
                  <span className="font-black text-amber-500 mr-2">VO (Warm, resonant Kiwi accent):</span> 
                  "You're locked into Noah's Radio For The Road. Broadcasting un-throttled across the Sovereign-ISP mesh network."
                </p>
                <p>
                  <span className="font-black text-amber-500 mr-2">VO:</span> 
                  "It's time for 'Noah's Picks'—dropping the finest foundational sounds for your drive, bypassing the mainstream filters."
                </p>
                <p>
                  <span className="font-black text-amber-500 mr-2">VO:</span> 
                  "This hour of heavy roots is proudly kept rolling by our main sponsor: Bobby's Tyres in Tuakau."
                </p>
                <p>
                  <span className="font-black text-amber-500 mr-2">VO:</span> 
                  "While our mesh routing keeps your signal crystal clear, Bobby's local legends keep your tread gripping the tarmac."
                </p>
                <p>
                  <span className="font-black text-amber-500 mr-2">VO (Smooth & Punchy):</span> 
                  "Keep the nodes connected, and keep the wheels turning with Bobby's Tyres. Now, let's get back to the music..."
                </p>
                <p className="text-neutral-500 italic">
                  [SFX: Bassline swells, impact wrench sound *Zzzzt Zzzzt* blends rhythmically into the beat, fading into track]
                </p>
              </div>
            </div>
          </section>

          {/* Deliverable 2: Social Media Post */}
          <section className="bg-neutral-800 rounded-2xl shadow-xl border border-neutral-700 overflow-hidden">
            <div className="bg-black text-white px-6 py-4 flex items-center gap-3 border-b border-neutral-700">
              <Share2 className="w-6 h-6 text-blue-400" />
              <h2 className="text-xl font-bold">2. Social Media Promo Post</h2>
            </div>
            <div className="p-6 md:p-8">
              <div className="max-w-xl mx-auto border border-neutral-700 bg-neutral-900 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-neutral-800 flex items-center gap-3">
                  <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center">
                    <Headphones className="w-5 h-5 text-neutral-400" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-neutral-100">Noah's Radio For The Road</div>
                    <div className="text-xs text-neutral-500">Flagstaff, Hamilton</div>
                  </div>
                </div>
                <div className="bg-neutral-800 aspect-video flex items-center justify-center">
                  <span className="text-neutral-500 font-medium text-center px-4">[ Engaging Graphic: 'Noah's Picks' Playlist Cover paired with Bobby's Tyres Logo ]</span>
                </div>
                <div className="p-4 whitespace-pre-wrap text-sm text-neutral-300 leading-relaxed">
                  <p>
                    Got a long drive ahead? 🚗📻 Lock your dials to Noah's Radio For The Road for this week's NOAH'S PICKS! We're broadcasting 100% independent, running on an optimized Sovereign-ISP mesh network to bring you un-throttled Flagstaff Foundational Sounds. 🎶📡
                  </p>
                  <p className="mt-4">
                    Massive shoutout to our main sponsor, Bobby's Tyres in Tuakau! 🛞 Whether you need a fresh set of tyres, an alignment, or a mobile roadside call-out, they're the local legends keeping our listeners moving safely while we keep your data flowing.
                  </p>
                  <p className="mt-4">
                    📍 Tune in live via our decentralized nodes in Flagstaff, and drop in to see the team at 1 Madill Road, Tuakau for all your tyre needs!
                  </p>
                  <p className="mt-4 text-blue-400 font-medium">
                    #NoahsPicks #FoundationalSounds #SovereignISP #MeshNetwork #BobbysTyres #FlagstaffHamilton #DecentralizedRadio #Waikato
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Deliverable 3: Directory Listing Bio */}
          <section className="bg-neutral-800 rounded-2xl shadow-xl border border-neutral-700 overflow-hidden">
            <div className="bg-black text-white px-6 py-4 flex items-center gap-3 border-b border-neutral-700">
              <BookOpen className="w-6 h-6 text-emerald-400" />
              <h2 className="text-xl font-bold">3. Broadcaster & Sponsorship Bio</h2>
            </div>
            <div className="p-6 md:p-8 space-y-4">
              <h3 className="font-bold text-neutral-300">Station Overview & Partner Pitch</h3>
              <div className="bg-neutral-900 border border-neutral-700 p-6 rounded-xl">
                <p className="text-lg text-neutral-200 leading-relaxed font-medium">
                  Noah's Radio For The Road is Flagstaff's premier independent broadcast, utilizing a cutting-edge Sovereign-ISP mesh network to deliver un-throttled "Foundational Sounds". Anchored by the flagship music segment, "Noah's Picks", the station optimizes decentralized routing to curate crystal-clear roots, classic rhythms, and timeless tracks for Waikato commuters. We are proudly powered by our main sponsor, Tuakau's own Bobby's Tyres—a perfect synergy of independent, resilient infrastructure and the reliable local legends who keep your wheels turning.
                </p>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
