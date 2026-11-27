(function () {
  const DB = window.EMB_STITCH_DB || {};

  const DESIGNS = [
    {
      id: '04_uoy_media',
      shortTab: '01 · UOYmedia',
      theme: 'brand',
      themeLabel: 'Chủ đề 01 · Logo & Chữ Thương Hiệu',
      tagClass: 'tag-brand',
      featured: true,
      badge: 'Thực hiện riêng cho UOYmedia',
      title: 'Logo Thương Hiệu UOYmedia — Be You- Be Yourself',
      note: 'Số hóa bộ chữ thương hiệu UOYmedia với khối chữ đậm phủ ngang 0.35mm khóa góc chống hở khe (e, d, i, a), đi viền lòng trong/ngoài sắc cạnh kết hợp câu slogan chữ ký mảnh chạy nét đôi 1.1mm rõ từng nét.',
      fabricDefault: '#F7F5F0',
      stitchTypes: 'Interleaved Fill · Edge Run · Double-Run Script',
      targetFabric: 'Áo Polo, Hoodie, Nón lưỡi trai đồng phục / POD',
      threads: [
        { hex: '#FF5400', name: 'Kim 1 · Cam UOY' },
        { hex: '#101010', name: 'Kim 2 · Đen media & Slogan' }
      ]
    },
    {
      id: '01_gau_donut',
      shortTab: '02 · Gấu Donut',
      theme: 'mascot',
      themeLabel: 'Chủ đề 02 · Mascot & Nhân Vật POD',
      tagClass: 'tag-mascot',
      featured: false,
      badge: '7 màu phối lớp',
      title: 'Mascot Gấu Trắng Ăn Donut & Hộp Bánh',
      note: 'Mẫu thêu nhân vật nhiều lớp màu cho áo nỉ/thun POD: tự động tách sạch nền, lót underlay dọc chống co rút vải trên mảng thân lớn, bù co vải +0.65mm dưới toàn bộ viền hoạt hình Satin 0.22mm chạy khóa sau cùng.',
      fabricDefault: '#CBE3E8',
      stitchTypes: 'Underlay · 2-Pass Tatami · Satin Column 0.22mm',
      targetFabric: 'Sweatshirt, Hoodie nỉ bông, Áo thun Cotton dày',
      threads: [
        { hex: '#FFFFFF', name: 'Kim 1 · Trắng thân' },
        { hex: '#F6C1C6', name: 'Kim 2 · Hồng phấn má' },
        { hex: '#DFB086', name: 'Kim 3 · Nâu be hộp' },
        { hex: '#F2C964', name: 'Kim 4 · Vàng bánh' },
        { hex: '#7D4E38', name: 'Kim 5 · Nâu sô-cô-la' },
        { hex: '#F26D85', name: 'Kim 6 · Hồng tim' },
        { hex: '#231B1A', name: 'Kim 7 · Đen viền Satin' }
      ]
    },
    {
      id: '02_meo_banh_ca',
      shortTab: '03 · Mèo Bánh Cá',
      theme: 'mascot',
      themeLabel: 'Chủ đề 02 · Mascot & Nhân Vật POD',
      tagClass: 'tag-mascot',
      featured: false,
      badge: 'Chi tiết nổi khối',
      title: 'Mèo Xám Ôm Bánh Cá Taiyaki',
      note: 'Tách bỏ hoàn toàn lưới nền & bóng mờ từ ảnh gốc, giữ trọn 3 vụn bánh nhỏ quanh miệng. Đổi góc nghiêng mũi thêu (-25° / 45° / 0°) giữa thân mèo, tai hồng và bánh cá để tạo độ bắt sáng 3D tự nhiên giữa các mảng chỉ.',
      fabricDefault: '#F6EFF4',
      stitchTypes: 'Multi-Angle Tatami · Satin Waffle Grid & Border',
      targetFabric: 'Túi Tote Canvas, Áo thun Oversize, Patch ủi nhiệt',
      threads: [
        { hex: '#B8B2AD', name: 'Kim 1 · Xám lông mèo' },
        { hex: '#FA9E99', name: 'Kim 2 · Hồng tai trong' },
        { hex: '#FFCE6B', name: 'Kim 3 · Vàng bánh & vụn' },
        { hex: '#E8962C', name: 'Kim 4 · Cam gân bánh cá' },
        { hex: '#4A2B13', name: 'Kim 5 · Nâu đậm viền/mắt' }
      ]
    },
    {
      id: '03_meo_oh_hi',
      shortTab: '04 · Mèo Oh, Hi!',
      theme: 'pocket',
      themeLabel: 'Chủ đề 03 · Thêu Viền Túi Áo & Sticker Art',
      tagClass: 'tag-pocket',
      featured: false,
      badge: 'Pocket Peek Design',
      title: 'Mèo Tam Thể Ló Đầu "Oh, Hi!" (Mé Túi Áo)',
      note: 'Thiết kế chuyên dụng đặt sát mép túi ngực hoặc đường may sườn áo: bóc tách viền trắng sticker ngoài, giữ chuẩn đường gióng thẳng đứng bên trái, chừa đốm sáng trắng trong tròng mắt đen và chữ viết tay "Oh, Hi!" sắc nét.',
      fabricDefault: '#F5E8D2',
      stitchTypes: 'Pocket-Edge Align · Satin Script · Specular Eye',
      targetFabric: 'Viền túi áo sơ mi/polo, Ngực trái Hoodie, Tạp dề',
      threads: [
        { hex: '#FFFFFF', name: 'Kim 1 · Trắng mặt/tay' },
        { hex: '#F7A662', name: 'Kim 2 · Cam tam thể' },
        { hex: '#F4B2B8', name: 'Kim 3 · Hồng đệm chân' },
        { hex: '#141414', name: 'Kim 4 · Đen nét & chữ Oh, Hi!' }
      ]
    }
  ];

  // Render Cards Gallery
  const galleryEl = document.getElementById('samplesGallery');

  function renderGallery(filterTheme) {
    const list = filterTheme === 'all'
      ? DESIGNS
      : DESIGNS.filter(d => d.theme === filterTheme);

    galleryEl.innerHTML = list.map(d => {
      const meta = DB[d.id] || { widthMm: 80, heightMm: 80, stitches: 5000, colors: [] };
      const featuredCls = (d.featured && filterTheme === 'all') ? 'featured-uoy' : '';
      return `
        <article class="sample-card ${featuredCls}" data-theme="${d.theme}">
          <div class="card-visual" style="background:${d.fabricDefault}">
            <span class="theme-tag ${d.tagClass}">${d.themeLabel}</span>
            <img id="img-${d.id}" src="samples/${d.id}.png" alt="${d.title}" loading="lazy" />
            <div class="compare-switch">
              <button type="button" class="cmp-btn active" data-id="${d.id}" data-src="samples/${d.id}.png">Bản Thêu</button>
              <button type="button" class="cmp-btn" data-id="${d.id}" data-src="samples/${d.id}_orig.png">Ảnh Gốc</button>
            </div>
          </div>
          <div class="card-body">
            <div>
              <div class="card-title-row">
                <h3 class="card-title">${d.title}</h3>
                <span class="exclusive-star">${d.badge}</span>
              </div>
              <p class="card-note" style="margin-top:10px">${d.note}</p>
            </div>

            <div class="specs-grid">
              <div class="spec-box">
                <small>Kích thước</small>
                <strong>${meta.widthMm}×${meta.heightMm}mm</strong>
              </div>
              <div class="spec-box">
                <small>Tổng số mũi</small>
                <strong>${meta.stitches.toLocaleString('en-US')}</strong>
              </div>
              <div class="spec-box">
                <small>Lượt chỉ</small>
                <strong>${d.threads.length} màu</strong>
              </div>
              <div class="spec-box">
                <small>Micro &lt;0.45mm</small>
                <strong style="color:#008A60">0 mũi (Chuẩn)</strong>
              </div>
            </div>

            <div>
              <div style="font-size:11.5px;font-weight:800;color:#78736C;margin-bottom:6px;text-transform:uppercase;">
                Thứ tự kim chỉ (${d.stitchTypes}) · Ứng dụng: ${d.targetFabric}
              </div>
              <div class="thread-list">
                ${d.threads.map(t => `
                  <span class="thread-pill">
                    <i class="thread-swatch" style="background:${t.hex}"></i>${t.name}
                  </span>
                `).join('')}
              </div>
            </div>

            <div class="card-actions">
              <button type="button" class="btn btn-primary btn-sm sim-trigger" data-design="${d.id}">
                ▶ Chạy mô phỏng kim
              </button>
              <a class="btn btn-yellow btn-sm" href="samples/${d.id}.dst" download="${d.id}.dst">
                ⬇ Tải .DST (Tajima)
              </a>
              <a class="btn btn-sm" href="samples/${d.id}.pes" download="${d.id}.pes">
                ⬇ Tải .PES (Có màu RGB)
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  renderGallery('all');

  // Filter buttons
  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  // Delegated clicks inside gallery (Before/After switch + Load in Simulator)
  galleryEl.addEventListener('click', e => {
    const cmp = e.target.closest('.cmp-btn');
    if (cmp) {
      const parent = cmp.parentElement;
      parent.querySelectorAll('.cmp-btn').forEach(b => b.classList.remove('active'));
      cmp.classList.add('active');
      const img = document.getElementById('img-' + cmp.dataset.id);
      if (img) img.src = cmp.dataset.src;
      return;
    }
    const sim = e.target.closest('.sim-trigger');
    if (sim) {
      loadDesign(sim.dataset.design, true);
      document.getElementById('simulatorStudio').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // Copy contact helper
  const toastEl = document.getElementById('copyToast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(() => showToast('Đã sao chép: ' + val));
      } else {
        showToast(val);
      }
    });
  });

  // ==========================================================
  // INTERACTIVE HTML5 CANVAS STITCH-OUT SIMULATOR
  // ==========================================================
  const canvas = document.getElementById('stitchCanvas');
  const ctx = canvas.getContext('2d');
  const canvasWrap = document.getElementById('canvasWrap');
  const playBtn = document.getElementById('playBtn');
  const scrubber = document.getElementById('stitchScrubber');
  const speedBtn = document.getElementById('speedBtn');
  const hudCounter = document.getElementById('hudCounter');
  const spoolStrip = document.getElementById('spoolStrip');
  const dlDst = document.getElementById('simDlDst');
  const dlPes = document.getElementById('simDlPes');

  let activeId = '04_uoy_media';
  let parsedEvents = []; // {x, y, cmd, colorIdx}
  let totalEvents = 0;
  let currentStep = 0;
  let playing = true;
  let speedIdx = 0;
  const SPEEDS = [1, 4, 10];
  let viewMode = '3d'; // '3d' | 'cad'
  let fabricBg = '#F7F5F0';

  function parseDesign(id) {
    const entry = DB[id];
    if (!entry) return;
    const raw = entry.data;
    parsedEvents = [];
    let cIdx = 0;
    for (let i = 0; i < raw.length; i += 3) {
      const x = raw[i];
      const y = raw[i + 1];
      const cmd = raw[i + 2];
      if (cmd === 2) {
        cIdx = Math.min(cIdx + 1, entry.colors.length - 1);
      }
      parsedEvents.push({ x, y, cmd, cIdx });
    }
    totalEvents = parsedEvents.length;
    scrubber.max = String(totalEvents);
  }

  function renderSpools(id, activeNeedle) {
    const entry = DB[id];
    if (!entry) return;
    spoolStrip.innerHTML = entry.colors.map((hex, i) => {
      const isLight = ['#FFFFFF', '#F7F6EE', '#F6C1C6', '#FFCE6B', '#F2C964'].includes(hex.toUpperCase());
      return `<span class="spool-dot ${i === activeNeedle ? 'active-needle' : ''}" style="background:${hex};color:${isLight ? '#161514' : '#FFF'}" title="Kim ${i + 1}: ${hex}">${i + 1}</span>`;
    }).join('');
  }

  function shadeHex(hex, delta) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + delta));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + delta));
    const b = Math.max(0, Math.min(255, (n & 255) + delta));
    return `rgb(${r},${g},${b})`;
  }

  function drawFrame() {
    const entry = DB[activeId];
    if (!entry) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = rect.width;
    const H = rect.height;
    ctx.clearRect(0, 0, W, H);

    // Subtle hoop ring guide (100x100mm = 1000x1000 units)
    const [minX, minY, maxX, maxY] = entry.bounds;
    const desW = Math.max(1, maxX - minX);
    const desH = Math.max(1, maxY - minY);
    const pad = 44;
    const scale = Math.min((W - pad * 2) / desW, (H - pad * 2) / desH);
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;

    const toX = x => W * 0.5 + (x - cx) * scale;
    const toY = y => H * 0.5 + (y - cy) * scale;

    // Draw 4x4" (100x100mm) hoop boundary subtly
    const hoopW = 1000 * scale;
    const hoopH = 1000 * scale;
    ctx.save();
    ctx.strokeStyle = fabricBg === '#1C1C1E' ? 'rgba(255,255,255,0.16)' : 'rgba(22,21,20,0.14)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.roundRect(W * 0.5 - hoopW * 0.5, H * 0.5 - hoopH * 0.5, hoopW, hoopH, 28);
    ctx.stroke();
    ctx.restore();

    const limit = Math.min(currentStep, totalEvents);
    let prev = null;
    let lastPos = null;
    let activeNeedle = 0;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (let i = 0; i < limit; i++) {
      const ev = parsedEvents[i];
      activeNeedle = ev.cIdx;
      const px = toX(ev.x);
      const py = toY(ev.y);

      if (ev.cmd === 0) {
        if (prev !== null) {
          const hex = entry.colors[ev.cIdx] || '#111111';
          if (viewMode === '3d') {
            ctx.strokeStyle = shadeHex(hex, -34);
            ctx.lineWidth = Math.max(1.8, 3.8 * scale * 0.65);
            ctx.beginPath();
            ctx.moveTo(prev.x + 0.7, prev.y + 0.8);
            ctx.lineTo(px + 0.7, py + 0.8);
            ctx.stroke();

            // Subtle highlight rim if black thread on dark hoodie fabric
            ctx.strokeStyle = (fabricBg === '#1C1C1E' && hex === '#101010') ? '#38383C' : hex;
            ctx.lineWidth = Math.max(1.3, 2.9 * scale * 0.65);
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(px, py);
            ctx.stroke();
          } else {
            ctx.strokeStyle = entry.colors[ev.cIdx] || '#111111';
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(px, py);
            ctx.stroke();
          }
        }
        prev = { x: px, y: py };
        lastPos = prev;
      } else if (ev.cmd === 1) {
        if (viewMode === 'cad' && lastPos !== null) {
          ctx.save();
          ctx.strokeStyle = 'rgba(255, 84, 0, 0.45)';
          ctx.lineWidth = 0.9;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(lastPos.x, lastPos.y);
          ctx.lineTo(px, py);
          ctx.stroke();
          ctx.restore();
        }
        prev = null;
        lastPos = { x: px, y: py };
      } else {
        prev = null;
      }
    }

    // Draw moving needle crosshair when mid-stitch
    if (lastPos && limit < totalEvents) {
      ctx.save();
      ctx.strokeStyle = '#FF5400';
      ctx.fillStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(lastPos.x, lastPos.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    const pct = totalEvents > 0 ? Math.round((limit / totalEvents) * 100) : 100;
    const approxSt = Math.round((limit / Math.max(1, totalEvents)) * entry.stitches);
    hudCounter.textContent = `${approxSt.toLocaleString('en-US')} / ${entry.stitches.toLocaleString('en-US')} mũi (${pct}%) · ${entry.widthMm}×${entry.heightMm}mm`;

    // Highlight active needle spool
    const dots = spoolStrip.querySelectorAll('.spool-dot');
    dots.forEach((d, idx) => d.classList.toggle('active-needle', idx === activeNeedle));
  }

  function loadDesign(id, restartAnim) {
    activeId = id;
    const desMeta = DESIGNS.find(d => d.id === id);
    if (desMeta) {
      fabricBg = desMeta.fabricDefault;
      canvasWrap.style.backgroundColor = fabricBg;
      document.querySelectorAll('.fab-swatch').forEach(sw => {
        sw.classList.toggle('active', sw.dataset.bg.toUpperCase() === fabricBg.toUpperCase());
      });
    }
    document.querySelectorAll('.st-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.design === id);
    });
    dlDst.href = `samples/${id}.dst`;
    dlDst.setAttribute('download', `${id}.dst`);
    dlPes.href = `samples/${id}.pes`;
    dlPes.setAttribute('download', `${id}.pes`);

    parseDesign(id);
    renderSpools(id, 0);
    if (restartAnim) {
      currentStep = 0;
      playing = true;
      playBtn.textContent = '❚❚';
    } else {
      currentStep = totalEvents;
      playing = false;
      playBtn.textContent = '▶';
    }
    scrubber.value = String(currentStep);
    drawFrame();
  }

  // Simulator tab buttons
  document.querySelectorAll('.st-tab').forEach(tab => {
    tab.addEventListener('click', () => loadDesign(tab.dataset.design, true));
  });

  // Play / Pause
  playBtn.addEventListener('click', () => {
    if (currentStep >= totalEvents) {
      currentStep = 0;
      playing = true;
    } else {
      playing = !playing;
    }
    playBtn.textContent = playing ? '❚❚' : '▶';
  });

  // Scrubber
  scrubber.addEventListener('input', () => {
    playing = false;
    playBtn.textContent = '▶';
    currentStep = parseInt(scrubber.value, 10) || 0;
    drawFrame();
  });

  // Speed toggle
  speedBtn.addEventListener('click', () => {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    speedBtn.textContent = SPEEDS[speedIdx] + 'x';
  });

  // Fabric background swatches
  document.querySelectorAll('.fab-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      fabricBg = sw.dataset.bg;
      canvasWrap.style.backgroundColor = fabricBg;
      document.querySelectorAll('.fab-swatch').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      drawFrame();
    });
  });

  // View mode toggle (3D vs CAD)
  document.querySelectorAll('.mode-btn').forEach(mb => {
    mb.addEventListener('click', () => {
      viewMode = mb.dataset.mode;
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      mb.classList.add('active');
      drawFrame();
    });
  });

  window.addEventListener('resize', drawFrame);

  // Animation loop
  function tick() {
    if (playing) {
      const stepDelta = 14 * SPEEDS[speedIdx];
      currentStep = Math.min(totalEvents, currentStep + stepDelta);
      scrubber.value = String(currentStep);
      drawFrame();
      if (currentStep >= totalEvents) {
        playing = false;
        playBtn.textContent = '↻';
      }
    }
    requestAnimationFrame(tick);
  }

  // Start immediately by live-stitching UOYmedia logo!
  loadDesign('04_uoy_media', true);
  requestAnimationFrame(tick);
})();
