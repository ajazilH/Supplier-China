// Application State
let currentLang = 'en';
let activeCategory = 'all';
let searchQuery = '';
let shortlist = [];
let selectedCompareIds = [];
let activeTab = 'tab-overview';
let activeSupplier = null;
let filteredSuppliers = [];

// DOM Elements
const languageSelect = document.getElementById('languageSelect');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const autocompleteDropdown = document.getElementById('autocompleteDropdown');
const trendingPills = document.getElementById('trendingPills');
const categoryGrid = document.getElementById('categoryGrid');
const gridViewPanel = document.getElementById('gridViewPanel');
const mapViewPanel = document.getElementById('mapViewPanel');
const gridToggleBtn = document.getElementById('gridToggleBtn');
const mapToggleBtn = document.getElementById('mapToggleBtn');

// Filter Elements
const priceRange = document.getElementById('priceRange');
const priceVal = document.getElementById('priceVal');
const moqRange = document.getElementById('moqRange');
const moqVal = document.getElementById('moqVal');
const leadTimeRange = document.getElementById('leadTimeRange');
const leadTimeVal = document.getElementById('leadTimeVal');
const ratingFilter = document.getElementById('ratingFilter');
const locationFilter = document.getElementById('locationFilter');
const tradeAssuranceFilter = document.getElementById('tradeAssuranceFilter');
const onlineFilter = document.getElementById('onlineFilter');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

// Shortlist Elements
const shortlistItems = document.getElementById('shortlistItems');
const shortlistActionContainer = document.getElementById('shortlistActionContainer');
const exportCsvBtn = document.getElementById('exportCsvBtn');
const exportPdfBtn = document.getElementById('exportPdfBtn');
const clearShortlistBtn = document.getElementById('clearShortlistBtn');

// Comparison Elements
const compareFloatingBar = document.getElementById('compareFloatingBar');
const compareFloatingText = document.getElementById('compareFloatingText');
const compareFloatingActionBtn = document.getElementById('compareFloatingActionBtn');
const compareModal = document.getElementById('compareModal');
const comparisonTable = document.getElementById('comparisonTable');
const closeCompareModalBtn = document.getElementById('closeCompareModalBtn');

// Modal Elements
const supplierDetailsModal = document.getElementById('supplierDetailsModal');
const closeDetailsModalBtn = document.getElementById('closeDetailsModalBtn');
const modalSupplierName = document.getElementById('modalSupplierName');
const modalSupplierNameZh = document.getElementById('modalSupplierNameZh');
const modalLocBadge = document.getElementById('modalLocBadge');
const modalBadgeRow = document.getElementById('modalBadgeRow');
const tabButtons = document.querySelectorAll('.modal-tab-btn');
const tabContents = document.querySelectorAll('.modal-tab-content');
const bottomSheetHandle = document.getElementById('bottomSheetHandle');

// Overview Tab
const overviewYears = document.getElementById('overviewYears');
const overviewRespRate = document.getElementById('overviewRespRate');
const overviewRespTime = document.getElementById('overviewRespTime');
const overviewLoc = document.getElementById('overviewLoc');
const overviewProducts = document.getElementById('overviewProducts');
const overviewCerts = document.getElementById('overviewCerts');

// Reviews Tab
const reviewsSummaryRating = document.getElementById('reviewsSummaryRating');
const reviewsSummaryStars = document.getElementById('reviewsSummaryStars');
const reviewsSummaryCount = document.getElementById('reviewsSummaryCount');
const modalReviewsList = document.getElementById('modalReviewsList');

// Contact Tab
const contactWhatsApp = document.getElementById('contactWhatsApp');
const contactWhatsAppNum = document.getElementById('contactWhatsAppNum');
const contactWeChatTrigger = document.getElementById('contactWeChatTrigger');
const contactWeChatId = document.getElementById('contactWeChatId');
const contactAlibaba = document.getElementById('contactAlibaba');
const weChatQrBox = document.getElementById('weChatQrBox');
const aiInquiryText = document.getElementById('aiInquiryText');
const copyInquiryEnBtn = document.getElementById('copyInquiryEnBtn');
const copyInquiryZhBtn = document.getElementById('copyInquiryZhBtn');

// Inquiry Builder Modal
const inquiryBuilderModal = document.getElementById('inquiryBuilderModal');
const openInquiryBuilderBtn = document.getElementById('openInquiryBuilderBtn');
const closeInquiryModalBtn = document.getElementById('closeInquiryModalBtn');
const inquiryForm = document.getElementById('inquiryForm');
const generateInquiryBtn = document.getElementById('generateInquiryBtn');
const inquiryResultsBlock = document.getElementById('inquiryResultsBlock');
const finalInquiryEn = document.getElementById('finalInquiryEn');
const finalInquiryZh = document.getElementById('finalInquiryZh');
const copyFinalEnBtn = document.getElementById('copyFinalEnBtn');
const copyFinalZhBtn = document.getElementById('copyFinalZhBtn');

// AI Insight
const aiInsightBanner = document.getElementById('aiInsightBanner');
const aiInsightText = document.getElementById('aiInsightText');
const aiInsightWatchList = document.getElementById('aiInsightWatchList');

// Chat Assistant
const chatAssistantTrigger = document.getElementById('chatAssistantTrigger');
const chatAssistantWindow = document.getElementById('chatAssistantWindow');
const closeChatBtn = document.getElementById('closeChatBtn');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');

// Map View
const chinaMapContainer = document.getElementById('chinaMapContainer');
const mapMiniCardWrapper = document.getElementById('mapMiniCardWrapper');

// Predefined search keywords for autocomplete
const autocompleteDatabase = [
  { text: "Phone Cases", textId: "Casing HP", textZh: "手机壳", category: "electronics", icon: "fa-laptop-code" },
  { text: "Wireless Chargers", textId: "Pengisi Daya Nirkabel", textZh: "无线充电器", category: "electronics", icon: "fa-laptop-code" },
  { text: "Oversized T-Shirts", textId: "Kaos Oversized", textZh: "宽松T恤", category: "textile", icon: "fa-shirt" },
  { text: "Cotton Hoodies", textId: "Hoodie Katun", textZh: "纯棉卫衣", category: "textile", icon: "fa-shirt" },
  { text: "Custom Mailer Boxes", textId: "Kotak Kirim Kustom", textZh: "定制邮寄盒", category: "packaging", icon: "fa-box-open" },
  { text: "Glass Jars", textId: "Stoples Kaca", textZh: "玻璃罐", category: "packaging", icon: "fa-box-open" },
  { text: "Office Chairs", textId: "Kursi Kantor", textZh: "办公椅", category: "furniture", icon: "fa-couch" },
  { text: "CNC Laser Engravers", textId: "Mesin Laser CNC", textZh: "数控激光雕刻机", category: "machinery", icon: "fa-gears" },
  { text: "Infrared Thermometers", textId: "Termometer Inframerah", textZh: "红外线温度计", category: "medical", icon: "fa-kit-medical" },
  { text: "Surgical Masks", textId: "Masker Bedah", textZh: "一次性手术口罩", category: "medical", icon: "fa-kit-medical" }
];

// Trending list
const trendingKeywords = [
  { term: "Phone Cases", termId: "Casing HP", termZh: "手机壳", count: "12.4k" },
  { term: "Cotton Hoodies", termId: "Hoodie Katun", termZh: "纯棉卫衣", count: "8.1k" },
  { term: "Mailer Boxes", termId: "Kotak Kirim", termZh: "邮寄盒", count: "5.3k" },
  { term: "Standing Desks", termId: "Meja Tinggi Otomatis", termZh: "升降桌", count: "3.2k" },
  { term: "N95 Masks", termId: "Masker N95", termZh: "N95口罩", count: "9.6k" }
];

// Sourcing AI Intel templates mapping
const aiSourcingIntel = {
  electronics: {
    en: {
      match: "Shenzhen and Dongguan (Guangdong Province) represent 90%+ of the global consumer electronics supply chain. Sourcing here guarantees top-tier PCB assembly, custom plastic tool molding, and rapid component turnaround.",
      watch: "Verify true <span>CE-EMC, FCC, and RoHS documentation</span>. Confirm structural grade of polymer casing (ABS/PC) and cell quality for batteries. Request sample testing for thermal dissipation under continuous charge load."
    },
    id: {
      match: "Shenzhen dan Dongguan (Provinsi Guangdong) mewakili lebih dari 90% rantai pasokan elektronik konsumen global. Sourcing di sini menjamin perakitan PCB berkualitas tinggi, cetakan plastik kustom, dan ketersediaan komponen yang cepat.",
      watch: "Verifikasi keaslian dokumen <span>CE-EMC, FCC, dan RoHS</span>. Konfirmasikan tingkat struktural casing polimer (ABS/PC) dan kualitas sel baterai. Minta pengujian sampel untuk disipasi panas saat pengisian daya terus menerus."
    },
    zh: {
      match: "深圳和东莞（广东省）占全球消费电子供应链的90%以上。在此采购可确保获得顶级的PCB组装、定制模具和快速的元器件供应。",
      watch: "必须核实真实的 <span>CE-EMC、FCC 和 RoHS 证书</span>。确认外壳聚合物级别 (ABS/PC) 以及电池电芯品牌。要求对连续充电负荷下的散热性能进行样品检测。"
    }
  },
  textile: {
    en: {
      match: "Zhejiang (Shaoxing, Yiwu, Ningbo) and Fujian (Quanzhou) have dense textile clusters offering highly automated weaving and competitive fabric material costs.",
      watch: "Ask for <span>OEKO-TEX Standard 100</span> credentials to ensure safety from chemicals. Request fabric shrinkage specifications (should be < 5% after washing) and stitching strength ratings (GSM weights)."
    },
    id: {
      match: "Zhejiang (Shaoxing, Yiwu, Ningbo) dan Fujian (Quanzhou) memiliki kluster tekstil padat yang menawarkan penenunan otomatis dan biaya bahan kain yang kompetitif.",
      watch: "Mintalah kredensial <span>OEKO-TEX Standard 100</span> untuk menjamin keamanan dari bahan kimia berbahaya. Tanyakan spesifikasi penyusutan kain (harus < 5% setelah dicuci) dan kerapatan jahitan (GSM)."
    },
    zh: {
      match: "浙江（绍兴、义乌、宁波）和福建（泉州）拥有密集的纺织产业带，提供高度自动化的织造工艺和极具竞争力的面料原材料成本。",
      watch: "索取 <span>OEKO-TEX Standard 100</span> 认证以确保无有害化学残留。要求工厂提供缩水率指标（水洗后需小于 5%）以及克重（GSM）和针步密度规格。"
    }
  },
  packaging: {
    en: {
      match: "Paper and pulp processing hubs in Guangdong and Fujian utilize high-speed Heidelberg offset printing lines for crisp details.",
      watch: "Ensure paper packaging uses <span>FSC certified</span> board. Watch out for heavy solvent glue odors (use soy-based ink instead). Request double-wall structural samples for shipping box durability."
    },
    id: {
      match: "Pusat pemrosesan kertas dan bubur kertas di Guangdong dan Fujian menggunakan mesin cetak offset Heidelberg berkecepatan tinggi untuk detail cetak yang tajam.",
      watch: "Pastikan kemasan kertas menggunakan papan bersertifikat <span>FSC</span>. Waspadai bau lem pelarut kimia yang menyengat (minta penggunaan tinta kedelai). Minta sampel dinding ganda untuk ketahanan kotak pengiriman."
    },
    zh: {
      match: "广东和福建的纸浆加工枢纽采用高速海德堡胶印生产线，印刷细节清晰度极高。",
      watch: "确保纸张包装采用 <span>FSC 环保认证</span> 纸板。警惕重溶剂胶水异味（要求使用大豆油墨印刷）。针对纸箱耐破度，务必在批量生产前要求提供双瓦楞样品。"
    }
  },
  furniture: {
    en: {
      match: "Foshan (Guangdong) is the global capital for premium home and office furniture. Specialized steel tube bending and top-grain leather processing clusters are abundant here.",
      watch: "Look for <span>ANSI/BIFMA certification reports</span> for desk and office chair gas lifts. Inspect wood moisture content to prevent cracking when shipped to drier climates."
    },
    id: {
      match: "Foshan (Guangdong) adalah ibukota global untuk furnitur rumah dan kantor premium. Kluster pembengkokan pipa baja khusus dan pemrosesan kulit top-grain sangat melimpah di sini.",
      watch: "Cari laporan <span>sertifikasi ANSI/BIFMA</span> untuk komponen pengangkat gas kursi kantor. Periksa kadar air kayu untuk mencegah retak saat dikirim ke wilayah beriklim kering."
    },
    zh: {
      match: "广东佛山是全球中高端办公和民用家具之都。这里拥有极其丰富的设计、钢管弯曲加工和真皮处理产业集群。",
      watch: "采购办公椅时，务必核查气压棒的 <span>ANSI/BIFMA 检测报告</span>。针对实木家具，应严格检验含水率，以防出海到干燥气候国家时发生开裂。"
    }
  },
  machinery: {
    en: {
      match: "Jinan (Shandong) and Suzhou (Jiangsu) specialize in high-power fiber laser machines, robust cast steel CNC frames, and precision engineering parts.",
      watch: "Electrical safety wiring is crucial; check for authentic <span>CE-LVD and FDA laser safety class certifications</span>. Request calibration logs for coordinate tables before freight loading."
    },
    id: {
      match: "Jinan (Shandong) dan Suzhou (Jiangsu) berspesialisasi dalam mesin laser serat berdaya tinggi, rangka CNC baja cor yang kokoh, dan suku cadang teknik presisi.",
      watch: "Keamanan kabel listrik sangat penting; periksa sertifikasi <span>CE-LVD dan sertifikasi kelas keselamatan laser FDA</span> yang asli. Minta log kalibrasi sebelum pengiriman barang."
    },
    zh: {
      match: "山东济南和江苏苏州专注于高功率光纤激光机、重型铸钢 CNC 机架以及精密工程元器件的生产制造。",
      watch: "电气布线安全至关重要，须检查真实的 <span>CE-LVD 证书和 FDA 激光安全等级认证</span>。装柜出运前，必须要求厂家提供坐标工作台的精度校验记录。"
    }
  },
  medical: {
    en: {
      match: "Suzhou and Shenzhen medical device parks operate class 100,000 cleanrooms and maintain complete quality management certificates.",
      watch: "Check for <span>ISO 13485 (Medical Devices)</span> registration. Verify laboratory reports confirming PFE/BFE filtration efficiencies for masks."
    },
    id: {
      match: "Kawasan industri alat medis Suzhou dan Shenzhen mengoperasikan ruang steril (cleanroom) kelas 100.000 dan mempertahankan sertifikat manajemen mutu yang lengkap.",
      watch: "Periksa pendaftaran <span>ISO 13485 (Alat Medis)</span> yang valid. Verifikasi laporan laboratorium yang mengonfirmasi efisiensi filtrasi PFE/BFE untuk masker."
    },
    zh: {
      match: "江苏苏州和广东深圳医疗器械园区拥有完备的十万级净化车间，并严格执行全面的质量管理体系。",
      watch: "必须核实 <span>ISO 13485 (医疗器械质量管理体系)</span> 证书。针对口罩及防护服，须核查证实 PFE/BFE 过滤效率的专业实验室检测报告。"
    }
  }
};

/* ==========================================================
   INITIALIZATION & MAIN EVENTS
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTrending();
  initLanguages();
  initEventHandlers();
  applyFiltersAndRender();
});

// 1. Particle Background System
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.fillStyle = `rgba(0, 229, 255, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  function init() {
    const numParticles = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < numParticles; i++) {
      particlesArray.push(new Particle());
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    
    // Draw links between nearby particles
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.04)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < particlesArray.length; i++) {
      for (let j = i + 1; j < particlesArray.length; j++) {
        const dx = particlesArray[i].x - particlesArray[j].x;
        const dy = particlesArray[i].y - particlesArray[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 120) {
          ctx.beginPath();
          ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
          ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  
  init();
  animate();
}

// 2. Initialize Trending List
function initTrending() {
  trendingPills.innerHTML = '';
  trendingKeywords.forEach(item => {
    const pill = document.createElement('div');
    pill.className = 'trending-pill';
    
    const displayTerm = currentLang === 'zh' ? item.termZh : (currentLang === 'id' ? item.termId : item.term);
    pill.innerHTML = `
      <span>${displayTerm}</span>
      <span class="live-counter"><i class="fa-solid fa-fire"></i> ${item.count}</span>
    `;
    pill.addEventListener('click', () => {
      searchInput.value = displayTerm;
      searchQuery = displayTerm.toLowerCase();
      applyFiltersAndRender();
    });
    trendingPills.appendChild(pill);
  });
}

// 3. Initialize Language Switcher
function initLanguages() {
  languageSelect.value = currentLang;
  languageSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    updateUILanguage();
    initTrending();
    applyFiltersAndRender();
  });
  updateUILanguage();
}

function updateUILanguage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = translations[currentLang][key];
    if (translation) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translation;
      } else {
        el.textContent = translation;
      }
    }
  });

  // Specific logo translations
  const logoSub = document.getElementById('logoSub');
  logoSub.textContent = translations[currentLang].appSubtitle.toUpperCase();

  // Range text labels update
  updateSliderLabelTexts();
}

function updateSliderLabelTexts() {
  priceVal.textContent = `$${parseFloat(priceRange.value).toFixed(2)}`;
  moqVal.textContent = `${parseInt(moqRange.value).toLocaleString()} pcs`;
  leadTimeVal.textContent = `${leadTimeRange.value} ${currentLang === 'zh' ? '天' : 'days'}`;
}

// 4. Register Event Handlers
function initEventHandlers() {
  // Search actions
  searchBtn.addEventListener('click', () => {
    searchQuery = searchInput.value.toLowerCase().trim();
    applyFiltersAndRender();
  });
  
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      searchQuery = searchInput.value.toLowerCase().trim();
      applyFiltersAndRender();
      autocompleteDropdown.style.display = 'none';
    }
  });

  // Autocomplete suggestions search
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    if (!val) {
      autocompleteDropdown.style.display = 'none';
      if (searchQuery !== '') {
        searchQuery = '';
        applyFiltersAndRender();
      }
      return;
    }
    
    const matches = autocompleteDatabase.filter(item => 
      item.text.toLowerCase().includes(val) || 
      item.textId.toLowerCase().includes(val) || 
      item.textZh.toLowerCase().includes(val)
    ).slice(0, 3);
    
    if (matches.length > 0) {
      autocompleteDropdown.innerHTML = '';
      matches.forEach(match => {
        const item = document.createElement('div');
        item.className = 'autocomplete-item';
        const displayLabel = currentLang === 'zh' ? match.textZh : (currentLang === 'id' ? match.textId : match.text);
        item.innerHTML = `
          <i class="fa-solid ${match.icon}"></i>
          <span>${displayLabel}</span>
        `;
        item.addEventListener('click', () => {
          searchInput.value = displayLabel;
          searchQuery = displayLabel.toLowerCase();
          autocompleteDropdown.style.display = 'none';
          applyFiltersAndRender();
        });
        autocompleteDropdown.appendChild(item);
      });
      autocompleteDropdown.style.display = 'block';
    } else {
      autocompleteDropdown.style.display = 'none';
    }
  });

  // Hide autocomplete on click outside
  document.addEventListener('click', (e) => {
    if (e.target !== searchInput) {
      autocompleteDropdown.style.display = 'none';
    }
  });

  // Category buttons
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      activeCategory = card.getAttribute('data-category');
      applyFiltersAndRender();
    });
  });

  // Sliders input
  priceRange.addEventListener('input', () => {
    updateSliderLabelTexts();
    applyFiltersAndRender();
  });
  moqRange.addEventListener('input', () => {
    updateSliderLabelTexts();
    applyFiltersAndRender();
  });
  leadTimeRange.addEventListener('input', () => {
    updateSliderLabelTexts();
    applyFiltersAndRender();
  });
  
  ratingFilter.addEventListener('change', applyFiltersAndRender);
  locationFilter.addEventListener('change', applyFiltersAndRender);
  tradeAssuranceFilter.addEventListener('change', applyFiltersAndRender);
  onlineFilter.addEventListener('change', applyFiltersAndRender);
  
  resetFiltersBtn.addEventListener('click', () => {
    priceRange.value = 500;
    moqRange.value = 10000;
    leadTimeRange.value = 30;
    ratingFilter.value = '0';
    locationFilter.value = 'all';
    tradeAssuranceFilter.checked = false;
    onlineFilter.checked = false;
    document.querySelectorAll('.cert-checkbox').forEach(cb => cb.checked = false);
    
    // Reset category cards
    activeCategory = 'all';
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
    const allCatCard = document.querySelector('.category-card[data-category="all"]');
    if (allCatCard) allCatCard.classList.add('active');
    
    // Reset search query
    searchInput.value = '';
    searchQuery = '';
    autocompleteDropdown.style.display = 'none';

    updateSliderLabelTexts();
    applyFiltersAndRender();
  });

  document.querySelectorAll('.cert-checkbox').forEach(cb => {
    cb.addEventListener('change', applyFiltersAndRender);
  });

  // View Mode switches
  gridToggleBtn.addEventListener('click', () => {
    gridToggleBtn.classList.add('active');
    mapToggleBtn.classList.remove('active');
    gridViewPanel.style.display = 'grid';
    mapViewPanel.style.display = 'none';
  });

  mapToggleBtn.addEventListener('click', () => {
    mapToggleBtn.classList.add('active');
    gridToggleBtn.classList.remove('active');
    gridViewPanel.style.display = 'none';
    mapViewPanel.style.display = 'block';
    renderMapPins(filteredSuppliers);
  });

  // Floating chatbot trigger
  chatAssistantTrigger.addEventListener('click', () => {
    chatAssistantWindow.classList.toggle('active');
  });

  closeChatBtn.addEventListener('click', () => {
    chatAssistantWindow.classList.remove('active');
  });

  chatSendBtn.addEventListener('click', handleChatSendMessage);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleChatSendMessage();
  });

  // Details Modal close
  closeDetailsModalBtn.addEventListener('click', () => {
    supplierDetailsModal.classList.remove('active');
  });

  // Modal Tab navigation
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      
      // Update actual active content
      document.querySelectorAll('.modal-tab-content').forEach(content => {
        content.classList.remove('active');
      });
      
      // Select correctly
      if (tabId === 'tab-overview') {
        document.getElementById('tab-overview').classList.add('active');
      } else if (tabId === 'tab-scorecard') {
        document.getElementById('tab-tab-scorecard').classList.add('active');
        // Render Canvas
        setTimeout(renderRadarChart, 50);
      } else if (tabId === 'tab-reviews') {
        document.getElementById('tab-tab-reviews').classList.add('active');
      } else if (tabId === 'tab-contact') {
        document.getElementById('tab-tab-contact').classList.add('active');
      }
    });
  });

  // Comparison buttons
  closeCompareModalBtn.addEventListener('click', () => {
    compareModal.classList.remove('active');
  });

  compareFloatingActionBtn.addEventListener('click', () => {
    if (selectedCompareIds.length < 2) {
      alert(translations[currentLang].compSelectAtLeast);
      return;
    }
    openComparisonModal();
  });

  // Shortlist clear
  clearShortlistBtn.addEventListener('click', () => {
    shortlist = [];
    updateShortlistUI();
    applyFiltersAndRender();
  });

  exportCsvBtn.addEventListener('click', exportShortlistAsCSV);
  exportPdfBtn.addEventListener('click', exportShortlistAsPDF);

  // Inquiry Builder
  openInquiryBuilderBtn.addEventListener('click', () => {
    inquiryResultsBlock.style.display = 'none';
    if (activeSupplier) {
      document.getElementById('iqProduct').value = currentLang === 'zh' ? activeSupplier.mainProductsZh[0] : (currentLang === 'id' ? activeSupplier.mainProductsId[0] : activeSupplier.mainProducts[0]);
      document.getElementById('iqQty').value = activeSupplier.moq;
      document.getElementById('iqPrice').value = activeSupplier.priceRange.min.toFixed(2);
    }
    inquiryBuilderModal.classList.add('active');
  });

  closeInquiryModalBtn.addEventListener('click', () => {
    inquiryBuilderModal.classList.remove('active');
  });

  generateInquiryBtn.addEventListener('click', handleGenerateAIInquiryLetter);

  // Touch Swipe gestures to dismiss bottom sheet modal on mobile
  let touchStartY = 0;
  let touchEndY = 0;
  
  bottomSheetHandle.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
  });
  
  bottomSheetHandle.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    if (touchEndY - touchStartY > 100) { // Dragged down more than 100px
      supplierDetailsModal.classList.remove('active');
    }
  });

  // Copy buttons
  copyInquiryEnBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(aiInquiryText.textContent);
    showCopyFeedback(copyInquiryEnBtn);
  });

  copyInquiryZhBtn.addEventListener('click', () => {
    const textToCopy = getInquiryLetterText(activeSupplier, 'zh');
    navigator.clipboard.writeText(textToCopy);
    showCopyFeedback(copyInquiryZhBtn);
  });

  copyFinalEnBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(finalInquiryEn.textContent);
    showCopyFeedback(copyFinalEnBtn);
  });

  copyFinalZhBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(finalInquiryZh.textContent);
    showCopyFeedback(copyFinalZhBtn);
  });

  // Close modals on clicking outside of content
  [supplierDetailsModal, inquiryBuilderModal, compareModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
}

function showCopyFeedback(btn) {
  const origText = btn.textContent;
  btn.textContent = translations[currentLang].copied;
  btn.style.background = '#00ff66';
  btn.style.color = '#000';
  setTimeout(() => {
    btn.textContent = origText;
    btn.style.background = '';
    btn.style.color = '';
  }, 1500);
}

/* ==========================================================
   FILTERING & RENDER ENGINE
   ========================================================== */

function applyFiltersAndRender() {
  // Get active filters
  const maxPrice = parseFloat(priceRange.value);
  const maxMoq = parseInt(moqRange.value);
  const maxLeadTime = parseInt(leadTimeRange.value);
  const minRating = parseFloat(ratingFilter.value);
  const selectedRegion = locationFilter.value;
  const requireTA = tradeAssuranceFilter.checked;
  const requireOnline = onlineFilter.checked;
  
  // Selected certs
  const certsChecked = [];
  document.querySelectorAll('.cert-checkbox:checked').forEach(cb => {
    certsChecked.push(cb.value);
  });

  // Filter suppliers list
  const filtered = suppliers.filter(supplier => {
    // 1. Category check
    if (activeCategory !== 'all' && supplier.category !== activeCategory) {
      return false;
    }
    
    // 2. Keyword Search check
    if (searchQuery) {
      const nameMatch = supplier.name.toLowerCase().includes(searchQuery) || supplier.nameZh.toLowerCase().includes(searchQuery);
      const cityMatch = supplier.city.toLowerCase().includes(searchQuery) || supplier.province.toLowerCase().includes(searchQuery);
      
      const productsList = [
        ...supplier.mainProducts,
        ...supplier.mainProductsId,
        ...supplier.mainProductsZh
      ].join(' ').toLowerCase();
      
      const productMatch = productsList.includes(searchQuery);
      if (!nameMatch && !cityMatch && !productMatch) return false;
    }

    // 3. Price check
    if (supplier.priceRange.min > maxPrice) return false;
    
    // 4. MOQ check
    if (supplier.moq > maxMoq) return false;

    // 5. Lead Time check
    if (supplier.leadTime > maxLeadTime) return false;

    // 6. Rating check
    if (supplier.rating < minRating) return false;

    // 7. Certifications check
    if (certsChecked.length > 0) {
      const hasAll = certsChecked.every(c => supplier.certifications.includes(c));
      if (!hasAll) return false;
    }

    // 8. Region check
    if (selectedRegion !== 'all' && supplier.province !== selectedRegion) {
      return false;
    }

    // 9. Trade assurance check
    if (requireTA && !supplier.tradeAssurance) return false;

    // 10. Online check
    if (requireOnline && supplier.onlineStatus !== 'online') return false;

    return true;
  });

  // Update Count
  document.getElementById('activeCount').textContent = filtered.length;
  
  filteredSuppliers = filtered;
  
  // Render Panels
  renderGridView(filtered);
  renderMapPins(filtered);
  updateMarketIntel(filtered);
  updateAIInsightBanner(filtered);
}

// Render Grid Supplier Cards
function renderGridView(data) {
  gridViewPanel.innerHTML = '';
  
  if (data.length === 0) {
    gridViewPanel.innerHTML = `
      <div class="empty-view">
        <i class="fa-solid fa-compass-drafting"></i>
        <h3>No suppliers found</h3>
        <p>${translations[currentLang].noResults}</p>
      </div>
    `;
    return;
  }

  data.forEach(supplier => {
    const isFav = shortlist.some(item => item.id === supplier.id);
    const isCompareChecked = selectedCompareIds.includes(supplier.id);
    
    const card = document.createElement('div');
    card.className = 'supplier-card';
    
    const localName = currentLang === 'zh' ? supplier.nameZh : supplier.name;
    const localProducts = currentLang === 'zh' ? supplier.mainProductsZh.join(', ') : (currentLang === 'id' ? supplier.mainProductsId.join(', ') : supplier.mainProducts.join(', '));
    const localLocation = currentLang === 'zh' ? `${supplier.provinceZh} ${supplier.cityZh}` : `${supplier.city}, ${supplier.province}`;
    
    // Status text translation
    let statusText = supplier.lastSeen;
    if (currentLang === 'zh') statusText = supplier.lastSeenZh;
    else if (currentLang === 'id') statusText = supplier.lastSeenId;

    card.innerHTML = `
      <div>
        <div class="card-header-top">
          <div class="status-label">
            <span class="status-indicator-dot status-${supplier.onlineStatus}"></span>
            <span>${statusText}</span>
          </div>
          <button class="favorite-btn ${isFav ? 'active' : ''}" data-supplier-id="${supplier.id}">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
        
        <h3 class="supplier-name">${localName}</h3>
        
        <div style="margin-bottom: 8px;">
          <div class="location-badge">
            <i class="fa-solid fa-map-pin" style="color: var(--accent-cyan);"></i>
            <span>${localLocation}</span>
          </div>
        </div>

        <div class="badge-row">
          <span class="badge-tag badge-verified">${translations[currentLang].verifiedBadge}</span>
          ${supplier.tradeAssurance ? `<span class="badge-tag badge-ta">${translations[currentLang].tradeAssuranceBadge}</span>` : ''}
        </div>

        <div class="ratings-row">
          <div class="stars">
            ${getStarRatingIcons(supplier.rating)}
          </div>
          <span>${supplier.rating.toFixed(1)}</span>
          <span class="reviews-count">(${supplier.reviewCount})</span>
          
          <!-- Trust Score Badge -->
          <div class="card-trust-score">
            <div class="trust-badge-circle">${supplier.trustScore}</div>
            <div class="tooltip-box">
              <strong style="color:#fff">${translations[currentLang].trustScoreLabel}: ${supplier.trustScore}/100</strong>
              <p style="margin-top:4px">${translations[currentLang].trustTooltip}</p>
            </div>
          </div>
        </div>

        <div class="supplier-specs">
          <div class="spec-item">
            <span class="spec-lbl" data-i18n="moqLabel">${translations[currentLang].moqLabel}</span>
            <span class="spec-val">${supplier.moq} units</span>
          </div>
          <div class="spec-item">
            <span class="spec-lbl" data-i18n="leadTimeLabel">${translations[currentLang].leadTimeLabel}</span>
            <span class="spec-val">${supplier.leadTime} days</span>
          </div>
        </div>

        <div class="card-products">
          <strong>${translations[currentLang].productsLabel}</strong> ${localProducts}
        </div>
      </div>

      <div class="card-actions">
        <label class="compare-checkbox-label" title="Add to comparison">
          <input type="checkbox" class="compare-checkbox" value="${supplier.id}" ${isCompareChecked ? 'checked' : ''}>
          <i class="fa-solid ${isCompareChecked ? 'fa-square-check' : 'fa-square'}" style="color: ${isCompareChecked ? 'var(--accent-cyan)' : 'var(--text-muted)'}; font-size: 18px;"></i>
        </label>
        <button class="details-trigger-btn" data-supplier-id="${supplier.id}">
          ${translations[currentLang].contactSupplier}
        </button>
      </div>
    `;

    // Heart shortcut
    card.querySelector('.favorite-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleShortlist(supplier);
    });

    // Checkbox shortcut
    card.querySelector('.compare-checkbox').addEventListener('change', (e) => {
      toggleCompareSelection(supplier.id, e.target.checked);
    });

    // Details button
    card.querySelector('.details-trigger-btn').addEventListener('click', () => {
      openSupplierDetailsModal(supplier);
    });

    gridViewPanel.appendChild(card);
  });
}

function getStarRatingIcons(rating) {
  let starsHtml = '';
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  
  for (let i = 0; i < fullStars; i++) starsHtml += '<i class="fa-solid fa-star"></i>';
  if (halfStar) starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
  for (let i = 0; i < emptyStars; i++) starsHtml += '<i class="fa-regular fa-star"></i>';
  return starsHtml;
}

// 5. Market Intelligence Data Updater
function updateMarketIntel(data) {
  const intelPriceRange = document.getElementById('intelPriceRange');
  const intelMoqRange = document.getElementById('intelMoqRange');
  const intelCities = document.getElementById('intelCities');
  
  if (data.length === 0) {
    intelPriceRange.textContent = '-';
    intelMoqRange.textContent = '-';
    intelCities.textContent = '-';
    return;
  }

  const prices = data.map(s => s.priceRange.min);
  const moqs = data.map(s => s.moq);
  
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...data.map(s => s.priceRange.max));
  const minMoq = Math.min(...moqs);
  const maxMoq = Math.max(...moqs);

  intelPriceRange.textContent = `$${minPrice.toFixed(2)} - $${maxPrice.toFixed(2)}`;
  intelMoqRange.textContent = `${minMoq} - ${maxMoq.toLocaleString()} units`;
  
  // Find top cities
  const citiesCount = {};
  data.forEach(s => {
    const city = currentLang === 'zh' ? s.cityZh : s.city;
    citiesCount[city] = (citiesCount[city] || 0) + 1;
  });
  
  const sortedCities = Object.keys(citiesCount).sort((a,b) => citiesCount[b] - citiesCount[a]);
  intelCities.textContent = sortedCities.slice(0, 3).join(', ');
}

// 6. AI Match Insight Banner Updater
function updateAIInsightBanner(data) {
  if (!searchQuery && activeCategory === 'all') {
    aiInsightBanner.style.display = 'none';
    return;
  }

  let cat = activeCategory;
  if (cat === 'all' && data.length > 0) {
    // Infer category from the first matched supplier
    cat = data[0].category;
  }

  const template = aiSourcingIntel[cat];
  if (template) {
    aiInsightBanner.style.display = 'block';
    
    const block = template[currentLang] || template['en'];
    aiInsightText.innerHTML = `<strong>${translations[currentLang].aiInsightMatch}</strong> ${block.match}`;
    aiInsightWatchList.innerHTML = `<strong>${translations[currentLang].aiInsightWatch}</strong> ${block.watch}`;
  } else {
    // Generic
    aiInsightBanner.style.display = 'block';
    aiInsightText.innerHTML = `<strong>${translations[currentLang].aiInsightMatch}</strong> ` + 
      (currentLang === 'zh' ? "根据您的筛选和搜索关键词，我们从中国主要制造业产业带为您精选了匹配度最高的工厂商家。" : 
       (currentLang === 'id' ? "Berdasarkan kata kunci pencarian dan filter Anda, kami mencocokkan pabrik terbaik dari gugusan industri manufaktur utama di Tiongkok." : 
        "Based on your search keyword and active filters, we matched top factories located in key manufacturing hubs in China."));
    aiInsightWatchList.innerHTML = `<strong>${translations[currentLang].aiInsightWatch}</strong> ` +
      (currentLang === 'zh' ? "请核实工厂的营业执照范围，确保产品通过目的地国家所要求的认证标准。" : 
       (currentLang === 'id' ? "Konfirmasikan ruang lingkup lisensi bisnis pabrik dan pastikan standar sertifikasi sesuai untuk negara tujuan." : 
        "Always verify factory licensing scope and ensure cert standards match your destination market requirements."));
  }
}

/* ==========================================================
   SHORTLIST & EXPORTS
   ========================================================== */

function toggleShortlist(supplier) {
  const index = shortlist.findIndex(item => item.id === supplier.id);
  if (index > -1) {
    shortlist.splice(index, 1);
  } else {
    shortlist.push(supplier);
  }
  updateShortlistUI();
  applyFiltersAndRender();
}

function updateShortlistUI() {
  shortlistItems.innerHTML = '';
  
  if (shortlist.length === 0) {
    shortlistItems.innerHTML = `
      <div style="font-size: 12px; color: var(--text-muted); text-align: center; padding: 12px 0;" data-i18n="shortlistEmpty">
        ${translations[currentLang].shortlistEmpty}
      </div>
    `;
    shortlistActionContainer.style.display = 'none';
    return;
  }

  shortlistActionContainer.style.display = 'block';
  
  shortlist.forEach(supplier => {
    const item = document.createElement('div');
    item.className = 'shortlist-item';
    
    const localName = currentLang === 'zh' ? supplier.nameZh : supplier.name;
    const localLocation = currentLang === 'zh' ? supplier.cityZh : supplier.city;
    
    item.innerHTML = `
      <div>
        <div class="shortlist-name">${localName}</div>
        <span style="font-size: 11px; color: var(--text-muted);"><i class="fa-solid fa-location-dot"></i> ${localLocation}</span>
      </div>
      <button class="shortlist-remove-btn" title="Remove from Shortlist">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    `;
    
    item.querySelector('.shortlist-remove-btn').addEventListener('click', () => {
      toggleShortlist(supplier);
      applyFiltersAndRender();
    });
    
    shortlistItems.appendChild(item);
  });
}

// Export Shortlist as CSV
function exportShortlistAsCSV() {
  if (shortlist.length === 0) return;
  
  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "Supplier Name,Category,City,Province,MOQ,Price Min,Price Max,Lead Time,Rating,Trust Score,Certifications,Alibaba Profile\r\n";
  
  shortlist.forEach(s => {
    const row = [
      `"${s.name}"`,
      s.category,
      s.city,
      s.province,
      s.moq,
      s.priceRange.min,
      s.priceRange.max,
      s.leadTime,
      s.rating,
      s.trustScore,
      `"${s.certifications.join(', ')}"`,
      s.alibabaLink
    ].join(",");
    csvContent += row + "\r\n";
  });
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `SinoSource_Shortlist_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Export Shortlist as PDF (Simulating print frame styling)
function exportShortlistAsPDF() {
  if (shortlist.length === 0) return;
  
  const printWindow = window.open('', '_blank');
  
  let html = `
    <html>
    <head>
      <title>Sino Source Procurement Shortlist</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #2c3e50; padding: 30px; }
        .header { border-bottom: 2px solid #00b8d4; padding-bottom: 12px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
        h1 { margin: 0; font-size: 24px; color: #0f172a; }
        h2 { font-size: 16px; color: #00b8d4; margin-top: 4px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #e2e8f0; padding: 12px 10px; text-align: left; font-size: 13px; }
        th { background-color: #f8fafc; color: #0f172a; font-weight: 700; }
        .score-badge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-weight: 700; background-color: #e0fcfc; color: #00b8d4; }
        .footer { margin-top: 50px; font-size: 11px; text-align: center; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 16px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <h1>SINO SOURCE</h1>
          <h2>Chinese Factory Procurement Shortlist</h2>
        </div>
        <div style="text-align: right; font-size: 12px; color: #64748b;">
          Generated on: ${new Date().toLocaleDateString()}<br/>
          Total Selected: ${shortlist.length} Suppliers
        </div>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Supplier Name</th>
            <th>Location</th>
            <th>Category</th>
            <th>MOQ</th>
            <th>Price range</th>
            <th>Lead Time</th>
            <th>Rating</th>
            <th>Trust Score</th>
            <th>Certificates</th>
          </tr>
        </thead>
        <tbody>
  `;

  shortlist.forEach(s => {
    html += `
      <tr>
        <td><strong>${s.name}</strong><br/><span style="color:#64748b; font-size:11px;">${s.nameZh}</span></td>
        <td>${s.city}, ${s.province}</td>
        <td>${s.category.toUpperCase()}</td>
        <td>${s.moq} units</td>
        <td>$${s.priceRange.min.toFixed(2)} - $${s.priceRange.max.toFixed(2)}</td>
        <td>${s.leadTime} days</td>
        <td>⭐ ${s.rating.toFixed(1)}</td>
        <td><span class="score-badge">${s.trustScore}</span></td>
        <td>${s.certifications.join(', ')}</td>
      </tr>
    `;
  });

  html += `
        </tbody>
      </table>
      
      <div class="footer">
        Confidential Procurement Briefing - Sino Source AI Finder
      </div>
    </body>
    </html>
  `;
  
  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 250);
}

/* ==========================================================
   SUPPLIER DETAIL MODAL & RADAR CANVAS
   ========================================================== */

function openSupplierDetailsModal(supplier) {
  activeSupplier = supplier;
  activeTab = 'tab-overview';
  
  // Tab indicators reset
  tabButtons.forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-tab') === 'tab-overview') btn.classList.add('active');
  });
  tabContents.forEach(c => {
    c.classList.remove('active');
  });
  document.getElementById('tab-overview').classList.add('active');

  // Supplier text details
  const name = currentLang === 'zh' ? supplier.nameZh : supplier.name;
  const nameZh = currentLang === 'zh' ? supplier.name : supplier.nameZh;
  const city = currentLang === 'zh' ? supplier.cityZh : supplier.city;
  const province = currentLang === 'zh' ? supplier.provinceZh : supplier.province;
  
  modalSupplierName.textContent = name;
  modalSupplierNameZh.textContent = nameZh;
  modalLocBadge.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${city}, ${province}`;
  
  // Trade indicators badges
  modalBadgeRow.innerHTML = `
    <span class="badge-tag badge-verified">${translations[currentLang].verifiedBadge}</span>
    ${supplier.tradeAssurance ? `<span class="badge-tag badge-ta">${translations[currentLang].tradeAssuranceBadge}</span>` : ''}
  `;

  // Overview values
  overviewYears.textContent = `${supplier.yearsInBusiness} ${currentLang === 'zh' ? '年' : 'Years'}`;
  overviewRespRate.textContent = `${supplier.responseRate}%`;
  overviewRespTime.textContent = supplier.responseTime;
  overviewLoc.textContent = `${city}, ${province}`;
  overviewProducts.textContent = currentLang === 'zh' ? supplier.mainProductsZh.join(', ') : (currentLang === 'id' ? supplier.mainProductsId.join(', ') : supplier.mainProducts.join(', '));
  
  // Overview Certs tags
  overviewCerts.innerHTML = '';
  supplier.certifications.forEach(cert => {
    const span = document.createElement('span');
    span.className = 'location-badge';
    span.style.borderColor = 'var(--accent-teal)';
    span.style.color = 'var(--accent-cyan)';
    span.textContent = cert;
    overviewCerts.appendChild(span);
  });

  // Reviews Tab Summary
  reviewsSummaryRating.textContent = supplier.rating.toFixed(1);
  reviewsSummaryStars.innerHTML = getStarRatingIcons(supplier.rating);
  reviewsSummaryCount.textContent = `${supplier.reviewCount} ${currentLang === 'zh' ? '条买家评价' : 'Reviews'}`;
  
  // Custom generated review sentiment desc matching keyword
  const sentimentTranslation = translations[currentLang].buyerSentimentDesc;
  document.getElementById('modalSentimentDesc').textContent = sentimentTranslation;

  // Render Reviews List
  modalReviewsList.innerHTML = '';
  supplier.reviews.forEach(rev => {
    const revCard = document.createElement('div');
    revCard.className = 'single-review-card';
    
    revCard.innerHTML = `
      <div class="review-card-hdr">
        <div class="review-user-info">
          <span style="font-size:16px;">${rev.flag}</span>
          <strong>${rev.user}</strong>
          <span style="color:var(--text-muted)">|</span>
          <span style="color:var(--text-secondary)">${translations[currentLang].orderSizeLabel} ${rev.orderSize}</span>
        </div>
        <div class="stars">${getStarRatingIcons(rev.rating)}</div>
      </div>
      <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.4;">${rev.comment}</p>
      <div style="margin-top: 8px;">
        <span class="verified-purchase-badge"><i class="fa-solid fa-circle-check"></i> ${translations[currentLang].verifiedPurchase}</span>
      </div>
    `;
    modalReviewsList.appendChild(revCard);
  });

  // Contact Channels
  contactWhatsApp.href = `https://wa.me/8613800000000?text=Hi%20${encodeURIComponent(supplier.name)},%20I%20am%20interested%20in%20your%20sourcing%20capabilities.`;
  contactWhatsAppNum.textContent = `WhatsApp: +86 138-0245-${Math.floor(1000 + Math.random() * 9000)}`;
  contactWeChatId.textContent = `WeChat ID: ${supplier.name.split(' ')[0].toLowerCase()}_factory`;
  
  weChatQrBox.style.display = 'none'; // Hide QR code until user clicks WeChat trigger
  contactWeChatTrigger.onclick = () => {
    weChatQrBox.style.display = weChatQrBox.style.display === 'none' ? 'flex' : 'none';
  };

  // Inquiry templates generator
  aiInquiryText.textContent = getInquiryLetterText(supplier, currentLang);

  // Toggle Details
  supplierDetailsModal.classList.add('active');
}

// Custom Inquiry Letter Generator
function getInquiryLetterText(supplier, lang) {
  const localName = lang === 'zh' ? supplier.nameZh : supplier.name;
  const prod = lang === 'zh' ? supplier.mainProductsZh[0] : (lang === 'id' ? supplier.mainProductsId[0] : supplier.mainProducts[0]);
  const minMoq = supplier.moq;
  const targetPrice = supplier.priceRange.min.toFixed(2);
  const certsList = supplier.certifications.join(', ');

  if (lang === 'zh') {
    return `尊敬的销售团队，

您好！

我们在 SINO SOURCE 平台浏览了您工厂的资料。对于您公司的 ${prod} 产品，我们非常感兴趣。

根据我们当前的采购计划，有以下信息需要确认：
1. 首次样板试产订单的起订量 (MOQ) 是否可以为 ${minMoq} 个？
2. 批量采购目标单价在 ${targetPrice} 美金左右，请问是否能达成？
3. 你们是否持有全套的 ${certsList} 认证证书？
4. 请告知从确认样板到批量出货的标准交货周期。

期待您的尽快回复，谢谢！

顺祝商祺，
国际采购部`;
  } else if (lang === 'id') {
    return `Kepada Tim Penjualan ${localName},

Halo!

Kami menemukan profil pabrik Anda di SINO SOURCE dan sangat tertarik dengan produk ${prod} yang Anda produksi.

Untuk rencana pengadaan kami, mohon bantuannya untuk mengonfirmasi beberapa hal berikut:
1. Apakah MOQ awal untuk pesanan sampel/uji coba bisa sebesar ${minMoq} pcs?
2. Target harga per unit kami adalah sekitar $${targetPrice} USD. Apakah penawaran ini dapat diterima?
3. Apakah Anda memiliki dokumen sertifikasi lengkap untuk ${certsList}?
4. Berapa rata-rata waktu produksi (lead time) sejak sampel disetujui?

Kami menantikan tanggapan Anda sesegera mungkin. Terima kasih!

Salam hangat,
Tim Pengadaan Internasional`;
  } else {
    return `Dear Sales Team of ${localName},

Hello!

We found your factory profile on SINO SOURCE and are highly interested in your ${prod} products.

Regarding our current sourcing plans, could you please confirm the following details:
1. Is it possible to negotiate an initial trial order of ${minMoq} units?
2. Our target price for mass production is around $${targetPrice} USD per unit. Can this be met?
3. Do you possess valid and complete certificates for ${certsList}?
4. What is your estimated production lead time after sample approval?

We look forward to receiving your quotation soon. Thanks!

Best regards,
International Sourcing Team`;
  }
}

// Render HTML5 Canvas Radar/Spider Chart
function renderRadarChart() {
  const canvas = document.getElementById('radar-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  // High DPI scaling
  const width = 300;
  const height = 300;
  canvas.width = width * 2;
  canvas.height = height * 2;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.scale(2, 2);

  const center = { x: width / 2, y: height / 2 };
  const radius = width / 2 - 45;
  const sides = 6;

  // Retrieve scores from activeSupplier scorecard
  const scores = activeSupplier ? [
    activeSupplier.scorecard.quality,
    activeSupplier.scorecard.price,
    activeSupplier.scorecard.communication,
    activeSupplier.scorecard.delivery,
    activeSupplier.scorecard.flexibility,
    activeSupplier.scorecard.trustworthiness
  ] : [80, 80, 80, 80, 80, 80];

  const labels = [
    translations[currentLang].dimQuality,
    translations[currentLang].dimPrice,
    translations[currentLang].dimComm,
    translations[currentLang].dimDelivery,
    translations[currentLang].dimFlex,
    translations[currentLang].dimTrust
  ];

  ctx.clearRect(0, 0, width, height);

  // 1. Draw concentric hexagonal grid lines
  for (let level = 1; level <= 5; level++) {
    const lvlRadius = radius * (level / 5);
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const angle = i * (2 * Math.PI / sides) - Math.PI / 2;
      const x = center.x + lvlRadius * Math.cos(angle);
      const y = center.y + lvlRadius * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.stroke();
  }

  // 2. Draw axis lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  for (let i = 0; i < sides; i++) {
    const angle = i * (2 * Math.PI / sides) - Math.PI / 2;
    const x = center.x + radius * Math.cos(angle);
    const y = center.y + radius * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    
    // Write labels
    ctx.font = '500 10px "Outfit", sans-serif';
    ctx.fillStyle = '#94a3b8';
    
    // Placement alignment corrections
    const labelRadius = radius + 15;
    const lx = center.x + labelRadius * Math.cos(angle);
    const ly = center.y + labelRadius * Math.sin(angle);
    
    ctx.textAlign = Math.abs(Math.cos(angle)) < 0.1 ? 'center' : (Math.cos(angle) > 0 ? 'left' : 'right');
    ctx.textBaseline = 'middle';
    ctx.fillText(labels[i], lx, ly);
  }

  // 3. Draw matched scores polygon shape
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const scoreVal = scores[i] / 100; // Normalised to 1
    const angle = i * (2 * Math.PI / sides) - Math.PI / 2;
    const x = center.x + (radius * scoreVal) * Math.cos(angle);
    const y = center.y + (radius * scoreVal) * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 229, 255, 0.2)';
  ctx.fill();
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 4. Draw vertices coordinates dots
  ctx.fillStyle = '#00e5ff';
  for (let i = 0; i < sides; i++) {
    const scoreVal = scores[i] / 100;
    const angle = i * (2 * Math.PI / sides) - Math.PI / 2;
    const x = center.x + (radius * scoreVal) * Math.cos(angle);
    const y = center.y + (radius * scoreVal) * Math.sin(angle);
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    
    // Mini scores values text
    ctx.font = 'bold 8px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(scores[i].toString(), x, y - 8);
  }

  // Render sidebar progress bars alongside radar canvas
  const barsContainer = document.getElementById('scorecardBarsContainer');
  barsContainer.innerHTML = '';
  for (let i = 0; i < sides; i++) {
    const barRow = document.createElement('div');
    barRow.className = 'bar-row';
    barRow.innerHTML = `
      <div class="bar-info">
        <span>${labels[i]}</span>
        <span>${scores[i]}/100</span>
      </div>
      <div class="bar-bg">
        <div class="bar-fill" style="width: ${scores[i]}%;"></div>
      </div>
    `;
    barsContainer.appendChild(barRow);
  }
}

/* ==========================================================
   INQUIRY BUILDER LOGIC
   ========================================================== */

function handleGenerateAIInquiryLetter() {
  const prodName = document.getElementById('iqProduct').value.trim();
  const qty = document.getElementById('iqQty').value;
  const targetPrice = document.getElementById('iqPrice').value.trim();
  const reqs = document.getElementById('iqReqs').value.trim();

  if (!prodName || !qty || !targetPrice) return;

  const supplierNameEn = activeSupplier ? activeSupplier.name : "Sourcing Supplier";
  const supplierNameZh = activeSupplier ? activeSupplier.nameZh : "中国供应工厂";
  const certsList = activeSupplier ? activeSupplier.certifications.join(', ') : "CE, RoHS";

  // Compile final EN Inquiry
  const enText = `Dear Sales Team of ${supplierNameEn},

Hello!

We found your manufacturing profile and are highly interested in placing an order for the following customized product:
- Product Specs: ${prodName}
- Target Purchase Volume: ${qty} units
- Target Price: $${targetPrice} USD per unit

Our specific sourcing and logistics requirements:
${reqs ? `${reqs}` : 'Standard customized export packaging.'}

We also require confirmation on the following details:
1. Do you possess verified test reports or certificates for ${certsList}?
2. What is your estimated mass production lead time for this quantity?
3. Could you please share shipping cost estimates/terms (FOB/EXW)?

We look forward to reviewing your formal quotation and proceeding with sample testing.

Best regards,
International Procurement Division`;

  // Compile final Zh Inquiry
  const zhText = `尊敬的 ${supplierNameZh} 销售团队，

您好！

我们在检索平台了解了贵司的制造实力，现针对以下规格产品的采购定制，向贵司索取正式报价：
- 采购产品及规格: ${prodName}
- 目标订单量: ${qty} 件
- 期望单价: ${targetPrice} 美金 / 件

特殊定制与技术要求：
${reqs ? `${reqs}` : '标准外贸出口箱包装。'}

同时，请贵司协助确认以下事项：
1. 贵司是否拥有 ${certsList} 等出口检验认证？
2. 针对该批采购数量，标准大货生产交期（交货周期）是多久？
3. 能否提供 FOB 或 EXW 条款下的物流预估费用？

期待您的尽快回复，以便我们开展样品测试及后续合作。

顺祝商祺，
国际采购部`;

  finalInquiryEn.textContent = enText;
  finalInquiryZh.textContent = zhText;

  // Reveal block
  inquiryResultsBlock.style.display = 'block';
}

/* ==========================================================
   SUPPLIER COMPARISON SYSTEM
   ========================================================== */

function toggleCompareSelection(id, checked) {
  if (checked) {
    if (selectedCompareIds.length >= 3) {
      alert(translations[currentLang].compSelectMax);
      // Uncheck it
      applyFiltersAndRender();
      return;
    }
    selectedCompareIds.push(id);
  } else {
    const index = selectedCompareIds.indexOf(id);
    if (index > -1) selectedCompareIds.splice(index, 1);
  }

  updateCompareFloatingBarUI();
  applyFiltersAndRender();
}

function updateCompareFloatingBarUI() {
  if (selectedCompareIds.length > 0) {
    compareFloatingBar.classList.add('active');
    
    // Update count labels
    const countText = translations[currentLang].compareBtnWithCount.replace('{count}', selectedCompareIds.length);
    compareFloatingActionBtn.textContent = countText;
    
    compareFloatingText.textContent = `${selectedCompareIds.length} ${currentLang === 'zh' ? '家已选工厂进行对比' : (currentLang === 'id' ? 'supplier terpilih untuk perbandingan' : 'suppliers selected for comparison')}`;
  } else {
    compareFloatingBar.classList.remove('active');
  }
}

function openComparisonModal() {
  comparisonTable.innerHTML = '';
  
  // Find selected suppliers
  const compSuppliers = suppliers.filter(s => selectedCompareIds.includes(s.id));
  if (compSuppliers.length < 2) return;

  // AI winner logic recommendation
  // We recommend the supplier with the highest trustScore
  const winner = compSuppliers.reduce((max, s) => s.trustScore > max.trustScore ? s : max, compSuppliers[0]);

  // Build Head
  let thead = '<tr><th>' + translations[currentLang].compSupplier + '</th>';
  compSuppliers.forEach(s => {
    const name = currentLang === 'zh' ? s.nameZh : s.name;
    thead += `<th>${name}</th>`;
  });
  thead += '</tr>';

  // Build rows array matching dimensions
  const rows = [
    { label: translations[currentLang].compWinner, key: 'winner' },
    { label: translations[currentLang].compPrice, key: 'price' },
    { label: translations[currentLang].compMoq, key: 'moq' },
    { label: translations[currentLang].compLead, key: 'lead' },
    { label: translations[currentLang].compCert, key: 'certs' },
    { label: translations[currentLang].compResp, key: 'resp' },
    { label: translations[currentLang].compTrust, key: 'trust' }
  ];

  let tbody = '';
  rows.forEach(row => {
    tbody += `<tr><td><strong>${row.label}</strong></td>`;
    
    compSuppliers.forEach(s => {
      if (row.key === 'winner') {
        const isWinner = s.id === winner.id;
        const winnerBadge = isWinner ? `<div class="comparison-winner-cell" style="padding: 4px 8px; border-radius: 4px; display:inline-block;"><i class="fa-solid fa-trophy"></i> YES</div>` : 'NO';
        tbody += `<td>${winnerBadge}</td>`;
      } else if (row.key === 'price') {
        tbody += `<td>$${s.priceRange.min.toFixed(2)} - $${s.priceRange.max.toFixed(2)}</td>`;
      } else if (row.key === 'moq') {
        tbody += `<td>${s.moq} units</td>`;
      } else if (row.key === 'lead') {
        tbody += `<td>${s.leadTime} days</td>`;
      } else if (row.key === 'certs') {
        tbody += `<td>${s.certifications.join(', ')}</td>`;
      } else if (row.key === 'resp') {
        tbody += `<td>${s.responseRate}% (${s.responseTime})</td>`;
      } else if (row.key === 'trust') {
        tbody += `<td><span class="trust-badge-circle" style="display:inline-flex; width:22px; height:22px; font-size:9px;">${s.trustScore}</span></td>`;
      }
    });
    
    tbody += '</tr>';
  });

  comparisonTable.innerHTML = `
    <thead>${thead}</thead>
    <tbody>${tbody}</tbody>
  `;

  compareModal.classList.add('active');
}

/* ==========================================================
   SVG MAP VIEW PINS ENGINE
   ========================================================== */

function renderMapPins(activeList = suppliers) {
  // Clear any existing pins from the container (remove only pin elements, keep SVGs)
  document.querySelectorAll('.map-pin').forEach(pin => pin.remove());
  
  if (!mapToggleBtn.classList.contains('active')) return;

  const rect = chinaMapContainer.getBoundingClientRect();
  
  activeList.forEach(supplier => {
    const pin = document.createElement('div');
    pin.className = 'map-pin';
    
    // Category specific coloring
    let pinColor = '#00e5ff'; // Electronics
    if (supplier.category === 'textile') pinColor = '#ffd700'; // Gold
    else if (supplier.category === 'packaging') pinColor = '#ff007f'; // Pink
    else if (supplier.category === 'furniture') pinColor = '#3b82f6'; // Blue
    else if (supplier.category === 'machinery') pinColor = '#10b981'; // Green
    else if (supplier.category === 'medical') pinColor = '#8b5cf6'; // Purple

    // Position coordinates on China map
    pin.style.left = `${supplier.coords.x}%`;
    pin.style.top = `${supplier.coords.y}%`;
    
    pin.innerHTML = `
      <div class="pin-glow-circle" style="background-color: ${pinColor}; box-shadow: 0 0 10px ${pinColor};"></div>
    `;
    
    // Add pulsing border coloring matching category
    const innerStyle = document.createElement('style');
    innerStyle.innerHTML = `
      .map-pin:hover .pin-glow-circle {
        background-color: ${pinColor} !important;
        box-shadow: 0 0 20px ${pinColor} !important;
      }
    `;
    pin.appendChild(innerStyle);

    // Event on click to open mini card summary
    pin.addEventListener('click', () => {
      showMapMiniCard(supplier);
    });

    chinaMapContainer.appendChild(pin);
  });
}

function showMapMiniCard(supplier) {
  const localName = currentLang === 'zh' ? supplier.nameZh : supplier.name;
  const localProducts = currentLang === 'zh' ? supplier.mainProductsZh.join(', ') : (currentLang === 'id' ? supplier.mainProductsId.join(', ') : supplier.mainProducts.join(', '));
  const localLocation = currentLang === 'zh' ? `${supplier.provinceZh} ${supplier.cityZh}` : `${supplier.city}, ${supplier.province}`;
  
  mapMiniCardWrapper.innerHTML = `
    <div class="supplier-card" style="padding: 16px; transform: none; box-shadow: var(--shadow-glow); border-color: var(--accent-cyan);">
      <h4 style="font-size: 15px; margin-bottom: 6px; color: #fff;">${localName}</h4>
      <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 8px;">
        <i class="fa-solid fa-map-pin"></i> ${localLocation}
      </p>
      <div class="supplier-specs" style="font-size: 11px; padding: 6px; margin-bottom: 8px;">
        <div class="spec-item">
          <span class="spec-lbl">${translations[currentLang].moqLabel}</span>
          <span class="spec-val">${supplier.moq} ${currentLang === 'zh' ? '件' : 'units'}</span>
        </div>
        <div class="spec-item">
          <span class="spec-lbl">${translations[currentLang].compPrice}:</span>
          <span class="spec-val">$${supplier.priceRange.min.toFixed(2)} - $${supplier.priceRange.max.toFixed(2)}</span>
        </div>
      </div>
      <button class="details-trigger-btn" id="mapMiniTriggerBtn" style="width:100%; padding: 8px;">
        ${translations[currentLang].contactSupplier}
      </button>
    </div>
  `;

  document.getElementById('mapMiniTriggerBtn').addEventListener('click', () => {
    openSupplierDetailsModal(supplier);
  });
}

/* ==========================================================
   AI CHAT ASSISTANT SIMULATOR
   ========================================================== */

function handleChatSendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  // Append user message
  appendChatMessage(text, 'user');
  chatInput.value = '';

  // Display typing indicator
  const indicator = document.createElement('div');
  indicator.className = 'chat-msg bot typing-indicator';
  indicator.id = 'chatTypingIndicator';
  indicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  chatMessages.appendChild(indicator);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simulate AI bot response loading
  setTimeout(() => {
    const ind = document.getElementById('chatTypingIndicator');
    if (ind) ind.remove();
    const reply = generateChatbotReply(text);
    appendChatMessage(reply, 'bot');
  }, 1000);
}

function appendChatMessage(text, sender) {
  const msg = document.createElement('div');
  msg.className = `chat-msg ${sender}`;
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateChatbotReply(query) {
  query = query.toLowerCase();
  
  // Sourcing category detection
  let contextCategory = activeCategory;
  if (contextCategory === 'all') contextCategory = 'electronics'; // fallback

  const avgMoq = 500; // average ballpark
  
  // Custom response logic matching query
  if (query.includes('moq')) {
    if (currentLang === 'zh') {
      return `当前品类的平均起订量约为 ${avgMoq} 个。大多数工厂支持小批量试单（起订量的 50% 左右）。在询盘中，您可以提议“首单以试样价格起订，确认质量后翻单”。`;
    } else if (currentLang === 'id') {
      return `Rata-rata MOQ untuk kategori ini adalah sekitar ${avgMoq} unit. Sebagian besar pabrik bersedia menegosiasikan pesanan uji coba (sekitar 50% dari MOQ standar). Anda dapat mengajukan nego MOQ untuk pengujian pasar terlebih dahulu.`;
    } else {
      return `The average MOQ for this category is around ${avgMoq} units. Most suppliers are open to lower test-run quantities (e.g. 50% of listed MOQ) if you position it as a market test. You can write this request in the Inquiry Builder.`;
    }
  } 
  
  if (query.includes('verify') || query.includes('check') || query.includes('asli') || query.includes('pabrik')) {
    if (currentLang === 'zh') {
      return `核实工厂的方法：1. 在国家企业信用信息公示系统查询其营业执照范围；2. 要求安排第三方机构（如 SGS/QIMA）进行厂房现场审计（通常费用在 300 美金左右）；3. 视频连线工厂生产线。`;
    } else if (currentLang === 'id') {
      return `Untuk memverifikasi pabrik Tiongkok: 1. Mintalah salinan Lisensi Bisnis mereka; 2. Gunakan jasa audit pihak ketiga seperti SGS/QIMA (kisaran biaya $300 USD); 3. Lakukan panggilan video langsung untuk melihat lini produksi mereka.`;
    } else {
      return `To verify Chinese factories: 1. Check their business registration scope; 2. Book a third-party factory audit (SGS or QIMA, costing around $300 USD); 3. Request a live video call during their operating hours to tour the machinery.`;
    }
  }

  if (query.includes('shipping') || query.includes('delivery') || query.includes('kirim') || query.includes('ongkir')) {
    if (currentLang === 'zh') {
      return `运输主要分为 FOB 和 EXW 条款。空运时效通常为 5-10 天，海运到欧美或东南亚大约需要 15-40 天。建议与工厂的货代或您自己的货代进行费用核对。`;
    } else if (currentLang === 'id') {
      return `Sebagian besar supplier menggunakan ketentuan FOB (Free On Board) atau EXW. Pengiriman laut ke Indonesia memakan waktu 2-3 minggu (LCL/FCL), sedangkan kargo udara membutuhkan waktu 4-7 hari.`;
    } else {
      return `Suppliers usually quote FOB or EXW terms. Ocean shipping to US/EU takes 25-40 days, while air express takes 5-10 days. Sourcing near coastal hubs (Guangdong/Zhejiang) reduces local transit fees to ports.`;
    }
  }

  // Fallback
  if (currentLang === 'zh') {
    return `我已分析当前匹配到的供应商。您可以点击“联系商家”以自动撰写并复制询盘。还有关于工厂资质、定制打样或付款条件的疑问吗？`;
  } else if (currentLang === 'id') {
    return `Saya telah memindai data supplier saat ini. Anda dapat mengklik tombol "Hubungi Supplier" untuk membuka email pembuat inquiry otomatis. Ada hal lain yang ingin Anda tanyakan tentang negosiasi atau pengiriman?`;
  } else {
    return `I've analyzed the matched factories. You can click "Contact Supplier" on any card to copy auto-generated inquiry emails. Do you have other questions about payment terms, custom samples, or lead times?`;
  }
}
