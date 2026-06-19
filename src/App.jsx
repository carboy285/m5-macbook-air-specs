import React from 'react';
import { Cpu, Wind, Battery, Zap, ShieldCheck } from 'lucide-react';

const SpecCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-8 border border-slate-200 rounded-lg shadow-sm">
    <div className="flex items-center mb-4 text-blue-600">
      <Icon className="w-6 h-6 mr-3" />
      <h3 className="text-xl font-semibold">{title}</h3>
    </div>
    <p className="text-slate-600 leading-relaxed leading-7">
      {description}
    </p>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-lg font-bold tracking-tight">M5 SYSTEM ARCHITECTURE</span>
          <div className="space-x-8 text-sm font-medium text-slate-500">
            <a href="#processor" className="hover:text-blue-600 transition-colors">PROCESSOR</a>
            <a href="#thermal" className="hover:text-blue-600 transition-colors">THERMAL</a>
            <a href="#energy" className="hover:text-blue-600 transition-colors">ENERGY</a>
            <a href="#performance" className="hover:text-blue-600 transition-colors">PERFORMANCE</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-white border-b border-slate-200 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            The M5 MacBook Air Architecture
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A comprehensive technical analysis of the fifth-generation Apple silicon integration within the fanless ultraportable form factor.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <SpecCard 
            icon={Cpu}
            title="Unified Memory Architecture (UMA)"
            description="The M5 SoC utilizes a high-bandwidth, low-latency unified memory pool. This architecture eliminates the need for data duplication between discrete pools, enabling the CPU, GPU, and Neural Engine to access the same data with maximum efficiency and minimal overhead."
          />
          <SpecCard 
            icon={Wind}
            title="Passive Thermal Management"
            description="Engineered with a fanless design, the M5 MacBook Air achieves thermal equilibrium through advanced heat spreading materials and optimized silicon efficiency. The system maintains sustained performance without acoustic output, relying on efficient instruction-per-clock (IPC) execution."
          />
          <SpecCard 
            icon={Battery}
            title="Energy Efficiency & Endurance"
            description="Leveraging the 2nm fabrication process, the M5 chip delivers industry-leading performance-per-watt. The integrated lithium-polymer battery supports up to 22 hours of continuous operation, facilitated by hardware-accelerated media engines and intelligent power gating."
          />
          <SpecCard 
            icon={Zap}
            title="Neural Engine Evolution"
            description="The enhanced 16-core Neural Engine in the M5 SoC is optimized for large language model (LLM) inference and transformer-based workloads, providing a significant increase in TOPS (Tera Operations Per Second) compared to previous iterations."
          />
        </div>

        <section id="processor" className="bg-slate-900 text-white rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold mb-8">Technical Deep Dive: The M5 Chip</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-blue-400 font-mono text-sm mb-2 uppercase tracking-widest">Fabrication</h4>
              <p className="text-slate-300">TSMC 2nm (N2) Process Technology with gate-all-around (GAA) transistors.</p>
            </div>
            <div>
              <h4 className="text-blue-400 font-mono text-sm mb-2 uppercase tracking-widest">Bandwidth</h4>
              <p className="text-slate-300">Memory interface upgraded to LPDDR6, supporting bandwidth exceeding 150GB/s.</p>
            </div>
            <div>
              <h4 className="text-blue-400 font-mono text-sm mb-2 uppercase tracking-widest">Core Config</h4>
              <p className="text-slate-300">8-Core CPU featuring 4 high-performance 'Avalanche' cores and 4 efficiency 'Blizzard' cores.</p>
            </div>
          </div>
        </section>

        <section id="performance" className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">Benchmarking & Performance Expectations</h2>
          <div className="space-y-6">
            <p className="text-slate-600 leading-relaxed">
              Initial performance projections indicate a 20% increase in multi-core CPU throughput and a 30% improvement in GPU rasterization tasks relative to the M3 generation. The M5 architecture further refines branch prediction and cache hierarchy (L1/L2) to reduce latency in complex computational workflows.
            </p>
            <div className="border-l-4 border-blue-600 pl-6 py-2 italic text-slate-700">
              "The integration of dedicated hardware encoders for advanced codecs ensures that the fanless chassis remains thermally stable even during high-bitrate video post-production."
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center text-slate-500 text-sm">
          <p>© 2026 Technical Analysis Bureau. All rights reserved.</p>
          <p className="mt-2">Formal Specification Document rev. 1.05-M5</p>
        </div>
      </footer>
    </div>
  );
}