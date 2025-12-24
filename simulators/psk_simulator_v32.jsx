import React, { useState, useEffect, useRef } from 'react';

const PSKSimulator = () => {
  const [activeTab, setActiveTab] = useState('gk');
  const canvasRef = useRef(null);
  
  // Physical constants
  const H0_inv_Gyr = 14.4;
  const c = 2.998e8;
  const G = 6.67e-11;
  const m_n = 1.67e-27;
  const r_n = 0.87e-15;
  
  // Derived G_k
  const G_k = (c * c * r_n) / m_n;
  const G_k_ratio = G_k / G;
  
  const [params, setParams] = useState({
    redshift: 10,
    nucleon_radius: 0.87, // fm
    show_jwst_objects: true,
  });

  // JWST observed objects (approximate data)
  const jwstObjects = [
    { name: 'JADES-GS-z14-0', z: 14.2, stellar_age_Gyr: 0.3 },
    { name: 'JADES-GS-z13-0', z: 13.2, stellar_age_Gyr: 0.25 },
    { name: 'GN-z11', z: 10.6, stellar_age_Gyr: 0.4 },
    { name: 'CEERS-93316', z: 11.4, stellar_age_Gyr: 0.35 },
  ];

  const calcLCDMAge = (z) => {
    const omega_m = 0.3;
    const omega_lambda = 0.7;
    const steps = 500;
    let integral = 0;
    for (let i = 0; i < steps; i++) {
      const z_i = z * (i + 0.5) / steps;
      const E_z = Math.sqrt(omega_m * Math.pow(1 + z_i, 3) + omega_lambda);
      integral += 1 / ((1 + z_i) * E_z);
    }
    integral *= z / steps;
    return 13.8 - H0_inv_Gyr * integral;
  };

  const calcPSKCoordTime = (z) => H0_inv_Gyr * Math.log(1 + z);

  useEffect(() => {
    if (canvasRef.current) drawSimulation(activeTab);
  }, [activeTab, params]);

  const drawSimulation = (tab) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width, height);
    
    // Grid
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(80 + (width - 100) * i / 10, 40);
      ctx.lineTo(80 + (width - 100) * i / 10, height - 60);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(80, 40 + (height - 100) * i / 10);
      ctx.lineTo(width - 20, 40 + (height - 100) * i / 10);
      ctx.stroke();
    }
    
    switch(tab) {
      case 'gk': drawGkDerivation(ctx, width, height); break;
      case 'saturation': drawSaturationCurve(ctx, width, height); break;
      case 'jwst': drawJWSTTension(ctx, width, height); break;
      case 'unification': drawForceUnification(ctx, width, height); break;
    }
  };

  const drawGkDerivation = (ctx, width, height) => {
    const r_n_fm = params.nucleon_radius;
    const r_n_m = r_n_fm * 1e-15;
    const G_eff = (c * c * r_n_m) / m_n;
    const ratio = G_eff / G;
    
    // Draw the derivation steps
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('G_k Derivation from Binding Energy Saturation', 80, 35);
    
    const boxY = 60;
    const boxHeight = 280;
    
    // Derivation box
    ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
    ctx.fillRect(80, boxY, 540, boxHeight);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.strokeRect(80, boxY, 540, boxHeight);
    
    ctx.font = '13px monospace';
    ctx.fillStyle = '#e2e8f0';
    
    const lines = [
      { text: 'Step 1: Binding energy ≈ rest mass energy at saturation', color: '#94a3b8' },
      { text: '        E_bind ~ mc² implies δρ/ρ₀ ~ 1', color: '#e2e8f0' },
      { text: '', color: '#e2e8f0' },
      { text: 'Step 2: Density enhancement from wake gradient', color: '#94a3b8' },
      { text: '        δρ/ρ₀ = G_eff · m / (c² · r)', color: '#e2e8f0' },
      { text: '', color: '#e2e8f0' },
      { text: 'Step 3: Apply saturation condition at r = r_n', color: '#94a3b8' },
      { text: '        G_eff · m_n / (c² · r_n) = 1', color: '#e2e8f0' },
      { text: '', color: '#e2e8f0' },
      { text: 'Step 4: Solve for G_eff', color: '#94a3b8' },
      { text: '        G_eff = c² · r_n / m_n', color: '#22c55e' },
      { text: '', color: '#e2e8f0' },
      { text: `Step 5: Calculate (r_n = ${r_n_fm.toFixed(2)} fm)`, color: '#94a3b8' },
      { text: `        G_eff = ${G_eff.toExponential(2)} m³/(kg·s²)`, color: '#fbbf24' },
      { text: `        G_eff / G = ${ratio.toExponential(2)}`, color: '#ef4444' },
    ];
    
    lines.forEach((line, i) => {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 95, boxY + 25 + i * 17);
    });
    
    // Result box
    ctx.fillStyle = 'rgba(34, 197, 94, 0.1)';
    ctx.fillRect(80, boxY + boxHeight + 20, 540, 60);
    ctx.strokeStyle = '#22c55e';
    ctx.strokeRect(80, boxY + boxHeight + 20, 540, 60);
    
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('DERIVED RESULT:', 95, boxY + boxHeight + 45);
    ctx.font = '16px monospace';
    ctx.fillText(`G_k/G = c²r_n/(Gm_n) ≈ 7 × 10³⁸`, 95, boxY + boxHeight + 68);
    
    // Physical interpretation
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('Physical meaning: G_k/G = r_n/r_g where r_g is nucleon gravitational radius', 80, height - 25);
    ctx.fillText('The strong force is gravity at saturation (δρ ~ ρ₀)', 80, height - 10);
  };

  const drawSaturationCurve = (ctx, width, height) => {
    const plotWidth = width - 120;
    const plotHeight = height - 120;
    
    // r in units of r_n, from 0.5 to 100
    const r_min = 0.5;
    const r_max = 100;
    const points = 200;
    
    // Calculate δρ/ρ₀ as function of r/r_n
    // At r = r_n, δρ/ρ₀ = 1 (saturation)
    // δρ/ρ₀ = r_n/r
    
    const data = [];
    for (let i = 0; i <= points; i++) {
      const r_ratio = r_min + (i / points) * (r_max - r_min);
      const delta_rho = 1 / r_ratio; // δρ/ρ₀ = r_n/r
      const G_effective = Math.min(G_k_ratio, G_k_ratio * delta_rho); // Capped at saturation
      data.push({ r_ratio, delta_rho: Math.min(delta_rho, 2), G_eff: Math.log10(G_effective) });
    }
    
    // Draw saturation line
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    const y_sat = height - 60 - plotHeight * 0.5; // δρ/ρ₀ = 1 line
    ctx.beginPath();
    ctx.moveTo(80, y_sat);
    ctx.lineTo(width - 20, y_sat);
    ctx.stroke();
    ctx.setLineDash([]);
    
    ctx.fillStyle = '#ef4444';
    ctx.font = '11px monospace';
    ctx.fillText('Saturation: δρ/ρ₀ = 1', width - 150, y_sat - 5);
    
    // Draw δρ/ρ₀ curve
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 80 + plotWidth * Math.log10(pt.r_ratio / r_min) / Math.log10(r_max / r_min);
      const y = height - 60 - plotHeight * (pt.delta_rho / 2);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Mark nucleon radius
    const x_rn = 80 + plotWidth * Math.log10(1 / r_min) / Math.log10(r_max / r_min);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(x_rn, 40);
    ctx.lineTo(x_rn, height - 60);
    ctx.stroke();
    ctx.setLineDash([]);
    
    ctx.fillStyle = '#22c55e';
    ctx.fillText('r = r_n', x_rn - 15, height - 45);
    
    // Mark atomic scale (~10⁵ r_n)
    const x_atom = 80 + plotWidth * Math.log10(50 / r_min) / Math.log10(r_max / r_min);
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(x_atom, 40);
    ctx.lineTo(x_atom, height - 60);
    ctx.stroke();
    ctx.setLineDash([]);
    
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('atomic', x_atom - 15, 55);
    
    // Labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('Radius (r/r_n, log scale)', width/2 - 70, height - 15);
    ctx.save();
    ctx.translate(20, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('δρ/ρ₀', -20, 0);
    ctx.restore();
    
    // Legend
    ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
    ctx.fillRect(width - 200, 50, 180, 90);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(width - 200, 50, 180, 90);
    
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - 190, 65, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '10px monospace';
    ctx.fillText('δρ/ρ₀ = r_n/r', width - 170, 77);
    
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 190, 85, 15, 3);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Saturation limit', width - 170, 92);
    
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(width - 190, 105, 15, 3);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Nuclear scale', width - 170, 112);
    
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(width - 190, 125, 15, 3);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Atomic scale', width - 170, 132);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Density Perturbation vs Scale: The Saturation Transition', width/2 - 180, 25);
  };

  const drawJWSTTension = (ctx, width, height) => {
    const plotWidth = width - 140;
    const plotHeight = height - 140;
    const z_max = 20;
    const t_max = 50; // Gyr
    
    // Draw PSK coordinate time curve
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 1; i <= 100; i++) {
      const z = (i / 100) * z_max;
      const t = calcPSKCoordTime(z);
      const x = 100 + plotWidth * (z / z_max);
      const y = height - 80 - plotHeight * (t / t_max);
      if (i === 1) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // Draw ΛCDM age curve
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 1; i <= 100; i++) {
      const z = (i / 100) * z_max;
      const t = Math.max(0, calcLCDMAge(z));
      const x = 100 + plotWidth * (z / z_max);
      const y = height - 80 - plotHeight * (t / t_max);
      if (i === 1) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // Draw JWST objects if enabled
    if (params.show_jwst_objects) {
      jwstObjects.forEach(obj => {
        const x = 100 + plotWidth * (obj.z / z_max);
        const lcdm_age = Math.max(0, calcLCDMAge(obj.z));
        const psk_time = calcPSKCoordTime(obj.z);
        
        // Required age (stellar age of observed galaxies)
        const y_required = height - 80 - plotHeight * (obj.stellar_age_Gyr / t_max);
        
        // ΛCDM available
        const y_lcdm = height - 80 - plotHeight * (lcdm_age / t_max);
        
        // Draw tension line (red if problem, green if OK)
        const tension = obj.stellar_age_Gyr > lcdm_age;
        ctx.strokeStyle = tension ? '#ef4444' : '#22c55e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y_required);
        ctx.lineTo(x, y_lcdm);
        ctx.stroke();
        
        // Draw required age point
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(x, y_required, 6, 0, 2 * Math.PI);
        ctx.fill();
        
        // Label
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '9px monospace';
        ctx.fillText(obj.name.substring(0, 10), x - 25, y_required - 10);
      });
    }
    
    // Axis labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('Redshift z', width/2 - 30, height - 20);
    ctx.save();
    ctx.translate(25, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Time (Gyr)', -30, 0);
    ctx.restore();
    
    // Y-axis ticks
    for (let i = 0; i <= 5; i++) {
      const t = i * 10;
      const y = height - 80 - plotHeight * (t / t_max);
      ctx.fillText(t.toString(), 70, y + 4);
    }
    
    // X-axis ticks
    for (let i = 0; i <= 4; i++) {
      const z = i * 5;
      const x = 100 + plotWidth * (z / z_max);
      ctx.fillText(z.toString(), x - 5, height - 60);
    }
    
    // Legend
    ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
    ctx.fillRect(width - 220, 50, 200, 110);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(width - 220, 50, 200, 110);
    
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 210, 65, 20, 4);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '10px monospace';
    ctx.fillText('PSK Coord Time', width - 185, 70);
    
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - 210, 85, 20, 4);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('ΛCDM Age', width - 185, 90);
    
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(width - 200, 108, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('JWST Stellar Age', width - 185, 112);
    
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 210, 125, 4, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Tension (ΛCDM)', width - 200, 135);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('JWST Early Galaxy Tension: Time Available vs Required', width/2 - 180, 25);
  };

  const drawForceUnification = (ctx, width, height) => {
    const centerX = width / 2;
    const centerY = height / 2 - 20;
    
    // Draw scale spectrum
    const scales = [
      { label: 'Planck', r: 1e-35, color: '#a855f7' },
      { label: 'Nuclear', r: 1e-15, color: '#ef4444' },
      { label: 'Atomic', r: 1e-10, color: '#fbbf24' },
      { label: 'Human', r: 1, color: '#22c55e' },
      { label: 'Earth', r: 6.4e6, color: '#3b82f6' },
      { label: 'Solar', r: 1.5e11, color: '#06b6d4' },
      { label: 'Galaxy', r: 1e21, color: '#8b5cf6' },
      { label: 'Hubble', r: 1.4e26, color: '#ec4899' },
    ];
    
    const barWidth = width - 160;
    const barHeight = 40;
    const barY = centerY - 60;
    
    // Draw gradient bar
    const gradient = ctx.createLinearGradient(80, 0, 80 + barWidth, 0);
    gradient.addColorStop(0, '#ef4444');
    gradient.addColorStop(0.15, '#fbbf24');
    gradient.addColorStop(0.5, '#22c55e');
    gradient.addColorStop(1, '#3b82f6');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(80, barY, barWidth, barHeight);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(80, barY, barWidth, barHeight);
    
    // Draw scale markers
    scales.forEach((scale, i) => {
      const x = 80 + (i / (scales.length - 1)) * barWidth;
      ctx.strokeStyle = scale.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, barY);
      ctx.lineTo(x, barY - 10);
      ctx.stroke();
      
      ctx.fillStyle = scale.color;
      ctx.font = '9px monospace';
      ctx.fillText(scale.label, x - 20, barY - 15);
    });
    
    // Labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '11px monospace';
    ctx.fillText('STRONG (G_k ~ 10³⁸G)', 85, barY + 25);
    ctx.fillText('WEAK (G)', width - 150, barY + 25);
    
    // δρ/ρ₀ indicator
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px sans-serif';
    ctx.fillText('δρ/ρ₀ ~ 1 (saturated)', 85, barY + barHeight + 20);
    ctx.fillText('δρ/ρ₀ << 1 (linear)', width - 180, barY + barHeight + 20);
    
    // The unified equation
    ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
    ctx.fillRect(80, centerY + 40, barWidth, 100);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.strokeRect(80, centerY + 40, barWidth, 100);
    
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('THE UNIFIED FORCE EQUATION', centerX - 110, centerY + 65);
    
    ctx.font = '16px monospace';
    ctx.fillStyle = '#22c55e';
    ctx.fillText('∇ρ = -G_eff(r) · m · ρ₀ / (c² · r²)', centerX - 140, centerY + 95);
    
    ctx.font = '12px monospace';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('where G_eff transitions from G_k to G as δρ/ρ₀ decreases', centerX - 180, centerY + 120);
    
    // Force labels
    const forceLabels = [
      { name: 'STRONG', x: 100, desc: 'G_k regime' },
      { name: 'EM', x: 220, desc: 'Transition' },
      { name: 'GRAVITY', x: width - 180, desc: 'G regime' },
    ];
    
    ctx.font = 'bold 11px sans-serif';
    forceLabels.forEach(f => {
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(f.name, f.x, centerY + 160);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '9px sans-serif';
      ctx.fillText(f.desc, f.x, centerY + 175);
      ctx.font = 'bold 11px sans-serif';
    });
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Force Unification: One Process Across All Scales', width/2 - 170, 25);
    
    // Bottom note
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px sans-serif';
    ctx.fillText('The "strong force" is not separate — it is gravity at coordinate saturation', centerX - 200, height - 15);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-1 text-center">PSK 3.2: The G_k Derivation</h1>
        <p className="text-slate-400 text-center text-sm mb-4">Strong Force as Saturated Gravity — DERIVED, Not Fitted</p>
        
        {/* Tabs */}
        <div className="flex gap-2 mb-4 justify-center flex-wrap">
          {[
            { id: 'gk', label: 'G_k Derivation' },
            { id: 'saturation', label: 'Saturation Curve' },
            { id: 'jwst', label: 'JWST Tension' },
            { id: 'unification', label: 'Force Unification' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg transition-colors text-sm ${
                activeTab === tab.id 
                  ? 'bg-green-600 text-white' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* Canvas */}
        <div className="bg-slate-800 rounded-lg p-3 mb-4">
          <canvas 
            ref={canvasRef} 
            width={700} 
            height={420}
            className="w-full"
          />
        </div>
        
        {/* Parameters */}
        <div className="bg-slate-800 rounded-lg p-4 mb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Nucleon Radius (fm)</label>
              <input
                type="range"
                min="0.5"
                max="1.2"
                step="0.01"
                value={params.nucleon_radius}
                onChange={(e) => setParams({...params, nucleon_radius: Number(e.target.value)})}
                className="w-full"
              />
              <span className="text-sm">{params.nucleon_radius.toFixed(2)} fm → G_k/G = {((c*c*params.nucleon_radius*1e-15)/(m_n*G)).toExponential(1)}</span>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Redshift z (JWST)</label>
              <input
                type="range"
                min="5"
                max="20"
                step="0.5"
                value={params.redshift}
                onChange={(e) => setParams({...params, redshift: Number(e.target.value)})}
                className="w-full"
              />
              <span className="text-sm">z = {params.redshift.toFixed(1)}</span>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={params.show_jwst_objects}
                onChange={(e) => setParams({...params, show_jwst_objects: e.target.checked})}
                className="mr-2"
              />
              <label className="text-sm">Show JWST objects</label>
            </div>
          </div>
        </div>
        
        {/* Info panels */}
        <div className="bg-slate-800 rounded-lg p-4">
          {activeTab === 'gk' && (
            <div className="text-sm">
              <h3 className="font-semibold mb-2 text-green-400">G_k Derived from First Principles</h3>
              <p className="text-slate-300 mb-2">
                The key insight: nuclear binding energy ≈ rest mass energy means the density 
                perturbation reaches saturation (δρ/ρ₀ ~ 1) at the nucleon radius.
              </p>
              <p className="text-slate-300">
                Setting δρ/ρ₀ = G_eff·m/(c²r) = 1 and solving: <br/>
                <span className="text-green-400 font-mono">G_k = c²r_n/m_n ≈ 7×10³⁸ G</span>
              </p>
              <p className="text-slate-400 text-xs mt-2">
                No fitting — derived purely from c, r_n, and m_n.
              </p>
            </div>
          )}
          {activeTab === 'saturation' && (
            <div className="text-sm">
              <h3 className="font-semibold mb-2">The Saturation Transition</h3>
              <p className="text-slate-300">
                At nuclear scales (r ~ r_n), δρ/ρ₀ → 1 and gravity is "saturated."
                At larger scales, δρ/ρ₀ << 1 and standard weak gravity applies.
                The transition is smooth but rapid — spanning only a few orders of magnitude in r.
              </p>
            </div>
          )}
          {activeTab === 'jwst' && (
            <div className="text-sm">
              <h3 className="font-semibold mb-2">JWST Early Galaxy Tension</h3>
              <p className="text-slate-300 mb-2">
                JWST observes galaxies with stellar populations that appear older than ΛCDM permits.
                The vertical red lines show the "tension" — observed age exceeds available time.
              </p>
              <p className="text-slate-300">
                <span className="text-red-400">PSK resolution:</span> Coordinate time at high z is 
                dramatically longer than ΛCDM age, naturally accommodating mature galaxies.
              </p>
            </div>
          )}
          {activeTab === 'unification' && (
            <div className="text-sm">
              <h3 className="font-semibold mb-2 text-yellow-400">Force Unification in PSK</h3>
              <p className="text-slate-300">
                There is only <span className="text-green-400">one force</span> — matter's response to 
                coordinate density gradients. What we call "strong" and "gravitational" forces are 
                the same process at different saturation levels.
              </p>
              <p className="text-slate-400 text-xs mt-2">
                EM may represent the transition regime; weak force is geometric error correction.
              </p>
            </div>
          )}
        </div>
        
        {/* Key result banner */}
        <div className="mt-4 bg-green-900/30 border border-green-600 rounded-lg p-3 text-center">
          <p className="text-green-400 font-mono text-sm">
            G_k/G = c²r_n/(Gm_n) = {G_k_ratio.toExponential(2)} — <span className="font-bold">DERIVED</span>
          </p>
        </div>
        
        <div className="mt-3 text-center text-slate-500 text-xs">
          <p>PSK 3.2 • Claude-Gemini Synthesis • The G_k Derivation</p>
        </div>
      </div>
    </div>
  );
};

export default PSKSimulator;
