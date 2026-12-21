const STORAGE_USER = 'tryonme_user';
const STORAGE_LOOKS = 'tryonme_looks';

const WARDROBE = [
  { id: 'white-tee', name: 'White Classic Tee', category: 'Tops', color: '#FFFFFF', stroke: '#CBD5E1' },
  { id: 'crop-top', name: 'Sage Crop Top', category: 'Tops', color: '#8FA998', stroke: '#5A7563' },
  { id: 'hoodie', name: 'Black Hoodie', category: 'Tops', color: '#1E293B', stroke: '#0F172A' },
  { id: 'midi-dress', name: 'Terracotta Dress', category: 'Dresses', color: '#C97B63', stroke: '#9A533E' },
  { id: 'jeans', name: 'Classic Slim Jeans', category: 'Bottoms', color: '#516D99', stroke: '#314669' },
  { id: 'skirt', name: 'Ivory Pleated Skirt', category: 'Bottoms', color: '#F5F2EB', stroke: '#C7C1B5' },
  { id: 'blazer', name: 'Charcoal Blazer', category: 'Outerwear', color: '#334155', stroke: '#1E293B' },
  { id: 'sneakers', name: 'Minimal Sneakers', category: 'Shoes', color: '#FFFFFF', stroke: '#94A3B8' }
];

let currentUser = null;
let gateMode = 'login';
let modelDeg = 0;
let isSpinning = true;
let isBack = false;
let worn = { tops: null, bottoms: null, dresses: null, outerwear: null, shoes: null };
let savedLooks = JSON.parse(localStorage.getItem(STORAGE_LOOKS) || '[]');

window.addEventListener('DOMContentLoaded', () => {
  renderQuickWardrobe();
  renderSearchGrid();
  renderLooks();
  startSpinLoop();

  const saved = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (saved) {
    currentUser = saved;
    document.getElementById('login-gate').classList.add('hidden');
    applyUserToModel(currentUser);
  }
});

// ---- AUTH GATE ----
function setGateMode(mode) {
  gateMode = mode;
  document.getElementById('gate-tab-login').className = mode === 'login' ? 'flex-1 py-1.5 rounded-lg text-xs font-semibold bg-white text-charcoal shadow-sm' : 'flex-1 py-1.5 rounded-lg text-xs font-semibold text-slate-500';
  document.getElementById('gate-tab-signup').className = mode === 'signup' ? 'flex-1 py-1.5 rounded-lg text-xs font-semibold bg-white text-charcoal shadow-sm' : 'flex-1 py-1.5 rounded-lg text-xs font-semibold text-slate-500';
  document.getElementById('gate-profile-fields').classList.toggle('hidden', mode !== 'signup');
  document.getElementById('gate-submit-btn').textContent = mode === 'signup' ? 'Create Account & Start →' : 'Sign In to Studio →';
}

function handleGateSubmit(e) {
  e.preventDefault();
  currentUser = {
    name: document.getElementById('gate-name').value.trim(),
    email: document.getElementById('gate-email').value.trim(),
    age: document.getElementById('gate-age').value || '24',
    height: document.getElementById('gate-height').value || '170',
    weight: document.getElementById('gate-weight').value || '64',
    figure: document.getElementById('gate-figure').value || 'girl',
    bodyType: document.getElementById('gate-bodytype').value || 'Regular',
    size: document.getElementById('gate-size').value || 'M'
  };
  localStorage.setItem(STORAGE_USER, JSON.stringify(currentUser));
  document.getElementById('login-gate').classList.add('hidden');
  applyUserToModel(currentUser);
}

function demoSignIn() {
  currentUser = { name: 'Alex Rivera', email: 'alex@demo.com', age: '24', height: '170', weight: '62', figure: 'girl', bodyType: 'Regular', size: 'M' };
  currentUser.preferredFit = document.getElementById('prof-fit').value;
  currentUser.shoulder = document.getElementById('prof-shoulder').value;
  currentUser.inseam = document.getElementById('prof-inseam').value;
  currentUser.shoeSize = document.getElementById('prof-shoe').value;
  localStorage.setItem(STORAGE_USER, JSON.stringify(currentUser));
  document.getElementById('login-gate').classList.add('hidden');
  applyUserToModel(currentUser);
}

function signOutUser() {
  currentUser = null;
  localStorage.removeItem(STORAGE_USER);
  document.getElementById('login-gate').classList.remove('hidden');
}

// ---- TABS & PROFILE ----
function switchTab(name) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('hidden', p.id !== `tab-${name}`));
  document.querySelectorAll('.bottom-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  if (name === 'profile' && currentUser) {
    document.getElementById('prof-name').value = currentUser.name;
    document.getElementById('prof-email').value = currentUser.email;
    document.getElementById('prof-age').value = currentUser.age;
    document.getElementById('prof-height').value = currentUser.height;
    document.getElementById('prof-weight').value = currentUser.weight;
    document.getElementById('prof-figure').value = currentUser.figure;
    document.getElementById('prof-bodytype').value = currentUser.bodyType;
    document.getElementById('prof-size').value = currentUser.size;
  }
}

function handleProfileSave(e) {
  e.preventDefault();
  currentUser.name = document.getElementById('prof-name').value.trim();
  currentUser.age = document.getElementById('prof-age').value;
  currentUser.height = document.getElementById('prof-height').value;
  currentUser.weight = document.getElementById('prof-weight').value;
  currentUser.figure = document.getElementById('prof-figure').value;
  currentUser.bodyType = document.getElementById('prof-bodytype').value;
  currentUser.size = document.getElementById('prof-size').value;
  localStorage.setItem(STORAGE_USER, JSON.stringify(currentUser));
  applyUserToModel(currentUser);
  switchTab('studio');
}

// ---- BODY SHAPE SCALING ----
function applyUserToModel(user) {
  document.getElementById('banner-model-name').textContent = user.name;
  document.getElementById('banner-model-details').textContent = `${user.height} cm • ${user.weight} kg • ${user.bodyType} • Size ${user.size}`;

  const isGirl = user.figure !== 'boy';
  const girlSvg = document.getElementById('svg-girl-figure');
  const boySvg = document.getElementById('svg-boy-figure');
  girlSvg.classList.toggle('hidden', !isGirl);
  boySvg.classList.toggle('hidden', isGirl);

  const shapeScale = { Slim: 0.90, Regular: 1.0, Athletic: 1.06, Hourglass: 1.04, Pear: 1.08, Plus: 1.18 };
  const sizeScale = { XS: 0.92, S: 0.96, M: 1.0, L: 1.05, XL: 1.10, XXL: 1.16 };
  let sx = ((shapeScale[user.bodyType] || 1) + (sizeScale[user.size] || 1)) / 2;
  sx = Math.max(0.86, Math.min(1.26, sx + ((Number(user.weight) || 64) - 64) * 0.0025));
  const sy = Math.max(0.90, Math.min(1.10, 1 + ((Number(user.height) || 170) - 170) * 0.002));

  girlSvg.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  boySvg.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  renderWornClothes();
}

// ---- 360° ROTATION ----
function setModelRotation(deg) {
  modelDeg = (Number(deg) + 360) % 360;
  document.getElementById('model-turntable').style.transform = `rotateY(${modelDeg}deg)`;
  const nowBack = modelDeg > 90 && modelDeg < 270;
  if (nowBack !== isBack) {
    isBack = nowBack;
    document.getElementById('girl-back-overlay').classList.toggle('hidden', !isBack);
    document.getElementById('boy-back-overlay').classList.toggle('hidden', !isBack);
    renderWornClothes();
  }
  document.getElementById('angle-label').textContent = `${Math.round(modelDeg)}°${isBack ? ' Back' : ''}`;
}

function toggleAutoSpin() {
  isSpinning = !isSpinning;
  document.getElementById('btn-spin').textContent = isSpinning ? 'Stop' : 'Spin';
}

function startSpinLoop() {
  const step = () => {
    if (isSpinning) {
      modelDeg = (modelDeg + 0.8) % 360;
      document.getElementById('rotate-slider').value = modelDeg.toFixed(0);
      setModelRotation(modelDeg);
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---- WARDROBE & DRESSING ----
function wearItem(id) {
  const item = WARDROBE.find(i => i.id === id);
  if (!item) return;
  if (item.category === 'Dresses') { worn.dresses = item; worn.tops = null; worn.bottoms = null; }
  else if (item.category === 'Tops') { worn.tops = item; worn.dresses = null; }
  else if (item.category === 'Bottoms') { worn.bottoms = item; worn.dresses = null; }
  else if (item.category === 'Outerwear') { worn.outerwear = item; }
  else if (item.category === 'Shoes') { worn.shoes = item; }
  renderWornClothes();
  switchTab('studio');
}

function renderWornClothes() {
  const fig = currentUser?.figure === 'boy' ? 'boy' : 'girl';
  const top = worn.tops;
  const bot = worn.bottoms;
  const dress = worn.dresses;
  const out = worn.outerwear;
  const shoe = worn.shoes;

  document.getElementById(`${fig}-worn-tops`).innerHTML = top
    ? `<path d="M114 126 Q150 ${isBack ? 132 : 144} 186 126 L195 162 L180 166 L180 ${top.id === 'crop-top' ? 186 : 238} Q150 ${top.id === 'crop-top' ? 192 : 244} 120 ${top.id === 'crop-top' ? 186 : 238} L120 166 L105 162 Z" fill="${top.color}" stroke="${top.stroke}" stroke-width="1.5"/>`
    : '';
  document.getElementById(`${fig}-worn-bottoms`).innerHTML = bot
    ? (bot.id === 'skirt'
        ? `<path d="M122 234 Q150 240 178 234 L198 352 Q150 362 102 352 Z" fill="${bot.color}" stroke="${bot.stroke}" stroke-width="1.5"/>`
        : `<path d="M122 234 Q150 240 178 234 L184 472 L166 472 L150 326 L134 472 L116 472 Z" fill="${bot.color}" stroke="${bot.stroke}" stroke-width="1.5"/>`)
    : '';
  document.getElementById(`${fig}-worn-dresses`).innerHTML = dress
    ? `<path d="M124 123 L176 123 L176 234 L204 396 Q150 406 96 396 L124 234 Z" fill="${dress.color}" stroke="${dress.stroke}" stroke-width="1.5"/>
       ${isBack ? `<line x1="150" y1="126" x2="150" y2="275" stroke="${dress.stroke}" stroke-width="1.5" stroke-dasharray="3 2"/>` : ''}`
    : '';
  document.getElementById(`${fig}-worn-outerwear`).innerHTML = out
    ? `<path d="M112 125 Q150 118 188 125 L202 236 L186 240 L182 262 L118 262 L114 240 L98 236 Z" fill="${out.color}" stroke="${out.stroke}" stroke-width="1.5" opacity="0.95"/>`
    : '';
  document.getElementById(`${fig}-worn-shoes`).innerHTML = shoe
    ? `<rect x="112" y="476" width="26" height="14" rx="4" fill="${shoe.color}" stroke="${shoe.stroke}" stroke-width="1.5"/>
       <rect x="162" y="476" width="26" height="14" rx="4" fill="${shoe.color}" stroke="${shoe.stroke}" stroke-width="1.5"/>`
    : '';

  const names = Object.values(worn).filter(Boolean).map(i => i.name);
  document.getElementById('wearing-now').textContent = names.length ? `Wearing: ${names.join(', ')}` : 'Click any item to dress the model';
}

function renderQuickWardrobe() {
  document.getElementById('quick-wardrobe-grid').innerHTML = WARDROBE.map(i => `
    <button onclick="wearItem('${i.id}')" class="bg-stone-50 hover:bg-indigo-50 border border-stone-200 rounded-2xl p-3 text-left transition">
      <div class="w-8 h-8 rounded-lg mb-2 border" style="background:${i.color}; border-color:${i.stroke}"></div>
      <div class="text-xs font-semibold">${i.name}</div>
      <div class="text-[10px] text-slate-400">${i.category}</div>
    </button>
  `).join('');
}

function renderSearchGrid() {
  const q = (document.getElementById('search-input')?.value || '').toLowerCase();
  const list = WARDROBE.filter(i => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q));
  document.getElementById('search-grid').innerHTML = list.map(i => `
    <div class="bg-white border border-stone-200 rounded-2xl p-4 flex flex-col justify-between">
      <div>
        <div class="w-10 h-10 rounded-xl mb-3 border" style="background:${i.color}; border-color:${i.stroke}"></div>
        <h3 class="text-sm font-semibold">${i.name}</h3>
        <p class="text-xs text-slate-400">${i.category}</p>
      </div>
      <button onclick="wearItem('${i.id}')" class="mt-4 w-full py-2 rounded-xl bg-accent text-white text-xs font-semibold">Try On</button>
    </div>
  `).join('');
}

function saveCurrentLook() {
  const items = Object.values(worn).filter(Boolean).map(i => i.name);
  if (!items.length) return;
  savedLooks.unshift({ id: Date.now(), items, date: new Date().toLocaleDateString() });
  localStorage.setItem(STORAGE_LOOKS, JSON.stringify(savedLooks));
  renderLooks();
  switchTab('looks');
}

function renderLooks() {
  document.getElementById('looks-grid').innerHTML = savedLooks.length
    ? savedLooks.map(l => `
        <div class="bg-white border border-stone-200 rounded-2xl p-4">
          <div class="text-xs font-semibold text-accent mb-1">${l.date}</div>
          <div class="text-sm font-bold">${l.items.join(' + ')}</div>
        </div>
      `).join('')
    : `<p class="text-sm text-slate-400">No saved looks yet.</p>`;
}

// ---- UPLOAD YOUR OWN DRESS / CLOTHING PHOTO ----
let uploadedDressEl = null;
let dressScale = 1;
let dressOffset = { x: 0, y: 0 };

function handleUploadDressPhoto(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const layer = document.getElementById('uploaded-overlay-layer');
    layer.innerHTML = '';
    layer.classList.remove('pointer-events-none');

    const img = document.createElement('img');
    img.src = e.target.result;
    img.className = 'uploaded-garment-overlay';
    img.alt = 'Uploaded Dress';
    dressScale = 1;
    dressOffset = { x: 0, y: 0 };

    // Drag to position smoothly on the model
    let dragging = false, startX = 0, startY = 0;
    img.addEventListener('pointerdown', (ev) => {
      dragging = true;
      startX = ev.clientX - dressOffset.x;
      startY = ev.clientY - dressOffset.y;
      img.setPointerCapture(ev.pointerId);
    });
    img.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      dressOffset.x = ev.clientX - startX;
      dressOffset.y = ev.clientY - startY;
      img.style.transform = `translate(calc(-50% + ${dressOffset.x}px), calc(-50% + ${dressOffset.y}px)) scale(${dressScale})`;
    });
    img.addEventListener('pointerup', () => { dragging = false; });

    layer.appendChild(img);
    uploadedDressEl = img;
    document.getElementById('uploaded-resize-bar').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function resizeUploadedDress(val) {
  dressScale = Number(val);
  if (uploadedDressEl) {
    uploadedDressEl.style.transform = `translate(calc(-50% + ${dressOffset.x}px), calc(-50% + ${dressOffset.y}px)) scale(${dressScale})`;
  }
}

function removeUploadedDress() {
  const layer = document.getElementById('uploaded-overlay-layer');
  if (layer) {
    layer.innerHTML = '';
    layer.classList.add('pointer-events-none');
  }
  uploadedDressEl = null;
  document.getElementById('uploaded-resize-bar').classList.add('hidden');
}

// ---- MODEL SKIN TONE ----
function setModelSkin(hex) {
  const girlPaths = document.querySelectorAll('#svg-girl-figure path[fill="#E0B08E"], #svg-girl-figure ellipse[fill="#E0B08E"]');
  const boyPaths = document.querySelectorAll('#svg-boy-figure path[fill="#D6A583"]');
  girlPaths.forEach(p => p.setAttribute('fill', hex));
  boyPaths.forEach(p => p.setAttribute('fill', hex));
  if (currentUser) {
    currentUser.skinColor = hex;
    localStorage.setItem(STORAGE_USER, JSON.stringify(currentUser));
  }
}