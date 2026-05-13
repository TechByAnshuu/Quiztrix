function renderLeaderboard() {
  const screen = document.getElementById('screen-leaderboard');
  
  // Base colors mapped to constraints
  const bg = '#0D1117';
  const cardBg = '#1A1A22';
  const border = '#2A2A35';
  const orange = '#F96A2F';
  const textPri = '#FFFFFF';
  const textSec = '#9999AA';
  
  screen.style.cssText = `min-height:100vh;padding-bottom:100px;font-family:var(--font-heading)`;
  screen.innerHTML = '';

  const glassBox = document.createElement('div');
  glassBox.style.cssText = `
    background:rgba(255,255,255,0.04);
    backdrop-filter:blur(24px);
    -webkit-backdrop-filter:blur(24px);
    border:1px solid rgba(255,255,255,0.10);
    border-radius:24px;
    padding:24px;
    max-width:800px;
    margin:0 auto;
    width:100%;
  `;

  const wrap = document.createElement('div');
  wrap.style.cssText = `display:flex;flex-direction:column;width:100%;`;

  // Header
  const hdr = document.createElement('div');
  hdr.style.cssText = `display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;`;
  hdr.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px">
      <button id="lb-back" style="background:${cardBg};border:1px solid ${border};color:${textPri};width:40px;height:40px;border-radius:50px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background 0.2s" onmouseover="this.style.background='#22222E'" onmouseout="this.style.background='${cardBg}'"><i class="ti ti-arrow-left" style="font-size:18px"></i></button>
      <h2 style="font-size:22px;font-weight:800;color:${textPri};margin:0">Leaderboard</h2>
    </div>
    <div style="width:40px;height:40px;border-radius:50px;background:${cardBg};border:1px solid ${border};display:flex;align-items:center;justify-content:center;color:${textPri};cursor:pointer;transition:background 0.2s" onmouseover="this.style.background='#22222E'" onmouseout="this.style.background='${cardBg}'"><i class="ti ti-filter" style="font-size:18px"></i></div>
  `;
  wrap.appendChild(hdr);
  
  hdr.querySelector('#lb-back').addEventListener('click', () => Router.go('home'));

  // Tabs
  const tabs = document.createElement('div');
  tabs.style.cssText = `display:flex;gap:10px;margin-bottom:24px;`;
  ['Today','Weekly','All Time'].forEach((t, i) => {
    const btn = document.createElement('button');
    const isActive = i === 1; // "Weekly" active by default
    btn.className = 'lb-tab-custom';
    btn.textContent = t;
    btn.style.cssText = `padding:8px 20px;border-radius:50px;font-size:13px;font-weight:600;cursor:pointer;border:1px solid ${isActive ? orange : border};background:${isActive ? orange : cardBg};color:${isActive ? '#fff' : textSec};transition:all 0.2s`;
    
    btn.addEventListener('click', () => {
      tabs.querySelectorAll('.lb-tab-custom').forEach(b => {
        b.style.background = cardBg;
        b.style.borderColor = border;
        b.style.color = textSec;
      });
      btn.style.background = orange;
      btn.style.borderColor = orange;
      btn.style.color = '#fff';
    });
    tabs.appendChild(btn);
  });
  wrap.appendChild(tabs);

  // 3D Podium
  const podium = document.createElement('div');
  podium.style.cssText = `background:${cardBg};border-radius:20px;padding:32px 24px 0px;display:flex;justify-content:center;align-items:flex-end;height:280px;margin-bottom:32px;overflow:hidden;position:relative`;
  
  const top3 = AppData.users.slice(0, 3);
  
  // Podium rendering blocks (2, 1, 3 order)
  const podiumOrder = [
    { rank: 2, height: 100, color: '#1e3a5f', let: 'D', name: 'David', coin: 1200, size: 56, z: 10, plat: '#2A2A35', platBorder: 'rgba(148,163,184,0.3)', rx: -10, pWidth: 80 },
    { rank: 1, height: 140, color: '#7C3AED', let: 'I', name: 'Ivan', coin: 1500, size: 72, z: 20, plat: 'rgba(249,106,47,0.2)', platBorder: 'rgba(249,106,47,0.4)', rx: 0, pWidth: 88, isFirst: true },
    { rank: 3, height: 80, color: '#9b59b6', let: 'A', name: 'Austin', coin: 1100, size: 52, z: 10, plat: '#2A2A35', platBorder: 'rgba(180,83,9,0.3)', rx: -10, pWidth: 80 }
  ];

  podiumOrder.forEach(item => {
    const slot = document.createElement('div');
    slot.style.cssText = `display:flex;flex-direction:column;align-items:center;z-index:${item.z};margin:0 ${item.rx}px;${item.isFirst ? 'padding-bottom:20px;' : ''}`;
    
    slot.innerHTML = `
      ${item.isFirst ? '<div style="font-size:24px;margin-bottom:4px;text-shadow:0 4px 6px rgba(0,0,0,0.5)">👑</div>' : ''}
      <div style="position:relative;margin-bottom:12px">
        <div style="width:${item.size}px;height:${item.size}px;border-radius:50px;background:${item.color};display:flex;align-items:center;justify-content:center;color:#fff;font-size:${item.isFirst?'24px':'18px'};font-weight:800;border:${item.isFirst?'4px':'2px'} solid ${item.isFirst?orange:cardBg}">${item.let}</div>
        <div style="position:absolute;-bottom:4px;-right:4px;width:24px;height:24px;border-radius:50px;background:${item.isFirst?'#F59E0B':item.rank===2?'#cbd5e1':'#d97706'};border:2px solid ${cardBg};color:${item.isFirst?'#451a03':'#334155'};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:900">${item.rank}</div>
      </div>
      <div style="font-size:${item.isFirst?'16px':'14px'};font-weight:700;color:${textPri}">${item.name}</div>
      <div style="font-size:${item.isFirst?'14px':'13px'};color:#FBBF24;font-weight:800;display:flex;align-items:center;gap:4px;margin-bottom:12px;margin-top:2px">
        <div style="width:14px;height:14px;background:#FBBF24;border-radius:50px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:8px;font-weight:900">C</div>
        ${item.coin.toLocaleString()}
      </div>
      <div style="width:${item.pWidth}px;height:${item.height}px;background:${item.plat};border-top:2px solid ${item.platBorder};border-radius:12px 12px 0 0;${item.isFirst?'border:1px solid '+item.platBorder+';box-shadow:0 0 20px rgba(249,106,47,0.2)':''}"></div>
    `;
    podium.appendChild(slot);
  });
  wrap.appendChild(podium);

  // Rank list
  const list = document.createElement('div');
  list.style.cssText = `display:flex;flex-direction:column;gap:10px;`;
  
  AppData.users.slice(3).forEach((u, i) => {
    const item = document.createElement('div');
    const rankNum = i + 4;
    const isUp = rankNum % 2 !== 0;
    const arrowCol = isUp ? '#1D9E75' : '#E24B4A';
    const arrow = isUp ? '↑' : '↓';
    
    item.style.cssText = `background:${cardBg};border:1px solid ${border};border-radius:14px;padding:14px 20px;display:flex;align-items:center;gap:12px;transition:all 0.2s;cursor:pointer`;
    item.addEventListener('mouseenter', () => { item.style.background = '#22222E'; item.style.borderColor = 'rgba(249,106,47,0.4)'; });
    item.addEventListener('mouseleave', () => { item.style.background = cardBg; item.style.borderColor = border; });

    item.innerHTML = `
      <div style="width:24px;font-size:16px;font-weight:700;color:${textSec}">${rankNum}</div>
      <div style="font-size:12px;color:${arrowCol};font-weight:800;margin-right:4px">${arrow}</div>
      <div style="width:40px;height:40px;border-radius:50px;background:#A855F7;display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;font-weight:700">${u.name[0]}</div>
      <div style="flex:1">
        <div style="font-size:15px;font-weight:700;color:${textPri};line-height:1.2">${u.name}</div>
        <div style="font-size:12px;color:${textSec};margin-top:2px">@${u.name.toLowerCase().replace(/ /g,'.')}</div>
      </div>
      <div style="font-size:15px;color:#FBBF24;font-weight:800;display:flex;align-items:center;gap:4px">
        <div style="width:16px;height:16px;background:#FBBF24;border-radius:50px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:9px;font-weight:900">C</div>
        ${u.score.toLocaleString()}
      </div>
    `;
    list.appendChild(item);
  });
  wrap.appendChild(list);

  glassBox.appendChild(wrap);
  screen.appendChild(glassBox);
}
