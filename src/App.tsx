/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { Services } from "./components/Services";
import { AIFeatures } from "./components/AIFeatures";
import { Testimonials } from "./components/Testimonials";
import { BeforeAfter } from "./components/BeforeAfter";
import { CTA } from "./components/CTA";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-50 font-sans selection:bg-blue-500/30">
      <main>
        <Hero />
        <Benefits />
        <Services />
        <AIFeatures />
        <BeforeAfter />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
