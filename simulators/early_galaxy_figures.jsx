import React, { useState, useEffect, useRef } from 'react';

const EarlyGalaxyFigures = () => {
  const [activeTab, setActiveTab] = useState('main');
  const canvasRef = useRef(null);
  
  // Physical constants
  const H0_inv_Gyr = 14.4;
  
  // JWST Objects
  const jwstObjects = [
    { name: 'JADES-GS-z14-0', z: 14.2, mass: '10⁸ M☉', color: '#ef4444' },
    { name: 'JADES-GS-z13-0', z: 13.2, mass: '10⁸ M☉', color: '#f97316' },
    { name: 'CEERS-93316', z: 11.4, mass: '10⁹ M☉', color: '#eab308' },
    { name: 'GN-z11', z: 10.6, mass: '10⁹ M☉', color: '#22c55e' },
  ];

  const calcLCDMAge = (z) => {
    const omega_m = 0.3, omega_lambda = 0.7;
    const steps = 500;
    let integral = 0;
    for (let i = 0; i < steps; i++) {
      const z_i = z * (i + 0.5) / steps;
      const E_z = Math.sqrt(omega_m * Math.pow(1 + z_i, 3) + omega_lambda);
      integral += 1 / ((1 + z_i) * E_z);
    }
    return 13.8 - H0_inv_Gyr * integral * z / steps;
  };

  const calcPSKTime = (z) => H0_inv_Gyr * Math.log(1 + z);

  useEffect(() => {
    if (canvasRef.current) drawFigure(activeTab);
  }, [activeTab]);

  const drawFigure = (tab) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    switch(tab) {
      case 'main': drawMainComparison(ctx, width, height); break;
      case 'gain': drawGainFactor(ctx, width, height); break;
      case 'objects': drawJWSTObjects(ctx, width, height); break;
    }
  };

  const drawMainComparison = (ctx, width, height) => {
    const margin = { left: 80, right: 40, top: 60, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    
    const z_max = 20;
    const t_max = 50;
    
    // Axes
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(margin.left, margin.top);
    ctx.lineTo(margin.left, height - margin.bottom);
    ctx.lineTo(width - margin.right, height - margin.bottom);
    ctx.stroke();
    
    // Grid
    ctx.strokeStyle = '#e5e5e5';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const x = margin.left + plotWidth * i / 4;
      ctx.beginPath();
      ctx.moveTo(x, margin.top);
      ctx.lineTo(x, height - margin.bottom);
      ctx.stroke();
    }
    for (let i = 1; i <= 5; i++) {
      const y = margin.top + plotHeight * i / 5;
      ctx.beginPath();
      ctx.moveTo(margin.left, y);
      ctx.lineTo(width - margin.right, y);
      ctx.stroke();
    }
    
    // PSK curve
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 1; i <= 100; i++) {
      const z = (i / 100) * z_max;
      const t = calcPSKTime(z);
      const x = margin.left + plotWidth * (z / z_max);
      const y = height - margin.bottom - plotHeight * (t / t_max);
      if (i === 1) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // ΛCDM curve
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 1; i <= 100; i++) {
      const z = (i / 100) * z_max;
      const t = Math.max(0, calcLCDMAge(z));
      const x = margin.left + plotWidth * (z / z_max);
      const y = height - margin.bottom - plotHeight * (t / t_max);
      if (i === 1) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // JWST objects
    jwstObjects.forEach(obj => {
      const x = margin.left + plotWidth * (obj.z / z_max);
      const y_lcdm = height - margin.bottom - plotHeight * (Math.max(0, calcLCDMAge(obj.z)) / t_max);
      const y_psk = height - margin.bottom - plotHeight * (calcPSKTime(obj.z) / t_max);
      
      // Vertical connector
      ctx.strokeStyle = obj.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x, y_lcdm);
      ctx.lineTo(x, y_psk);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Points
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(x, y_lcdm, 6, 0, 2 * Math.PI);
      ctx.fill();
      
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(x, y_psk, 6, 0, 2 * Math.PI);
      ctx.fill();
    });
    
    // Labels
    ctx.fillStyle = '#000000';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Redshift z', width/2, height - 15);
    
    ctx.save();
    ctx.translate(25, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Time Available (Gyr)', 0, 0);
    ctx.restore();
    
    // Tick labels
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 4; i++) {
      const z = i * 5;
      const x = margin.left + plotWidth * (z / z_max);
      ctx.fillText(z.toString(), x, height - margin.bottom + 20);
    }
    
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
      const t = i * 10;
      const y = height - margin.bottom - plotHeight * (t / t_max);
      ctx.fillText(t.toString(), margin.left - 10, y + 4);
    }
    
    // Legend
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(width - 180, margin.top + 10, 20, 3);
    ctx.fillStyle = '#000000';
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('PSK Coordinate Time', width - 155, margin.top + 15);
    
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(width - 180, margin.top + 30, 20, 3);
    ctx.fillStyle = '#000000';
    ctx.fillText('ΛCDM Cosmic Age', width - 155, margin.top + 35);
    
    // Title
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Figure 1: Formation Time vs Redshift', width/2, 30);
    
    // Subtitle
    ctx.font = '12px Arial';
    ctx.fillStyle = '#666666';
    ctx.fillText('JWST objects shown with vertical connectors indicating time gain', width/2, 48);
  };

  const drawGainFactor = (ctx, width, height) => {
    const margin = { left: 80, right: 40, top: 60, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    
    const z_max = 20;
    const gain_max = 200;
    
    // Axes
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(margin.left, margin.top);
    ctx.lineTo(margin.left, height - margin.bottom);
    ctx.lineTo(width - margin.right, height - margin.bottom);
    ctx.stroke();
    
    // Gain curve
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 1; i <= 100; i++) {
      const z = 0.5 + (i / 100) * (z_max - 0.5);
      const lcdm = Math.max(0.01, calcLCDMAge(z));
      const psk = calcPSKTime(z);
      const gain = psk / lcdm;
      const x = margin.left + plotWidth * (z / z_max);
      const y = height - margin.bottom - plotHeight * Math.min(gain, gain_max) / gain_max;
      if (i === 1) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // Unity line
    ctx.strokeStyle = '#9ca3af';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    const y_unity = height - margin.bottom - plotHeight * (1 / gain_max);
    ctx.beginPath();
    ctx.moveTo(margin.left, y_unity);
    ctx.lineTo(width - margin.right, y_unity);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // JWST objects
    jwstObjects.forEach(obj => {
      const lcdm = Math.max(0.01, calcLCDMAge(obj.z));
      const psk = calcPSKTime(obj.z);
      const gain = psk / lcdm;
      const x = margin.left + plotWidth * (obj.z / z_max);
      const y = height - margin.bottom - plotHeight * Math.min(gain, gain_max) / gain_max;
      
      ctx.fillStyle = obj.color;
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, 2 * Math.PI);
      ctx.fill();
      
      ctx.fillStyle = '#000000';
      ctx.font = '10px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`${obj.name.split('-')[0]} (${Math.round(gain)}×)`, x + 12, y + 4);
    });
    
    // Labels
    ctx.fillStyle = '#000000';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Redshift z', width/2, height - 15);
    
    ctx.save();
    ctx.translate(25, height/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Time Gain Factor (PSK / ΛCDM)', 0, 0);
    ctx.restore();
    
    // Tick labels
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 4; i++) {
      const z = i * 5;
      const x = margin.left + plotWidth * (z / z_max);
      ctx.fillText(z.toString(), x, height - margin.bottom + 20);
    }
    
    ctx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) {
      const g = i * 50;
      const y = height - margin.bottom - plotHeight * (g / gain_max);
      ctx.fillText(g.toString() + '×', margin.left - 10, y + 4);
    }
    
    // Title
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Figure 2: Formation Time Gain Factor', width/2, 30);
    
    ctx.font = '12px Arial';
    ctx.fillStyle = '#666666';
    ctx.fillText('PSK provides >70× more time at z > 10', width/2, 48);
  };

  const drawJWSTObjects = (ctx, width, height) => {
    const margin = { left: 60, right: 40, top: 60, bottom: 40 };
    
    // Table header
    const headers = ['Object', 'z', 'ΛCDM Age', 'PSK Time', 'Gain', 'Status'];
    const colWidths = [140, 50, 80, 80, 60, 120];
    const rowHeight = 35;
    
    let x = margin.left;
    ctx.fillStyle = '#1e40af';
    ctx.fillRect(margin.left, margin.top, width - margin.left - margin.right, rowHeight);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'left';
    headers.forEach((h, i) => {
      ctx.fillText(h, x + 10, margin.top + 22);
      x += colWidths[i];
    });
    
    // Data rows
    jwstObjects.forEach((obj, rowIdx) => {
      const y = margin.top + (rowIdx + 1) * rowHeight;
      const lcdm = calcLCDMAge(obj.z);
      const psk = calcPSKTime(obj.z);
      const gain = Math.round(psk / Math.max(lcdm, 0.01));
      
      // Alternating background
      ctx.fillStyle = rowIdx % 2 === 0 ? '#f3f4f6' : '#ffffff';
      ctx.fillRect(margin.left, y, width - margin.left - margin.right, rowHeight);
      
      // Row data
      const data = [
        obj.name,
        obj.z.toFixed(1),
        (lcdm * 1000).toFixed(0) + ' Myr',
        psk.toFixed(1) + ' Gyr',
        gain + '×',
        lcdm < 0.5 ? 'Severe tension' : 'Tension'
      ];
      
      x = margin.left;
      ctx.fillStyle = '#000000';
      ctx.font = '11px Arial';
      data.forEach((d, i) => {
        if (i === 5) {
          ctx.fillStyle = lcdm < 0.35 ? '#dc2626' : '#f97316';
        }
        ctx.fillText(d, x + 10, y + 22);
        x += colWidths[i];
      });
    });
    
    // Border
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 1;
    ctx.strokeRect(margin.left, margin.top, width - margin.left - margin.right, (jwstObjects.length + 1) * rowHeight);
    
    // Horizontal lines
    for (let i = 1; i <= jwstObjects.length; i++) {
      const y = margin.top + i * rowHeight;
      ctx.beginPath();
      ctx.moveTo(margin.left, y);
      ctx.lineTo(width - margin.right, y);
      ctx.stroke();
    }
    
    // Title
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Table 1: JWST High-Redshift Objects', width/2, 30);
    
    // Caption
    ctx.font = '11px Arial';
    ctx.fillStyle = '#666666';
    const captionY = margin.top + (jwstObjects.length + 1) * rowHeight + 30;
    ctx.fillText('All objects show >70× time gain under PSK, resolving the "impossibly early" tension.', width/2, captionY);
    ctx.fillText('ΛCDM ages are insufficient for observed stellar population maturity.', width/2, captionY + 18);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-2">Early Galaxy Paper — Publication Figures</h1>
        <p className="text-gray-600 text-center text-sm mb-6">High-resolution figures for peer review submission</p>
        
        {/* Tabs */}
        <div className="flex gap-2 mb-6 justify-center">
          {[
            { id: 'main', label: 'Fig 1: Time Comparison' },
            { id: 'gain', label: 'Fig 2: Gain Factor' },
            { id: 'objects', label: 'Table 1: JWST Objects' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* Canvas */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <canvas 
            ref={canvasRef} 
            width={700} 
            height={450}
            className="w-full bg-white"
          />
        </div>
        
        {/* Export note */}
        <p className="text-center text-gray-500 text-xs mt-4">
          Figures rendered at 700×450px • Publication-ready format
        </p>
      </div>
    </div>
  );
};

export default EarlyGalaxyFigures;
