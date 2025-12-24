import React, { useState, useEffect, useRef } from 'react';

const PSKSimulator = () => {
  const [activeTab, setActiveTab] = useState('jwst');
  const canvasRef = useRef(null);
  
  // Physical constants
  const H0 = 2.2e-18;  // Hubble parameter (1/s)
  const H0_inv_Gyr = 14.4; // 1/H0 in Gyr
  const c = 299792458;
  
  // Simulation parameters
  const [params, setParams] = useState({
    redshift: 10,
    omega_m: 0.3,
    omega_lambda: 0.7,
    sn_duration: 20, // days
  });

  // ΛCDM lookback time calculation
  const calcLCDMLookback = (z, omega_m, omega_lambda) => {
    const steps = 1000;
    let integral = 0;
    for (let i = 0; i < steps; i++) {
      const z_i = z * (i + 0.5) / steps;
      const E_z = Math.sqrt(omega_m * Math.pow(1 + z_i, 3) + omega_lambda);
      integral += 1 / ((1 + z_i) * E_z);
    }
    integral *= z / steps;
    return H0_inv_Gyr * integral;
  };

  // ΛCDM age at redshift z
  const calcLCDMAge = (z, omega_m, omega_lambda) => {
    const t_now = 13.8; // Gyr (current age)
    const lookback = calcLCDMLookback(z, omega_m, omega_lambda);
    return t_now - lookback;
  };

  // PSK coordinate time
  const calcPSKCoordTime = (z) => {
    return H0_inv_Gyr * Math.log(1 + z);
  };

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
      case 'jwst':
        drawJWSTAgeComparison(ctx, width, height);
        break;
      case 'supernova':
        drawSupernovaStretching(ctx, width, height);
        break;
      case 'wake':
        drawWakeDerivation(ctx, width, height);
        break;
      case 'statemapping':
        drawStateMappingMechanism(ctx, width, height);
        break;
    }
  };

  const drawJWSTAgeComparison = (ctx, width, height) => {
    const z_max = 25;
    const points = 100;
    
    // Calculate ages for range of redshifts
    const data = [];
    let max_psk = 0;
    for (let i = 1; i <= points; i++) {
      const z = (i / points) * z_max;
      const lcdm_age = calcLCDMAge(z, params.omega_m, params.omega_lambda);
      const psk_coord = calcPSKCoordTime(z);
      max_psk = Math.max(max_psk, psk_coord);
      data.push({ z, lcdm_age: Math.max(0, lcdm_age), psk_coord });
    }
    
    const plotHeight = height - 100;
    const plotWidth = width - 100;
    const y_max = 50; // Gyr
    
    // Draw ΛCDM age curve
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 80 + plotWidth * (pt.z / z_max);
      const y = height - 60 - plotHeight * (pt.lcdm_age / y_max);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Draw PSK coordinate time curve
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 80 + plotWidth * (pt.z / z_max);
      const y = height - 60 - plotHeight * (pt.psk_coord / y_max);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Mark current redshift
    const current_lcdm = calcLCDMAge(params.redshift, params.omega_m, params.omega_lambda);
    const current_psk = calcPSKCoordTime(params.redshift);
    const x_current = 80 + plotWidth * (params.redshift / z_max);
    
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(x_current, 40);
    ctx.lineTo(x_current, height - 60);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Data points at current z
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(x_current, height - 60 - plotHeight * (current_lcdm / y_max), 6, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(x_current, height - 60 - plotHeight * (current_psk / y_max), 6, 0, 2 * Math.PI);
    ctx.fill();
    
    // Axis labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('Redshift z', width/2 - 30, height - 15);
    ctx.save();
    ctx.translate(15, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Time (Gyr)', -30, 0);
    ctx.restore();
    
    // Y-axis tick labels
    for (let i = 0; i <= 5; i++) {
      const y_val = i * 10;
      const y_pos = height - 60 - plotHeight * (y_val / y_max);
      ctx.fillText(y_val.toString(), 50, y_pos + 4);
    }
    
    // X-axis tick labels
    for (let i = 0; i <= 5; i++) {
      const z_val = i * 5;
      const x_pos = 80 + plotWidth * (z_val / z_max);
      ctx.fillText(z_val.toString(), x_pos - 5, height - 45);
    }
    
    // Legend
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - 180, 50, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('ΛCDM Age', width - 160, 62);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 180, 70, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('PSK Coord Time', width - 160, 82);
    
    // Current values box
    ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
    ctx.fillRect(width - 200, 100, 180, 80);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(width - 200, 100, 180, 80);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(`z = ${params.redshift.toFixed(1)}`, width - 190, 120);
    ctx.font = '11px monospace';
    ctx.fillStyle = '#3b82f6';
    ctx.fillText(`ΛCDM: ${current_lcdm.toFixed(2)} Gyr`, width - 190, 140);
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`PSK:  ${current_psk.toFixed(2)} Gyr`, width - 190, 155);
    ctx.fillStyle = '#22c55e';
    ctx.fillText(`Ratio: ${(current_psk / Math.max(current_lcdm, 0.01)).toFixed(1)}×`, width - 190, 170);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('JWST Early Galaxy Problem: Time Available for Evolution', width/2 - 180, 25);
  };

  const drawSupernovaStretching = (ctx, width, height) => {
    const z = params.redshift;
    const stretch_factor = 1 + z;
    const duration_rest = params.sn_duration;
    const duration_observed = duration_rest * stretch_factor;
    
    const plotWidth = width - 120;
    const plotHeight = height - 120;
    const t_max = Math.max(duration_observed * 1.3, 100);
    
    // Draw rest-frame light curve (Gaussian-ish)
    const drawLightCurve = (x_offset, duration, color, label) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      const points = 200;
      for (let i = 0; i <= points; i++) {
        const t = (i / points) * t_max;
        const t_rel = (t - duration/2) / (duration/4);
        const flux = Math.exp(-0.5 * t_rel * t_rel);
        const x = 80 + plotWidth * (t / t_max);
        const y = height - 80 - plotHeight * 0.8 * flux;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      
      // Label
      ctx.fillStyle = color;
      ctx.font = '11px monospace';
      ctx.fillText(label, 85, height - 80 - plotHeight * 0.85 + x_offset);
    };
    
    drawLightCurve(0, duration_rest, '#3b82f6', `Rest frame (${duration_rest}d)`);
    drawLightCurve(15, duration_observed, '#ef4444', `Observed (${duration_observed.toFixed(0)}d)`);
    
    // Draw width markers
    const drawMarker = (duration, y_offset, color) => {
      const x_start = 80 + plotWidth * ((duration/2 - duration/4) / t_max);
      const x_end = 80 + plotWidth * ((duration/2 + duration/4) / t_max);
      const y = height - 80 - plotHeight * 0.5 + y_offset;
      
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x_start, y - 10);
      ctx.lineTo(x_start, y + 10);
      ctx.moveTo(x_start, y);
      ctx.lineTo(x_end, y);
      ctx.moveTo(x_end, y - 10);
      ctx.lineTo(x_end, y + 10);
      ctx.stroke();
    };
    
    drawMarker(duration_rest, -20, '#3b82f6');
    drawMarker(duration_observed, 20, '#ef4444');
    
    // Axis labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('Time (days)', width/2 - 30, height - 30);
    ctx.save();
    ctx.translate(25, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Flux', -15, 0);
    ctx.restore();
    
    // Explanation box
    ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
    ctx.fillRect(width - 250, 50, 230, 130);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(width - 250, 50, 230, 130);
    
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('State-Mapping Mechanism', width - 240, 70);
    ctx.font = '10px monospace';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`Redshift z = ${z.toFixed(1)}`, width - 240, 90);
    ctx.fillText(`Stretch factor = ${stretch_factor.toFixed(2)}`, width - 240, 105);
    ctx.fillText('', width - 240, 120);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Emission encoded at ρ_s', width - 240, 135);
    ctx.fillText('Decoded at ρ_o = ρ_s(1+z)', width - 240, 150);
    ctx.fillText('Duration × (1+z)', width - 240, 165);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Supernova Time Dilation: State-Mapping Explanation', width/2 - 180, 25);
  };

  const drawWakeDerivation = (ctx, width, height) => {
    const r_min = 1;
    const r_max = 20;
    const r_s = 2; // Schwarzschild radius (normalized)
    const points = 100;
    
    const plotWidth = width - 120;
    const plotHeight = height - 120;
    
    // Calculate wake velocity components
    const data = [];
    let v_max = 0;
    for (let i = 0; i <= points; i++) {
      const r = r_min + (i / points) * (r_max - r_min);
      const v_conv = r_s / (r * r);  // GM/(c*r²) normalized
      const v_div = 0.05 * r;         // H₀*r/3 normalized
      const v_net = v_div - v_conv;
      v_max = Math.max(v_max, Math.abs(v_conv), Math.abs(v_div));
      data.push({ r, v_conv, v_div, v_net });
    }
    
    // Normalize
    data.forEach(pt => {
      pt.v_conv /= v_max;
      pt.v_div /= v_max;
      pt.v_net_norm = (pt.v_div - pt.v_conv) / v_max;
    });
    
    // Draw convergence (inward)
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 80 + plotWidth * ((pt.r - r_min) / (r_max - r_min));
      const y = height/2 - (plotHeight/2 - 20) * pt.v_conv;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw divergence (outward)
    ctx.strokeStyle = '#3b82f6';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    data.forEach((pt, i) => {
      const x = 80 + plotWidth * ((pt.r - r_min) / (r_max - r_min));
      const y = height/2 - (plotHeight/2 - 20) * pt.v_div;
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
      const x = 80 + plotWidth * ((pt.r - r_min) / (r_max - r_min));
      const y = height/2 - (plotHeight/2 - 20) * pt.v_net_norm;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Zero line
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(80, height/2);
    ctx.lineTo(width - 40, height/2);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw matter "sink" symbol
    ctx.fillStyle = '#a855f7';
    ctx.beginPath();
    ctx.arc(80 + plotWidth * 0.05, height/2, 15, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('M', 80 + plotWidth * 0.05 - 6, height/2 + 5);
    
    // Axis labels
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px monospace';
    ctx.fillText('Radius r/r_s', width/2 - 30, height - 30);
    ctx.save();
    ctx.translate(25, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Flow Velocity', -40, 0);
    ctx.restore();
    
    // Legend
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 200, 50, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Convergence (GM/cr²)', width - 180, 62);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - 200, 70, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Divergence (H₀r/3)', width - 180, 82);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(width - 200, 90, 15, 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Net Wake Flow', width - 180, 102);
    
    // Equation box
    ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
    ctx.fillRect(80, height - 115, 280, 50);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(80, height - 115, 280, 50);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '11px monospace';
    ctx.fillText('v(r) = GM/(c·r²) - H₀r/3', 95, height - 95);
    ctx.fillText('∇ρ = -GMρ₀/(c²r²) r̂  [DERIVED]', 95, height - 78);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Wake Derivation: Matter as Coordinate Sink', width/2 - 150, 25);
  };

  const drawStateMappingMechanism = (ctx, width, height) => {
    const z = params.redshift;
    
    // Draw two density states
    const centerY = height / 2;
    const spacing = 180;
    
    // Source (past, sparser)
    ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
    ctx.beginPath();
    ctx.arc(200, centerY, 80, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw sparse grid pattern
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.4)';
    ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i++) {
      for (let j = -3; j <= 3; j++) {
        const x = 200 + i * 20;
        const y = centerY + j * 20;
        if (Math.sqrt((x-200)**2 + (y-centerY)**2) < 70) {
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
    }
    
    ctx.fillStyle = '#3b82f6';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('Source (ρ_s)', 165, centerY + 100);
    ctx.font = '10px monospace';
    ctx.fillText('Emission rate: H₀ρ_s', 150, centerY + 115);
    
    // Observer (now, denser)
    ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
    ctx.beginPath();
    ctx.arc(500, centerY, 80, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw dense grid pattern
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
    for (let i = -5; i <= 5; i++) {
      for (let j = -5; j <= 5; j++) {
        const x = 500 + i * 12;
        const y = centerY + j * 12;
        if (Math.sqrt((x-500)**2 + (y-centerY)**2) < 70) {
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
    }
    
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('Observer (ρ_o)', 460, centerY + 100);
    ctx.font = '10px monospace';
    ctx.fillText('Decode rate: H₀ρ_o', 450, centerY + 115);
    
    // State-mapping connection (wavy line)
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(280, centerY);
    for (let x = 280; x <= 420; x += 5) {
      const wave = 10 * Math.sin((x - 280) * 0.1);
      ctx.lineTo(x, centerY + wave);
    }
    ctx.stroke();
    
    // Arrow
    ctx.beginPath();
    ctx.moveTo(420, centerY);
    ctx.lineTo(410, centerY - 8);
    ctx.lineTo(410, centerY + 8);
    ctx.closePath();
    ctx.fillStyle = '#22c55e';
    ctx.fill();
    
    ctx.fillStyle = '#22c55e';
    ctx.font = '11px monospace';
    ctx.fillText('State-Mapping', 320, centerY - 30);
    
    // Explanation box
    ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
    ctx.fillRect(100, 50, 500, 90);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(100, 50, 500, 90);
    
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('The (1+z) Stretching Mechanism', 110, 70);
    ctx.font = '11px monospace';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(`1. Source emits signal over duration Δτ_s, encoding at density rate H₀ρ_s`, 110, 90);
    ctx.fillText(`2. Observer receives state-map, decodes at density rate H₀ρ_o = H₀ρ_s(1+z)`, 110, 105);
    ctx.fillText(`3. Observed duration: Δτ_o = Δτ_s × (ρ_o/ρ_s) = Δτ_s × (1+z)`, 110, 120);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`   → At z = ${z.toFixed(1)}: signal stretched by factor ${(1+z).toFixed(1)}`, 110, 135);
    
    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('State-Mapping: How PSK Explains Time Stretching Without Time Dilation', width/2 - 230, 25);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-1 text-center">PSK 3.1 Interactive Simulator</h1>
        <p className="text-slate-400 text-center text-sm mb-4">Critical Gap Analysis: JWST Ages, Supernova Stretching, Wake Derivation</p>
        
        {/* Tab navigation */}
        <div className="flex gap-2 mb-4 justify-center flex-wrap">
          {[
            { id: 'jwst', label: 'JWST Ages' },
            { id: 'supernova', label: 'SN Stretching' },
            { id: 'wake', label: 'Wake Derivation' },
            { id: 'statemapping', label: 'State-Mapping' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg transition-colors text-sm ${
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
        <div className="bg-slate-800 rounded-lg p-3 mb-4">
          <canvas 
            ref={canvasRef} 
            width={700} 
            height={400}
            className="w-full"
          />
        </div>
        
        {/* Parameters */}
        <div className="bg-slate-800 rounded-lg p-4 mb-4">
          <h3 className="font-semibold mb-3 text-sm">Parameters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Redshift z</label>
              <input
                type="range"
                min="0.5"
                max="20"
                step="0.1"
                value={params.redshift}
                onChange={(e) => setParams({...params, redshift: Number(e.target.value)})}
                className="w-full"
              />
              <span className="text-sm">z = {params.redshift.toFixed(1)}</span>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">SN Rest Duration (days)</label>
              <input
                type="range"
                min="10"
                max="50"
                step="1"
                value={params.sn_duration}
                onChange={(e) => setParams({...params, sn_duration: Number(e.target.value)})}
                className="w-full"
              />
              <span className="text-sm">{params.sn_duration} days</span>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Ω_m (ΛCDM)</label>
              <input
                type="range"
                min="0.1"
                max="0.5"
                step="0.01"
                value={params.omega_m}
                onChange={(e) => setParams({...params, omega_m: Number(e.target.value), omega_lambda: 1 - Number(e.target.value)})}
                className="w-full"
              />
              <span className="text-sm">Ω_m = {params.omega_m.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        {/* Info panels */}
        <div className="bg-slate-800 rounded-lg p-4">
          {activeTab === 'jwst' && (
            <div className="text-sm">
              <h3 className="font-semibold mb-2">The JWST Early Galaxy Problem</h3>
              <p className="text-slate-300 mb-2">
                JWST observes galaxies at z &gt; 10 that appear "too mature, too early" — they have 
                stellar masses and metallicities that shouldn't be possible if only ~500 Myr have 
                elapsed since the Big Bang.
              </p>
              <p className="text-slate-300">
                <span className="text-blue-400">ΛCDM:</span> t = {calcLCDMAge(params.redshift, params.omega_m, params.omega_lambda).toFixed(2)} Gyr since Big Bang<br/>
                <span className="text-red-400">PSK:</span> t = {calcPSKCoordTime(params.redshift).toFixed(2)} Gyr of coordinate evolution<br/>
                <span className="text-green-400">Ratio:</span> {(calcPSKCoordTime(params.redshift) / Math.max(calcLCDMAge(params.redshift, params.omega_m, params.omega_lambda), 0.01)).toFixed(1)}× more time for galaxy evolution in PSK
              </p>
            </div>
          )}
          {activeTab === 'supernova' && (
            <div className="text-sm">
              <h3 className="font-semibold mb-2">Supernova Light Curve Stretching</h3>
              <p className="text-slate-300 mb-2">
                Type Ia supernovae at redshift z have light curves stretched by factor (1+z). 
                Standard cosmology attributes this to "cosmological time dilation."
              </p>
              <p className="text-slate-300">
                <span className="text-yellow-400">PSK Resolution:</span> The stretching arises from state-mapping across 
                different coordinate densities. The signal is encoded at ρ_s but decoded at ρ_o = ρ_s(1+z), 
                naturally producing the (1+z) factor without invoking time dilation from recession.
              </p>
            </div>
          )}
          {activeTab === 'wake' && (
            <div className="text-sm">
              <h3 className="font-semibold mb-2">Wake Derivation from First Principles</h3>
              <p className="text-slate-300 mb-2">
                Matter maintaining constant proper volume acts as a "sink" in the coordinate flow. 
                The continuity equation with a point sink yields:
              </p>
              <code className="text-green-400 block mb-2">
                v(r) = GM/(c·r²) - H₀r/3
              </code>
              <p className="text-slate-300">
                The first term dominates near the mass (gravity), the second at cosmic scales (Hubble flow). 
                The density gradient ∇ρ ∝ 1/r² is <span className="text-yellow-400">derived</span>, not assumed.
              </p>
            </div>
          )}
          {activeTab === 'statemapping' && (
            <div className="text-sm">
              <h3 className="font-semibold mb-2">State-Mapping Mechanism</h3>
              <p className="text-slate-300 mb-2">
                In PSK, light is not a "traveling photon" but geometric intersection between 
                density states. The source encodes electromagnetic field configurations into 
                a sequence of density states; the observer reads this sequence at their local 
                density rate.
              </p>
              <p className="text-slate-300">
                <span className="text-blue-400">Sparse grid (source):</span> encodes signal slowly<br/>
                <span className="text-red-400">Dense grid (observer):</span> decodes signal more slowly still<br/>
                <span className="text-green-400">Result:</span> observed duration = emitted duration × (1+z)
              </p>
            </div>
          )}
        </div>
        
        {/* Status */}
        <div className="mt-4 text-center text-slate-500 text-xs">
          <p>PSK 3.1 • Claude-Gemini Synthesis • Critical Gap Analysis</p>
        </div>
      </div>
    </div>
  );
};

export default PSKSimulator;
