/**
 * BARBER KING - Asosiy Frontend Dasturi
 * Real REST API va Mahalliy LocalStorage bilan sinxron ishlaydi
 */

// Boshlang'ich ma'lumotlar (Offline yoki to'g'ridan-to'g'ri index.html ochilganda)
const DEFAULT_DATA = {
  barbers: [
    {
      id: 1,
      name: "Alisher Usta",
      title: "Bosh sartarosh (Top Barber)",
      experience: "8 yil",
      specialty: "Fade, Klassik soch turmaklari, Soqol geometriyasi",
      rating: 4.9,
      reviewsCount: 142,
      status: "busy", // available, busy, break
      currentTicket: "BK-102",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      phone: "+998 90 123-45-67"
    },
    {
      id: 2,
      name: "Sardorbek",
      title: "Soqol va dizayn ustasi",
      experience: "5 yil",
      specialty: "Issiq sochiq, Xavfsiz ustara, Zamonaviy soqol",
      rating: 4.8,
      reviewsCount: 98,
      status: "available",
      currentTicket: null,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      phone: "+998 91 234-56-78"
    },
    {
      id: 3,
      name: "Jasur",
      title: "Trend & Freestyle Sartarosh",
      experience: "4 yil",
      specialty: "Yoshlar stillari, Hair Tattoo, Bo'yash",
      rating: 4.7,
      reviewsCount: 76,
      status: "available",
      currentTicket: null,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      phone: "+998 93 345-67-89"
    },
    {
      id: 4,
      name: "Bobur Rustamov",
      title: "VIP & SPA Parvarish Mutaxassisi",
      experience: "6 yil",
      specialty: "Bosh massaji, Qora niqob, Vosk, Soch parvarishi",
      rating: 4.9,
      reviewsCount: 115,
      status: "busy",
      currentTicket: "BK-101",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
      phone: "+998 97 456-78-90"
    }
  ],
  services: [
    {
      id: 1,
      name: "Klassik & Fade Soch Olish",
      category: "Soch",
      price: 60000,
      duration: 35,
      icon: "fa-cut",
      description: "Mijoz bosh tuzilishiga moslab professional soch olish, fen va yuvish",
      popular: true
    },
    {
      id: 2,
      name: "Soqol Shakllantirish (Issiq sochiq)",
      category: "Soqol",
      price: 40000,
      duration: 25,
      icon: "fa-user-tie",
      description: "Issiq sochiq bilan bug'lash, ustara bilan aniq chiziqlar va moylash",
      popular: true
    },
    {
      id: 3,
      name: "«Royal VIP» Kompleks",
      category: "Kompleks",
      price: 150000,
      duration: 60,
      icon: "fa-crown",
      description: "Soch + Soqol + Qora niqob + Yuzni bug'lash + Bosh massaji + Kofe",
      popular: true
    },
    {
      id: 4,
      name: "Bolalar Sochini Olish (10 yoshgacha)",
      category: "Soch",
      price: 45000,
      duration: 30,
      icon: "fa-child",
      description: "Kichik mijozlarimiz uchun maxsus e'tibor va multfilmlar bilan",
      popular: false
    },
    {
      id: 5,
      name: "Bosh Massaji va Soch Davolash",
      category: "Parvarish",
      price: 50000,
      duration: 20,
      icon: "fa-spa",
      description: "Maxsus toniklar va qon aylanishini yaxshilovchi tinchlantiruvchi massaj",
      popular: false
    },
    {
      id: 6,
      name: "Vosk (Burun, quloq, qosh tozalash)",
      category: "Parvarish",
      price: 25000,
      duration: 15,
      icon: "fa-fire",
      description: "Ortiqcha tuklardan xalos bo'lish uchun xushbo'y tabiiy vosk",
      popular: false
    }
  ],
  queue: [
    {
      id: 1,
      ticket: "BK-101",
      customerName: "Otabek Qodirov",
      phone: "+998 90 999-88-77",
      barberId: 4,
      barberName: "Bobur Rustamov",
      services: [3],
      serviceNames: ["«Royal VIP» Kompleks"],
      totalPrice: 150000,
      totalDuration: 60,
      status: "in_progress",
      createdAt: new Date(Date.now() - 35 * 60000).toISOString()
    },
    {
      id: 2,
      ticket: "BK-102",
      customerName: "Diyorbek Yusupov",
      phone: "+998 93 555-44-33",
      barberId: 1,
      barberName: "Alisher Usta",
      services: [1, 2],
      serviceNames: ["Klassik & Fade Soch Olish", "Soqol Shakllantirish"],
      totalPrice: 100000,
      totalDuration: 60,
      status: "in_progress",
      createdAt: new Date(Date.now() - 25 * 60000).toISOString()
    },
    {
      id: 3,
      ticket: "BK-103",
      customerName: "Javohir To'rayev",
      phone: "+998 91 111-22-33",
      barberId: 1,
      barberName: "Alisher Usta",
      services: [1],
      serviceNames: ["Klassik & Fade Soch Olish"],
      totalPrice: 60000,
      totalDuration: 35,
      status: "calling",
      createdAt: new Date(Date.now() - 15 * 60000).toISOString()
    },
    {
      id: 4,
      ticket: "BK-104",
      customerName: "Sherzod Mirzayev",
      phone: "+998 94 777-66-55",
      barberId: 2,
      barberName: "Sardorbek",
      services: [2],
      serviceNames: ["Soqol Shakllantirish"],
      totalPrice: 40000,
      totalDuration: 25,
      status: "waiting",
      createdAt: new Date(Date.now() - 5 * 60000).toISOString()
    }
  ],
  stats: {
    todayTotalRevenue: 480000,
    todayCompletedClients: 6,
    avgWaitTimeMinutes: 18
  },
  nextTicket: 105
};

// Global App State
const App = {
  data: null,
  activeFilter: 'all',
  activeTab: 'home',
  selectedServices: new Set(),
  selectedBarberId: null,

  // Dasturni yuklash
  init() {
    this.loadState();
    this.bindEvents();
    this.renderAll();
    console.log("Barber King tizimi muvaffaqiyatli ishga tushdi!");
  },

  // Ma'lumotlarni saqlash va yuklash (LocalStorage + API sinxronlash)
  loadState() {
    const saved = localStorage.getItem('barber_king_data');
    if (saved) {
      try {
        this.data = JSON.parse(saved);
      } catch (e) {
        this.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
      }
    } else {
      this.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
      this.saveState();
    }
  },

  saveState() {
    localStorage.setItem('barber_king_data', JSON.stringify(this.data));
  },

  resetData() {
    if (confirm("Haqiqatan ham barcha ma'lumotlarni dastlabki holatga qaytarmoqchimisiz?")) {
      this.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
      this.saveState();
      this.renderAll();
      this.showToast("Ma'lumotlar qayta tiklandi!", "success");
    }
  },

  // Tovush chiqarish (Ding-dong audio synthesizer)
  playChime() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.setValueAtTime(880.00, audioCtx.currentTime + 0.15); // A5

      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
    } catch (e) {
      console.warn("Audio Context ruxsati yo'q:", e);
    }
  },

  // Toast xabarnoma ko'rsatish
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    const colorClass = type === 'success' ? 'bg-amber-500 text-black font-semibold' :
                       type === 'error' ? 'bg-red-600 text-white' : 'bg-slate-800 text-amber-300 border border-amber-500/30';

    toast.className = `px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 transform transition-all duration-300 translate-y-2 opacity-0 ${colorClass}`;
    toast.innerHTML = `
      <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'} text-lg"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    }, 10);

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  // Tablarni almashtirish
  switchTab(tabName) {
    this.activeTab = tabName;
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.nav-link').forEach(el => {
      el.classList.remove('text-amber-400', 'border-amber-400', 'bg-amber-400/10');
      el.classList.add('text-slate-400');
    });

    const target = document.getElementById(`tab-${tabName}`);
    if (target) target.classList.remove('hidden');

    const activeNav = document.querySelectorAll(`[data-tab="${tabName}"]`);
    activeNav.forEach(btn => {
      btn.classList.add('text-amber-400', 'border-amber-400', 'bg-amber-400/10');
      btn.classList.remove('text-slate-400');
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Agar live navbat tabiga o'tilsa qayta chizamiz
    if (tabName === 'monitor' || tabName === 'admin' || tabName === 'api') {
      this.renderAll();
    }
  },

  // Hodisalarni bog'lash
  bindEvents() {
    // Navigatsiya
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = btn.getAttribute('data-tab');
        this.switchTab(tab);
      });
    });

    // Xizmatlar filtri
    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => {
          b.classList.remove('bg-amber-500', 'text-black');
          b.classList.add('bg-slate-800/80', 'text-slate-300');
        });
        btn.classList.add('bg-amber-500', 'text-black');
        btn.classList.remove('bg-slate-800/80', 'text-slate-300');

        this.activeFilter = btn.getAttribute('data-category');
        this.renderServices();
      });
    });

    // Form: Navbatga yozilish
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitBooking();
      });
    }

    // Form: Yangi xizmat qo'shish (Admin)
    const addServiceForm = document.getElementById('add-service-form');
    if (addServiceForm) {
      addServiceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitNewService();
      });
    }

    // Form: Yangi sartarosh qo'shish (Admin)
    const addBarberForm = document.getElementById('add-barber-form');
    if (addBarberForm) {
      addBarberForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitNewBarber();
      });
    }
  },

  // ============================================
  // RENDER FUNKSIYALARI
  // ============================================

  renderAll() {
    this.renderStats();
    this.renderServices();
    this.renderBarbers();
    this.renderMonitorQueue();
    this.renderAdminQueue();
    this.renderBookingModalOptions();
    this.renderApiDocs();
  },

  // 1. Statistikani chizish
  renderStats() {
    const waitingCount = this.data.queue.filter(q => q.status === 'waiting' || q.status === 'calling').length;
    const inProgressCount = this.data.queue.filter(q => q.status === 'in_progress').length;
    const availableBarbers = this.data.barbers.filter(b => b.status === 'available').length;

    const elWaiting = document.getElementById('stat-waiting');
    const elInChair = document.getElementById('stat-in-chair');
    const elAvailableBarbers = document.getElementById('stat-available-barbers');
    const elRevenue = document.getElementById('stat-revenue');

    if (elWaiting) elWaiting.textContent = waitingCount;
    if (elInChair) elInChair.textContent = inProgressCount;
    if (elAvailableBarbers) elAvailableBarbers.textContent = `${availableBarbers} / ${this.data.barbers.length}`;
    if (elRevenue) elRevenue.textContent = this.formatCurrency(this.data.stats.todayTotalRevenue);
  },

  // 2. Xizmatlarni chizish
  renderServices() {
    const container = document.getElementById('services-list');
    if (!container) return;

    let filtered = this.data.services;
    if (this.activeFilter && this.activeFilter !== 'all') {
      filtered = filtered.filter(s => s.category.toLowerCase() === this.activeFilter.toLowerCase());
    }

    container.innerHTML = filtered.map(service => `
      <div class="group relative bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between">
        ${service.popular ? `
          <div class="absolute -top-3 right-6 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
            <i class="fas fa-fire"></i> Ommabop
          </div>
        ` : ''}

        <div>
          <div class="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center text-xl mb-4 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all">
            <i class="fas ${service.icon || 'fa-cut'}"></i>
          </div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <h3 class="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">${service.name}</h3>
            <span class="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700/50 flex items-center gap-1">
              <i class="far fa-clock"></i> ${service.duration} daq
            </span>
          </div>
          <p class="text-slate-400 text-sm mb-6 leading-relaxed">${service.description}</p>
        </div>

        <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
          <div>
            <span class="text-xs text-slate-500 block uppercase">Narxi</span>
            <span class="text-2xl font-black text-amber-400 font-mono">${this.formatCurrency(service.price)}</span>
          </div>
          <button onclick="App.openBookingModalWithService(${service.id})" class="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-amber-500/20 flex items-center gap-2">
            <span>Tanlash</span>
            <i class="fas fa-arrow-right text-xs"></i>
          </button>
        </div>
      </div>
    `).join('');
  },

  // 3. Sartaroshlarni chizish
  renderBarbers() {
    const container = document.getElementById('barbers-list');
    if (!container) return;

    container.innerHTML = this.data.barbers.map(barber => {
      const waitingForBarber = this.data.queue.filter(q => q.barberId === barber.id && (q.status === 'waiting' || q.status === 'calling')).length;

      let statusBadge = '';
      if (barber.status === 'available') {
        statusBadge = '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Bo\'sh (Kutmoqda)</span>';
      } else if (barber.status === 'busy') {
        statusBadge = `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30"><span class="w-2 h-2 rounded-full bg-amber-400"></span> Band (${barber.currentTicket || 'Xizmatda'})</span>`;
      } else {
        statusBadge = '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-700/50 text-slate-400 border border-slate-600"><span class="w-2 h-2 rounded-full bg-slate-400"></span> Tanaffusda</span>';
      }

      return `
        <div class="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-4 mb-4">
              <div class="relative">
                <img src="${barber.avatar}" alt="${barber.name}" class="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500/30 shadow-md">
                <span class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${barber.status === 'available' ? 'bg-emerald-500' : barber.status === 'busy' ? 'bg-amber-500' : 'bg-slate-500'} border-2 border-slate-900 flex items-center justify-center text-[10px] text-black font-bold">
                  ${barber.status === 'available' ? '✓' : '•'}
                </span>
              </div>
              <div>
                <h3 class="text-xl font-bold text-white">${barber.name}</h3>
                <p class="text-amber-400 text-xs font-medium">${barber.title}</p>
                <div class="flex items-center gap-2 mt-1">
                  <div class="flex text-amber-400 text-xs">
                    <i class="fas fa-star"></i>
                    <span class="ml-1 font-bold text-white text-xs">${barber.rating}</span>
                  </div>
                  <span class="text-slate-500 text-xs">(${barber.reviewsCount} mijoz)</span>
                </div>
              </div>
            </div>

            <div class="mb-4">
              ${statusBadge}
            </div>

            <div class="space-y-2 text-xs text-slate-300 mb-6 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
              <div class="flex justify-between">
                <span class="text-slate-400"><i class="fas fa-history mr-1"></i> Tajriba:</span>
                <span class="font-semibold text-white">${barber.experience}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400"><i class="fas fa-users mr-1"></i> Navbatdagilar:</span>
                <span class="font-bold text-amber-400">${waitingForBarber} kishi kutmoqda</span>
              </div>
              <div class="pt-2 border-t border-slate-800/80">
                <span class="text-slate-400 block mb-1"><i class="fas fa-award mr-1"></i> Ixtisoslik:</span>
                <span class="text-slate-200">${barber.specialty}</span>
              </div>
            </div>
          </div>

          <button onclick="App.openBookingModalWithBarber(${barber.id})" class="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl transition-all shadow-md hover:shadow-amber-500/20 flex items-center justify-center gap-2">
            <i class="fas fa-calendar-check"></i>
            <span>${barber.name} ga navbat olish</span>
          </button>
        </div>
      `;
    }).join('');
  },

  // 4. Jonli Navbat Monitorini chizish (TV Display Mode)
  renderMonitorQueue() {
    const inProgressList = document.getElementById('monitor-in-progress');
    const waitingList = document.getElementById('monitor-waiting');
    const callingAlert = document.getElementById('monitor-calling-alert');

    const inProgress = this.data.queue.filter(q => q.status === 'in_progress');
    const calling = this.data.queue.filter(q => q.status === 'calling');
    const waiting = this.data.queue.filter(q => q.status === 'waiting');

    // Chaqirilayotgan navbat banneri
    if (callingAlert) {
      if (calling.length > 0) {
        const topCall = calling[0];
        callingAlert.classList.remove('hidden');
        callingAlert.innerHTML = `
          <div class="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 p-1 rounded-3xl animate-pulse shadow-2xl shadow-amber-500/30">
            <div class="bg-slate-950 px-8 py-6 rounded-[22px] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div class="flex items-center gap-5">
                <div class="w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center text-3xl animate-bounce shadow-lg">
                  <i class="fas fa-bell"></i>
                </div>
                <div>
                  <span class="text-xs uppercase tracking-widest font-extrabold text-amber-400 block mb-1">DIQQAT! MIJOZ CHAQIRILMOQDA</span>
                  <h2 class="text-4xl md:text-5xl font-black text-white font-mono tracking-tight">${topCall.ticket}</h2>
                  <p class="text-lg text-slate-300 font-medium">${topCall.customerName}</p>
                </div>
              </div>
              <div class="text-right border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-8">
                <span class="text-xs text-slate-400 block mb-1 uppercase tracking-wider">Usta xonasi:</span>
                <span class="text-2xl font-bold text-amber-400 block">${topCall.barberName}</span>
                <span class="text-xs text-slate-500 mt-1 block">Iltimos, sartarosh kreslosiga marhamat qiling!</span>
              </div>
            </div>
          </div>
        `;
      } else {
        callingAlert.classList.add('hidden');
      }
    }

    // Kresloda (Xizmat ko'rsatilmoqda)
    if (inProgressList) {
      if (inProgress.length === 0) {
        inProgressList.innerHTML = `
          <div class="p-8 text-center text-slate-500 bg-slate-900/40 rounded-2xl border border-slate-800">
            <i class="fas fa-chair text-4xl mb-3 block text-slate-700"></i>
            Hozircha kresloda mijoz yo'q
          </div>
        `;
      } else {
        inProgressList.innerHTML = inProgress.map(item => `
          <div class="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border-l-4 border-l-amber-500 border border-slate-800/80 p-5 rounded-2xl shadow-xl flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                <span class="text-2xl font-black text-amber-400 font-mono">${item.ticket}</span>
              </div>
              <div>
                <h4 class="text-lg font-bold text-white">${item.customerName}</h4>
                <p class="text-xs text-slate-400"><i class="fas fa-cut text-amber-500/70 mr-1"></i> ${item.serviceNames ? item.serviceNames.join(', ') : 'Xizmat'}</p>
              </div>
            </div>
            <div class="text-right">
              <span class="text-xs text-slate-500 block uppercase">Usta:</span>
              <span class="text-sm font-bold text-amber-400">${item.barberName}</span>
              <span class="inline-block mt-1 px-2.5 py-0.5 rounded text-[11px] bg-amber-500/20 text-amber-300 font-semibold animate-pulse">
                Jarayonda
              </span>
            </div>
          </div>
        `).join('');
      }
    }

    // Kutish zalida
    if (waitingList) {
      if (waiting.length === 0) {
        waitingList.innerHTML = `
          <div class="p-8 text-center text-slate-500 bg-slate-900/40 rounded-2xl border border-slate-800">
            <i class="fas fa-check-circle text-4xl mb-3 block text-emerald-700/50"></i>
            Kutish zalida hech kim yo'q, navbat bo'sh!
          </div>
        `;
      } else {
        waitingList.innerHTML = waiting.map((item, index) => `
          <div class="bg-slate-900/90 border border-slate-800 p-4 rounded-xl flex items-center justify-between hover:border-slate-700 transition-all">
            <div class="flex items-center gap-4">
              <div class="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                #${index + 1}
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-base font-black text-amber-400 font-mono">${item.ticket}</span>
                  <span class="text-sm font-semibold text-slate-200">${item.customerName}</span>
                </div>
                <span class="text-xs text-slate-400">${item.serviceNames ? item.serviceNames[0] : 'Xizmat'}</span>
              </div>
            </div>
            <div class="text-right">
              <span class="text-xs text-slate-400 block">${item.barberName}</span>
              <span class="text-[11px] text-slate-500"><i class="far fa-clock"></i> ~${(index + 1) * 20} daq</span>
            </div>
          </div>
        `).join('');
      }
    }
  },

  // 5. Admin Navbatlar Boshqaruvi
  renderAdminQueue() {
    const adminTableBody = document.getElementById('admin-queue-tbody');
    if (!adminTableBody) return;

    if (this.data.queue.length === 0) {
      adminTableBody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center py-8 text-slate-500">Hech qanday navbat mavjud emas</td>
        </tr>
      `;
      return;
    }

    adminTableBody.innerHTML = this.data.queue.map(item => {
      let statusColor = '';
      let statusLabel = '';

      switch(item.status) {
        case 'waiting':
          statusColor = 'bg-blue-500/10 text-blue-400 border border-blue-500/30';
          statusLabel = 'Kutmoqda';
          break;
        case 'calling':
          statusColor = 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 animate-pulse';
          statusLabel = 'Chaqirilmoqda';
          break;
        case 'in_progress':
          statusColor = 'bg-amber-500/10 text-amber-400 border border-amber-500/30';
          statusLabel = 'Jarayonda';
          break;
        case 'completed':
          statusColor = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
          statusLabel = 'Yakunlandi';
          break;
        case 'cancelled':
          statusColor = 'bg-red-500/10 text-red-400 border border-red-500/30';
          statusLabel = 'Bekor qilindi';
          break;
      }

      return `
        <tr class="border-b border-slate-800/60 hover:bg-slate-900/60 transition-colors">
          <td class="py-4 px-4 font-mono font-bold text-amber-400">${item.ticket}</td>
          <td class="py-4 px-4">
            <div class="font-bold text-white">${item.customerName}</div>
            <div class="text-xs text-slate-400">${item.phone}</div>
          </td>
          <td class="py-4 px-4">
            <div class="text-sm text-slate-300">${item.barberName}</div>
          </td>
          <td class="py-4 px-4">
            <div class="text-xs text-slate-300">${item.serviceNames ? item.serviceNames.join(', ') : 'Xizmat'}</div>
            <div class="text-xs font-mono text-amber-400/90 mt-0.5">${this.formatCurrency(item.totalPrice)} (${item.totalDuration} daq)</div>
          </td>
          <td class="py-4 px-4">
            <span class="inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor}">
              ${statusLabel}
            </span>
          </td>
          <td class="py-4 px-4 text-right space-x-1">
            ${item.status === 'waiting' ? `
              <button onclick="App.updateQueueStatus(${item.id}, 'calling')" class="px-2.5 py-1 bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold rounded-lg transition-all" title="Chaqirish">
                <i class="fas fa-bullhorn mr-1"></i> Chaqirish
              </button>
            ` : ''}

            ${item.status === 'calling' ? `
              <button onclick="App.updateQueueStatus(${item.id}, 'in_progress')" class="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold rounded-lg transition-all" title="Kresloga olish">
                <i class="fas fa-chair mr-1"></i> Boshlash
              </button>
            ` : ''}

            ${item.status === 'in_progress' ? `
              <button onclick="App.updateQueueStatus(${item.id}, 'completed')" class="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold rounded-lg transition-all" title="Tugatish">
                <i class="fas fa-check mr-1"></i> Tugatildi
              </button>
            ` : ''}

            ${(item.status === 'waiting' || item.status === 'calling') ? `
              <button onclick="App.updateQueueStatus(${item.id}, 'cancelled')" class="px-2.5 py-1 bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white text-xs font-bold rounded-lg transition-all" title="Bekor qilish">
                <i class="fas fa-times"></i>
              </button>
            ` : ''}
          </td>
        </tr>
      `;
    }).join('');
  },

  // 6. Navbat modalidagi variantlarni chizish
  renderBookingModalOptions() {
    const barberSelect = document.getElementById('booking-barber-select');
    const servicesContainer = document.getElementById('booking-services-checkboxes');

    if (barberSelect) {
      barberSelect.innerHTML = `
        <option value="">Ixtiyoriy birinchi bo'sh usta (Eng tez)</option>
        ${this.data.barbers.map(b => `
          <option value="${b.id}" ${this.selectedBarberId === b.id ? 'selected' : ''}>
            ${b.name} (${b.specialty}) - ${b.status === 'available' ? 'Bo\'sh' : 'Band'}
          </option>
        `).join('')}
      `;
    }

    if (servicesContainer) {
      servicesContainer.innerHTML = this.data.services.map(s => {
        const isChecked = this.selectedServices.has(s.id);
        return `
          <label class="flex items-center justify-between p-3.5 bg-slate-900 border ${isChecked ? 'border-amber-500 bg-amber-500/5' : 'border-slate-800'} rounded-xl cursor-pointer hover:border-amber-500/50 transition-all">
            <div class="flex items-center gap-3">
              <input type="checkbox" value="${s.id}" ${isChecked ? 'checked' : ''} onchange="App.toggleBookingService(${s.id})" class="w-5 h-5 accent-amber-500 rounded cursor-pointer">
              <div>
                <span class="text-sm font-bold text-white block">${s.name}</span>
                <span class="text-xs text-slate-400"><i class="far fa-clock"></i> ${s.duration} daqiqa</span>
              </div>
            </div>
            <span class="text-sm font-mono font-bold text-amber-400">${this.formatCurrency(s.price)}</span>
          </label>
        `;
      }).join('');
    }

    this.calculateBookingTotal();
  },

  toggleBookingService(serviceId) {
    if (this.selectedServices.has(serviceId)) {
      this.selectedServices.delete(serviceId);
    } else {
      this.selectedServices.add(serviceId);
    }
    this.renderBookingModalOptions();
  },

  calculateBookingTotal() {
    const totalEl = document.getElementById('booking-summary-total');
    const durationEl = document.getElementById('booking-summary-duration');

    const selectedList = this.data.services.filter(s => this.selectedServices.has(s.id));
    const totalPrice = selectedList.reduce((sum, s) => sum + s.price, 0);
    const totalDuration = selectedList.reduce((sum, s) => sum + s.duration, 0);

    if (totalEl) totalEl.textContent = this.formatCurrency(totalPrice);
    if (durationEl) durationEl.textContent = `${totalDuration} daqiqa`;
  },

  openBookingModalWithService(serviceId) {
    this.selectedServices.clear();
    this.selectedServices.add(serviceId);
    this.selectedBarberId = null;
    this.openModal('booking-modal');
  },

  openBookingModalWithBarber(barberId) {
    this.selectedBarberId = barberId;
    if (this.selectedServices.size === 0) {
      this.selectedServices.add(1); // Default soch olish
    }
    this.openModal('booking-modal');
  },

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      this.renderBookingModalOptions();
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
  },

  // 7. Navbatga yozilishni tasdiqlash
  submitBooking() {
    const nameInput = document.getElementById('booking-name');
    const phoneInput = document.getElementById('booking-phone');
    const barberSelect = document.getElementById('booking-barber-select');

    const customerName = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const barberId = barberSelect && barberSelect.value ? Number(barberSelect.value) : null;

    if (!customerName || !phone) {
      this.showToast("Iltimos, ismingiz va telefon raqamingizni kiriting!", "error");
      return;
    }

    if (this.selectedServices.size === 0) {
      this.showToast("Iltimos, kamida bitta xizmatni tanlang!", "error");
      return;
    }

    const selectedServiceObjs = this.data.services.filter(s => this.selectedServices.has(s.id));
    const totalPrice = selectedServiceObjs.reduce((sum, s) => sum + s.price, 0);
    const totalDuration = selectedServiceObjs.reduce((sum, s) => sum + s.duration, 0);

    let assignedBarber = null;
    if (barberId) {
      assignedBarber = this.data.barbers.find(b => b.id === barberId);
    } else {
      assignedBarber = this.data.barbers.find(b => b.status === 'available') || this.data.barbers[0];
    }

    const ticketCode = `BK-${this.data.nextTicket++}`;

    const newTicket = {
      id: this.data.queue.length ? Math.max(...this.data.queue.map(q => q.id)) + 1 : 1,
      ticket: ticketCode,
      customerName: customerName,
      phone: phone,
      barberId: assignedBarber ? assignedBarber.id : null,
      barberName: assignedBarber ? assignedBarber.name : "Ixtiyoriy usta",
      services: Array.from(this.selectedServices),
      serviceNames: selectedServiceObjs.map(s => s.name),
      totalPrice: totalPrice,
      totalDuration: totalDuration,
      status: "waiting",
      createdAt: new Date().toISOString()
    };

    this.data.queue.push(newTicket);
    this.saveState();

    // Modaldan chiqish va chiptani ko'rsatish
    this.closeModal('booking-modal');
    this.showTicketSuccessModal(newTicket);
    this.renderAll();
    this.showToast(`Navbatingiz qabul qilindi! Chipta: ${ticketCode}`, "success");

    // Formani tozalash
    if (nameInput) nameInput.value = '';
    if (phoneInput) phoneInput.value = '';
    this.selectedServices.clear();
  },

  // Muvaffaqiyatli chipta oynasini ochish
  showTicketSuccessModal(ticket) {
    const ticketModal = document.getElementById('ticket-modal');
    if (!ticketModal) return;

    document.getElementById('ticket-display-number').textContent = ticket.ticket;
    document.getElementById('ticket-display-name').textContent = ticket.customerName;
    document.getElementById('ticket-display-phone').textContent = ticket.phone;
    document.getElementById('ticket-display-barber').textContent = ticket.barberName;
    document.getElementById('ticket-display-services').textContent = ticket.serviceNames.join(', ');
    document.getElementById('ticket-display-price').textContent = this.formatCurrency(ticket.totalPrice);
    document.getElementById('ticket-display-time').textContent = new Date(ticket.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    ticketModal.classList.remove('hidden');
  },

  // Navbat statusini o'zgartirish (Admin amali)
  updateQueueStatus(id, newStatus) {
    const item = this.data.queue.find(q => q.id === id);
    if (!item) return;

    item.status = newStatus;

    if (item.barberId) {
      const barber = this.data.barbers.find(b => b.id === item.barberId);
      if (barber) {
        if (newStatus === 'in_progress' || newStatus === 'calling') {
          barber.status = 'busy';
          barber.currentTicket = item.ticket;
        } else if (newStatus === 'completed' || newStatus === 'cancelled') {
          const hasMore = this.data.queue.some(q => q.barberId === barber.id && q.status === 'in_progress');
          if (!hasMore) {
            barber.status = 'available';
            barber.currentTicket = null;
          }
        }
      }
    }

    if (newStatus === 'calling') {
      this.playChime();
      this.showToast(`Chipta ${item.ticket} mijoz chaqirilmoqda!`, "success");
    }

    if (newStatus === 'completed') {
      this.data.stats.todayCompletedClients += 1;
      this.data.stats.todayTotalRevenue += item.totalPrice;
      this.showToast(`Xizmat yakunlandi. Tushum: ${this.formatCurrency(item.totalPrice)}`, "success");
    }

    this.saveState();
    this.renderAll();
  },

  // Yangi xizmat qo'shish
  submitNewService() {
    const name = document.getElementById('new-service-name').value.trim();
    const category = document.getElementById('new-service-category').value;
    const price = Number(document.getElementById('new-service-price').value);
    const duration = Number(document.getElementById('new-service-duration').value);
    const desc = document.getElementById('new-service-desc').value.trim();

    if (!name || !price || !duration) {
      this.showToast("Barcha maydonlarni to'ldiring!", "error");
      return;
    }

    const newService = {
      id: this.data.services.length ? Math.max(...this.data.services.map(s => s.id)) + 1 : 1,
      name: name,
      category: category,
      price: price,
      duration: duration,
      icon: "fa-cut",
      description: desc || "Professional xizmat",
      popular: false
    };

    this.data.services.push(newService);
    this.saveState();
    this.renderServices();
    this.closeModal('add-service-modal');
    this.showToast("Yangi xizmat qo'shildi!", "success");
  },

  // Yangi sartarosh qo'shish
  submitNewBarber() {
    const name = document.getElementById('new-barber-name').value.trim();
    const title = document.getElementById('new-barber-title').value.trim();
    const specialty = document.getElementById('new-barber-specialty').value.trim();
    const experience = document.getElementById('new-barber-experience').value.trim();

    if (!name || !specialty) {
      this.showToast("Ism va mutaxassislikni kiriting!", "error");
      return;
    }

    const newBarber = {
      id: this.data.barbers.length ? Math.max(...this.data.barbers.map(b => b.id)) + 1 : 1,
      name: name,
      title: title || "Sartarosh",
      experience: experience || "1 yil",
      specialty: specialty,
      rating: 5.0,
      reviewsCount: 1,
      status: "available",
      currentTicket: null,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
      phone: "+998 90 000-00-00"
    };

    this.data.barbers.push(newBarber);
    this.saveState();
    this.renderBarbers();
    this.closeModal('add-barber-modal');
    this.showToast("Yangi sartarosh jamoaga qo'shildi!", "success");
  },

  // API Tester / Docs
  renderApiDocs() {
    // API Tester dastlabki natijasi
    const output = document.getElementById('api-console-output');
    if (output && !output.textContent.trim()) {
      output.textContent = JSON.stringify({
        message: "API so'rovini yuborish uchun yuqoridagi tugmalardan birini bosing.",
        baseUrl: window.location.origin.includes('localhost') ? window.location.origin : 'http://localhost:3000'
      }, null, 2);
    }
  },

  async testApi(endpoint, method = 'GET', body = null) {
    const output = document.getElementById('api-console-output');
    const statusBadge = document.getElementById('api-status-badge');
    if (!output) return;

    output.textContent = "So'rov yuborilmoqda...";

    // Agar server.js orqali ochilgan bo'lsa haqiqiy fetch, aks holda local state simulation
    try {
      const res = await fetch(endpoint, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : null
      });

      if (res.ok) {
        const json = await res.json();
        output.textContent = JSON.stringify(json, null, 2);
        if (statusBadge) {
          statusBadge.textContent = `${res.status} OK (Jonli Server)`;
          statusBadge.className = 'px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40';
        }
        return;
      }
    } catch (e) {
      // Offline / Local simulation
      console.log("Mahalliy API simulyatsiyasi ishlatilmoqda");
    }

    // Mock API Javobi (Server ishga tushmagan taqdirda ham to'liq ishlaydi)
    let mockResult = {};
    if (endpoint === '/api/v1/barbers') {
      mockResult = { success: true, count: this.data.barbers.length, data: this.data.barbers };
    } else if (endpoint === '/api/v1/services') {
      mockResult = { success: true, count: this.data.services.length, data: this.data.services };
    } else if (endpoint === '/api/v1/queue') {
      mockResult = { success: true, total: this.data.queue.length, data: this.data.queue };
    } else if (endpoint === '/api/v1/stats') {
      mockResult = {
        success: true,
        data: {
          ...this.data.stats,
          waitingInQueue: this.data.queue.filter(q => q.status === 'waiting').length,
          currentlyInChair: this.data.queue.filter(q => q.status === 'in_progress').length,
          totalBarbers: this.data.barbers.length
        }
      };
    } else if (endpoint === '/api/v1/queue/join') {
      mockResult = {
        success: true,
        message: "Siz muvaffaqiyatli navbatga yozildingiz!",
        ticket: {
          ticket: `BK-${this.data.nextTicket}`,
          customerName: "Sinov Mijoz",
          phone: "+998 90 123-45-67",
          status: "waiting",
          createdAt: new Date().toISOString()
        }
      };
    }

    output.textContent = JSON.stringify(mockResult, null, 2);
    if (statusBadge) {
      statusBadge.textContent = '200 OK (Mahalliy Mock)';
      statusBadge.className = 'px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40';
    }
  },

  // Valyuta formati
  formatCurrency(amount) {
    return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
  }
};

// DOM tayyor bo'lganda ishga tushirish
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
