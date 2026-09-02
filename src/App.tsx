/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Radio, Share2, BookOpen, MapPin, Wrench, PhoneCall } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Section */}
        <header className="border-b border-neutral-200 pb-8">
          <div className="flex items-center gap-3 text-red-600 mb-2">
            <Wrench className="w-8 h-8" />
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-neutral-900">Bobby's Tyres</h1>
          </div>
          <p className="text-xl text-neutral-600 font-medium">Campaign Deliverables & Copywriting Package</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-neutral-500">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> 1 Madill Road, Tuakau</span>
            <span className="flex items-center gap-1.5"><PhoneCall className="w-4 h-4" /> BEATS AT WORK Sponsor</span>
            <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> D9 Directories</span>
          </div>
        </header>

        <main className="space-y-10">
          
          {/* Deliverable 1: Radio Script */}
          <section className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
            <div className="bg-neutral-900 text-white px-6 py-4 flex items-center gap-3">
              <Radio className="w-6 h-6 text-red-500" />
              <h2 className="text-xl font-bold">1. Radio Ad Script (30 Seconds)</h2>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <div className="inline-block bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm font-bold mb-2">
                Segment: BEATS AT WORK
              </div>
              <div className="space-y-4 text-lg font-medium leading-relaxed">
                <p className="text-neutral-500 italic">
                  [SFX: High-energy, driving drum and bass or heavy rock intro – matching the upbeat "BEATS AT WORK" vibe]
                </p>
                <p className="text-neutral-500 italic">
                  [SFX: Impact wrench sounds *Zzzzt Zzzzt* blending rhythmically into the beat]
                </p>
                <p>
                  <span className="font-black text-red-600 mr-2">VO (High energy, bloke Kiwi accent):</span> 
                  "Working hard? We're keeping the tracks pumping on BEATS AT WORK... and Bobby's Tyres is keeping <em>you</em> moving!"
                </p>
                <p>
                  <span className="font-black text-red-600 mr-2">VO:</span> 
                  "Whether you're on the tools or on the road, a flat tyre is a right pain in the... yeah. But Bobby's got your back! New and used tyres, wheel alignments, or mobile roadside call-outs anywhere in Franklin."
                </p>
                <p>
                  <span className="font-black text-red-600 mr-2">VO:</span> 
                  "Fast, reliable, local legends. Find 'em at 1 Madill Road, Tuakau, or check out their fresh new listing on the D9 Directories."
                </p>
                <p>
                  <span className="font-black text-red-600 mr-2">VO (Fast & Punchy):</span> 
                  "Bobby's Tyres. Keep the beats rolling, keep the wheels turning. Get into Bobby's today!"
                </p>
                <p className="text-neutral-500 italic">
                  [SFX: Engine revving, beat drops out into station sting]
                </p>
              </div>
            </div>
          </section>

          {/* Deliverable 2: Social Media Post */}
          <section className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
            <div className="bg-blue-600 text-white px-6 py-4 flex items-center gap-3">
              <Share2 className="w-6 h-6 text-blue-200" />
              <h2 className="text-xl font-bold">2. Social Media Promo Post</h2>
            </div>
            <div className="p-6 md:p-8">
              <div className="max-w-xl mx-auto border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-neutral-100 flex items-center gap-3">
                  <div className="w-10 h-10 bg-neutral-200 rounded-full flex items-center justify-center">
                    <Wrench className="w-5 h-5 text-neutral-500" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Bobby's Tyres</div>
                    <div className="text-xs text-neutral-500">Tuakau, Waikato</div>
                  </div>
                </div>
                <div className="bg-neutral-100 aspect-video flex items-center justify-center">
                  <span className="text-neutral-400 font-medium">[ Engaging Photo/Video of Team at Work ]</span>
                </div>
                <div className="p-4 whitespace-pre-wrap text-sm text-neutral-800 leading-relaxed">
                  <p>
                    G'day Franklin! 🤙 We are absolutely fizzing to announce that Bobby's Tyres is keeping your workday pumping as the proud sponsor of the BEATS AT WORK radio segment! 📻🔥
                  </p>
                  <p className="mt-4">
                    Whether you need a fresh set of boots for the ute, a quick puncture repair, or our mobile roadside call-out to get you out of a jam, we're your local legends. 
                  </p>
                  <p className="mt-4">
                    Plus, you can now find us live on the brand new D9 Directories! 📲 Support local and keep the wheels turning.
                  </p>
                  <p className="mt-4">
                    📍 Drop in and see the team at 1 Madill Road, Tuakau.
                  </p>
                  <p className="mt-4 text-blue-600 font-medium">
                    #BobbysTyres #Tuakau #FranklinNZ #NorthWaikato #BeatsAtWork #D9Directories #SupportLocal #TradieLife #KiwiBusiness
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Deliverable 3: Directory Listing Bio */}
          <section className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
            <div className="bg-emerald-600 text-white px-6 py-4 flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-emerald-200" />
              <h2 className="text-xl font-bold">3. D9 Directory Listing Bio</h2>
            </div>
            <div className="p-6 md:p-8 space-y-4">
              <h3 className="font-bold text-neutral-800">Business Profile / Pitch</h3>
              <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl">
                <p className="text-lg text-emerald-900 leading-relaxed font-medium">
                  Bobby's Tyres is Tuakau's trusted, down-to-earth local legend for all your tyre needs. From new and used tyres, fitting, and precise wheel alignments to fast puncture repairs and mobile roadside call-outs, we keep Franklin moving. Visit us at 1 Madill Road for reliable, no-nonsense service that gets you back on the road safely and quickly.
                </p>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
