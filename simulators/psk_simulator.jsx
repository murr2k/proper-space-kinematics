import React, { useState, useEffect, useRef } from 'react';

const PSKSimulator = () => {
  const [activeTab, setActiveTab] = useState('geodesic');
  const canvasRef = useRef(null);
  
  // Physical constants
  const H0 = 2.2e-18;  // Hubble parameter (1/s)
  const c = 299792458; // Speed of light (m/s)
  const G = 6.674e-11; // Newton's G
  const m_n = 1.67e-27; // Nucleon mass
  
  // Simulation parameters
  const [params, setParams] = useState({
    d0: 100,        // Initial separation (Mpc)
    r_target: 0.87, // Nucleon equilibrium radius (fm)
    z_max: 2,       // Max redshift for dark energy
  });

  useEffect(() => {
    if (canvasRef.current) {
      drawSimulation(activeTab);
    }
  }, [activeTab, params]);

  const drawSimulation = (tab) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width, height);
    
    // Draw grid
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(60 + (width - 80) * i / 10, 20);
      ctx.lineTo(60 + (width - 80) * i / 10, height - 40);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(60, 20 + (height - 60) * i / 10);
      ctx.lineTo(width - 20, 20 + (height - 60) * i / 10);
      ctx.stroke();
    }
    
    switch(tab) {
      case 'geodesic':
        drawGeodesicDeviation(ctx, width, height);
        break;
      case 'nucleon':
        drawNucleonEquilibrium(ctx, width, height);
        break;
      case 'darkEnergy':
        drawDarkEnergy(ctx, width, height);
        break;
      case 'metric':
        drawMetricComponents(ctx, width, height);
        break;
    }
  };

  const drawGeodesicDeviation = (ctx, width, height) => {
    const points = 100;
    const t_max = 30; // Gyr
    
    // Calculate rho(t) and d(t)
    const data = [];
    for (let i = 0; i <= points; i++) {
      const t = (i / points) * t_max;
      const t_sec = t * 3.15e16;
      const rho = Math.exp(H0 * t_sec);
      const d = params.d0 * rho;
      const v = H0 * d * 3.086e22 / c; // v/c
      data.push({ t, rho: rho / Math.exp(H0 * t_max * 3.15e16), d: d / (params.d0 * Math.exp(H0 * t_max * 3.15e16)), v: Math.min(v, 1) });
    }
    
    // Draw coordinate density
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * (pt.t / t_max);
      const y = height - 40 - (height - 60) * pt.rho;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Draw physical separation
    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * (pt.t / t_max);
      const y = height - 40 - (height - 60) * pt.d;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('Time (Gyr)', width/2 - 30, height - 10);
    ctx.save();
    ctx.translate(15, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Normalized Value', -40, 0);
    ctx.restore();
    
    // Legend
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - 150, 30, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('ρ(t) / ρ_max', width - 130, 42);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 150, 55, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('d(t) / d_max', width - 130, 67);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Geodesic Deviation from Coordinate Densification', width/2 - 150, 15);
  };

  const drawNucleonEquilibrium = (ctx, width, height) => {
    const points = 100;
    const r_min = 0.1; // fm
    const r_max = 5;   // fm
    
    const r_target_m = params.r_target * 1e-15;
    const G_eff = H0 * Math.pow(r_target_m, 3) * c / m_n;
    const ratio = G_eff / G;
    
    const data = [];
    let v_max = 0;
    for (let i = 0; i <= points; i++) {
      const r_fm = r_min + (i / points) * (r_max - r_min);
      const r = r_fm * 1e-15;
      const v_div = H0 * r;
      const v_conv = G_eff * m_n / (r * r * c);
      const v_net = v_div - v_conv;
      v_max = Math.max(v_max, Math.abs(v_div), Math.abs(v_conv), Math.abs(v_net));
      data.push({ r_fm, v_div, v_conv, v_net });
    }
    
    // Normalize
    data.forEach(pt => {
      pt.v_div /= v_max;
      pt.v_conv /= v_max;
      pt.v_net /= v_max;
    });
    
    // Draw divergence
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * ((pt.r_fm - r_min) / (r_max - r_min));
      const y = height/2 - (height/2 - 40) * pt.v_div;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw convergence
    ctx.strokeStyle = '#ef4444';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * ((pt.r_fm - r_min) / (r_max - r_min));
      const y = height/2 - (height/2 - 40) * pt.v_conv;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw net flow
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * ((pt.r_fm - r_min) / (r_max - r_min));
      const y = height/2 - (height/2 - 40) * pt.v_net;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Zero line
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(60, height/2);
    ctx.lineTo(width - 20, height/2);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Equilibrium point
    const x_eq = 60 + (width - 80) * ((params.r_target - r_min) / (r_max - r_min));
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(x_eq, 20);
    ctx.lineTo(x_eq, height - 40);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('Radius (fm)', width/2 - 30, height - 10);
    ctx.fillText(`G_eff/G = ${ratio.toExponential(2)}`, 70, 50);
    
    // Legend
    const legendY = 30;
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - 180, legendY, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Divergence', width - 160, legendY + 12);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 180, legendY + 20, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Convergence', width - 160, legendY + 32);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(width - 180, legendY + 40, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Net Flow', width - 160, legendY + 52);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Nucleon Equilibrium: Convergence-Divergence Balance', width/2 - 170, 15);
  };

  const drawDarkEnergy = (ctx, width, height) => {
    const points = 100;
    
    const data = [];
    for (let i = 0; i <= points; i++) {
      const z = (i / points) * params.z_max;
      const d_linear = z;
      const d_compound = Math.log(1 + z);
      data.push({ z, d_linear, d_compound });
    }
    
    // Normalize
    const max_linear = data[points].d_linear;
    const max_compound = data[points].d_compound;
    data.forEach(pt => {
      pt.d_linear /= max_linear;
      pt.d_compound /= max_compound;
    });
    
    // Draw linear model
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * (pt.z / params.z_max);
      const y = height - 40 - (height - 60) * pt.d_linear;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw PSK compounding
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * (pt.z / params.z_max);
      const y = height - 40 - (height - 60) * pt.d_compound;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Draw ΛCDM approximation
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const z = (i / points) * params.z_max;
      // Simplified ΛCDM: d ∝ ∫ dz/E(z) where E(z) = sqrt(Ωm(1+z)³ + ΩΛ)
      const d_lcdm = 2 * (1 - 1/Math.sqrt(1 + z)) * 1.2; // Rough approximation
      const x = 60 + (width - 80) * (z / params.z_max);
      const y = height - 40 - (height - 60) * Math.min(d_lcdm / max_linear, 1);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('Redshift z', width/2 - 30, height - 10);
    
    // Legend
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - 160, 30, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Linear (no Λ)', width - 140, 42);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 160, 50, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('PSK Compound', width - 140, 62);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(width - 160, 70, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('ΛCDM (approx)', width - 140, 82);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('The Dark Energy Illusion: Compounding vs Linear', width/2 - 150, 15);
  };

  const drawMetricComponents = (ctx, width, height) => {
    const points = 100;
    const r_s = 1; // Schwarzschild radius (normalized)
    const r_min = 1.1;
    const r_max = 10;
    
    const data = [];
    for (let i = 0; i <= points; i++) {
      const r = r_min + (i / points) * (r_max - r_min);
      const g_tt = 1 - r_s / r;         // Time component
      const g_rr = 1 / (1 - r_s / r);   // Radial component
      const gamma_r_tt = r_s * (r - r_s) / (2 * r * r * r); // Christoffel
      data.push({ r, g_tt, g_rr: Math.min(g_rr, 10), gamma: gamma_r_tt * 100 });
    }
    
    // Draw g_tt
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * ((pt.r - r_min) / (r_max - r_min));
      const y = height - 40 - (height - 60) * pt.g_tt;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Draw g_rr (capped)
    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * ((pt.r - r_min) / (r_max - r_min));
      const y = height - 40 - (height - 60) * (pt.g_rr / 10);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Draw Christoffel symbol (scaled)
    ctx.strokeStyle = '#22c55e';
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 60 + (width - 80) * ((pt.r - r_min) / (r_max - r_min));
      const y = height - 40 - (height - 60) * Math.max(0, pt.gamma);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('r / r_s', width/2 - 20, height - 10);
    
    // Legend
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - 150, 30, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('g_tt', width - 130, 42);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 150, 50, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('g_rr / 10', width - 130, 62);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(width - 150, 70, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Γʳₜₜ × 100', width - 130, 82);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('PSK Metric Components (Schwarzschild-equivalent)', width/2 - 160, 15);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-2 text-center">PSK 3.0 Interactive Simulator</h1>
        <p className="text-slate-400 text-center mb-6">Proper Space Kinematics: Mathematical Framework</p>
        
        {/* Tab navigation */}
        <div className="flex gap-2 mb-6 justify-center flex-wrap">
          {[
            { id: 'geodesic', label: 'Geodesic Deviation' },
            { id: 'nucleon', label: 'Nucleon Equilibrium' },
            { id: 'darkEnergy', label: 'Dark Energy Illusion' },
            { id: 'metric', label: 'Metric Components' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* Canvas */}
        <div className="bg-slate-800 rounded-lg p-4 mb-6">
          <canvas 
            ref={canvasRef} 
            width={700} 
            height={400}
            className="w-full"
          />
        </div>
        
        {/* Parameters */}
        <div className="bg-slate-800 rounded-lg p-4 mb-6">
          <h3 className="font-semibold mb-3">Simulation Parameters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Initial Separation (Mpc)</label>
              <input
                type="range"
                min="10"
                max="500"
                value={params.d0}
                onChange={(e) => setParams({...params, d0: Number(e.target.value)})}
                className="w-full"
              />
              <span className="text-sm">{params.d0} Mpc</span>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Nucleon Radius (fm)</label>
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.01"
                value={params.r_target}
                onChange={(e) => setParams({...params, r_target: Number(e.target.value)})}
                className="w-full"
              />
              <span className="text-sm">{params.r_target.toFixed(2)} fm</span>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Max Redshift</label>
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.1"
                value={params.z_max}
                onChange={(e) => setParams({...params, z_max: Number(e.target.value)})}
                className="w-full"
              />
              <span className="text-sm">z = {params.z_max.toFixed(1)}</span>
            </div>
          </div>
        </div>
        
        {/* Explanation panels */}
        <div className="bg-slate-800 rounded-lg p-4">
          {activeTab === 'geodesic' && (
            <div>
              <h3 className="font-semibold mb-2">Geodesic Deviation</h3>
              <p className="text-sm text-slate-300">
                Two "stationary" points in PSK are not truly stationary — they separate because 
                coordinate density increases between them at rate H₀. The physical separation 
                grows exponentially as ρ(t) = ρ₀·e^(H₀t). This is the Hubble flow without 
                expansion into void.
              </p>
              <div className="mt-3 p-3 bg-slate-700 rounded font-mono text-sm">
                ds² = -c²dt² + Φ(ρ,t)[dr² + r²dΩ²]
                <br/>
                H₀ = (1/Φ)(∂Φ/∂t) = 2.2×10⁻¹⁸ s⁻¹
              </div>
            </div>
          )}
          {activeTab === 'nucleon' && (
            <div>
              <h3 className="font-semibold mb-2">Nucleon Equilibrium</h3>
              <p className="text-sm text-slate-300">
                Matter maintains constant proper volume through equilibrium between divergence 
                (H₀·r pushing outward) and convergence (G_eff·m/r²c pulling inward). The 
                equilibrium radius determines nucleon size. G_eff at nuclear scales is ~10⁴⁰ 
                times Newton's G — this is the "strong force" in PSK.
              </p>
              <div className="mt-3 p-3 bg-slate-700 rounded font-mono text-sm">
                At equilibrium: H₀·r = G_eff·m/(r²·c)
                <br/>
                G_eff = H₀·r³·c/m ≈ 10⁴⁰·G
              </div>
            </div>
          )}
          {activeTab === 'darkEnergy' && (
            <div>
              <h3 className="font-semibold mb-2">The Dark Energy Illusion</h3>
              <p className="text-sm text-slate-300">
                If coordinate density compounds exponentially while we measure with linear 
                rulers, we infer "acceleration" that isn't physically present. The PSK curve 
                (red) shows d ∝ ln(1+z), while linear expansion (blue) shows d ∝ z. The 
                difference looks like Λ but requires no new physics.
              </p>
              <div className="mt-3 p-3 bg-slate-700 rounded font-mono text-sm">
                Linear: d_L = z (no Λ required)
                <br/>
                PSK: d_PSK = ln(1+z) (geometric compounding)
                <br/>
                Apparent Λ = geometric artifact
              </div>
            </div>
          )}
          {activeTab === 'metric' && (
            <div>
              <h3 className="font-semibold mb-2">Metric Components</h3>
              <p className="text-sm text-slate-300">
                The PSK metric near a point mass is mathematically identical to Schwarzschild — 
                same g_tt, same g_rr, same Christoffel symbols. The difference is ontological: 
                these aren't spacetime curvature but density gradients (wakes) in flat space.
              </p>
              <div className="mt-3 p-3 bg-slate-700 rounded font-mono text-sm">
                g_tt = 1 - r_s/r (time component)
                <br/>
                g_rr = (1 - r_s/r)⁻¹ (radial component)
                <br/>
                Γʳₜₜ = r_s(r-r_s)/(2r³) (geodesic deviation)
              </div>
            </div>
          )}
        </div>
        
        {/* Status summary */}
        <div className="mt-6 text-center text-slate-400 text-sm">
          <p>PSK 3.0 Development Framework • Claude-Gemini Synthesis</p>
          <p>Mathematical tractability + Conceptual coherence</p>
        </div>
      </div>
    </div>
  );
};

export default PSKSimulator;
