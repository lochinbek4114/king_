/**
 * BARBER KING - Erkaklar sartaroshxonasi API & Veb Serveri
 * Ushbu server qo'shimcha npm kutubxonalarisiz ham sof Node.js da ishlaydi (Zero dependencies).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Dastlabki ma'lumotlar bazasi (In-Memory Database)
let db = {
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
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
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
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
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
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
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
      description: "Mijoz bosh tuzilishiga moslab professional soch olish va yuvish",
      popular: true
    },
    {
      id: 2,
      name: "Soqol Shakllantirish (Issiq sochiq)",
      category: "Soqol",
      price: 40000,
      duration: 25,
      description: "Issiq sochiq bilan bug'lash, ustara bilan aniq chiziqlar va moylash",
      popular: true
    },
    {
      id: 3,
      name: "«Royal VIP» Kompleks",
      category: "Kompleks",
      price: 150000,
      duration: 60,
      description: "Soch + Soqol + Qora niqob + Yuzni bug'lash + Bosh massaji + Choy/Kofe",
      popular: true
    },
    {
      id: 4,
      name: "Bolalar Sochini Olish (10 yoshgacha)",
      category: "Soch",
      price: 45000,
      duration: 30,
      description: "Kichik mijozlarimiz uchun maxsus e'tibor va multfilmlar bilan",
      popular: false
    },
    {
      id: 5,
      name: "Bosh Massaji va Soch Davolash",
      category: "Parvarish",
      price: 50000,
      duration: 20,
      description: "Maxsus toniklar va qon aylanishini yaxshilovchi tinchlantiruvchi massaj",
      popular: false
    },
    {
      id: 6,
      name: "Vosk (Burun, quloq, qosh atrofini tozalash)",
      category: "Parvarish",
      price: 25000,
      duration: 15,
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
      totalPrice: 150000,
      totalDuration: 60,
      status: "in_progress", // waiting, calling, in_progress, completed, cancelled
      createdAt: new Date(Date.now() - 35 * 60000).toISOString(),
      startedAt: new Date(Date.now() - 20 * 60000).toISOString()
    },
    {
      id: 2,
      ticket: "BK-102",
      customerName: "Diyorbek Yusupov",
      phone: "+998 93 555-44-33",
      barberId: 1,
      barberName: "Alisher Usta",
      services: [1, 2],
      totalPrice: 100000,
      totalDuration: 60,
      status: "in_progress",
      createdAt: new Date(Date.now() - 25 * 60000).toISOString(),
      startedAt: new Date(Date.now() - 10 * 60000).toISOString()
    },
    {
      id: 3,
      ticket: "BK-103",
      customerName: "Javohir To'rayev",
      phone: "+998 91 111-22-33",
      barberId: 1,
      barberName: "Alisher Usta",
      services: [1],
      totalPrice: 60000,
      totalDuration: 35,
      status: "waiting",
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
  }
};

let nextTicketNumber = 105;

// Yordamchi JSON jo'natuvchi funksiya
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data, null, 2));
}

// Request body o'quvchi
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

// HTTP Server yaratish
const server = http.createServer(async (req, res) => {
  // CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  try {
    // ============================================
    // API ROUTELARI
    // ============================================

    // 1. GET /api/v1/barbers - Barcha sartaroshlar
    if (pathname === '/api/v1/barbers' && method === 'GET') {
      return sendJSON(res, 200, {
        success: true,
        count: db.barbers.length,
        data: db.barbers
      });
    }

    // 2. POST /api/v1/barbers - Yangi sartarosh qo'shish
    if (pathname === '/api/v1/barbers' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.name || !body.specialty) {
        return sendJSON(res, 400, { success: false, message: "Ism va mutaxassislik kiritilishi shart!" });
      }
      const newBarber = {
        id: db.barbers.length ? Math.max(...db.barbers.map(b => b.id)) + 1 : 1,
        name: body.name,
        title: body.title || "Sartarosh",
        experience: body.experience || "1 yil",
        specialty: body.specialty,
        rating: 5.0,
        reviewsCount: 1,
        status: body.status || "available",
        currentTicket: null,
        avatar: body.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
        phone: body.phone || "+998 90 000-00-00"
      };
      db.barbers.push(newBarber);
      return sendJSON(res, 201, { success: true, message: "Sartarosh muvaffaqiyatli qo'shildi", data: newBarber });
    }

    // 3. PATCH /api/v1/barbers/:id/status - Sartarosh statusini o'zgartirish
    if (pathname.match(/^\/api\/v1\/barbers\/(\d+)\/status$/) && method === 'PATCH') {
      const id = parseInt(pathname.split('/')[4]);
      const body = await parseBody(req);
      const barber = db.barbers.find(b => b.id === id);
      if (!barber) {
        return sendJSON(res, 404, { success: false, message: "Sartarosh topilmadi" });
      }
      if (body.status) barber.status = body.status;
      if (body.currentTicket !== undefined) barber.currentTicket = body.currentTicket;
      return sendJSON(res, 200, { success: true, data: barber });
    }

    // 4. GET /api/v1/services - Xizmatlar ro'yxati
    if (pathname === '/api/v1/services' && method === 'GET') {
      return sendJSON(res, 200, {
        success: true,
        count: db.services.length,
        data: db.services
      });
    }

    // 5. POST /api/v1/services - Yangi xizmat qo'shish
    if (pathname === '/api/v1/services' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.name || !body.price || !body.duration) {
        return sendJSON(res, 400, { success: false, message: "Nomi, narxi va davomiyligi shart!" });
      }
      const newService = {
        id: db.services.length ? Math.max(...db.services.map(s => s.id)) + 1 : 1,
        name: body.name,
        category: body.category || "Umumiy",
        price: Number(body.price),
        duration: Number(body.duration),
        description: body.description || "",
        popular: !!body.popular
      };
      db.services.push(newService);
      return sendJSON(res, 201, { success: true, message: "Xizmat qo'shildi", data: newService });
    }

    // 6. GET /api/v1/queue - Barcha navbatlar
    if (pathname === '/api/v1/queue' && method === 'GET') {
      const statusFilter = parsedUrl.searchParams.get('status');
      let result = db.queue;
      if (statusFilter) {
        result = result.filter(q => q.status === statusFilter);
      }
      return sendJSON(res, 200, {
        success: true,
        total: result.length,
        data: result
      });
    }

    // 7. POST /api/v1/queue/join - Navbatga yozilish (Chipta olish)
    if (pathname === '/api/v1/queue/join' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.customerName || !body.phone || !body.serviceIds || !body.serviceIds.length) {
        return sendJSON(res, 400, {
          success: false,
          message: "Mijoz ismi, telefon raqami va kamida 1 ta xizmat tanlanishi kerak!"
        });
      }

      const selectedServices = db.services.filter(s => body.serviceIds.includes(s.id));
      const totalPrice = selectedServices.reduce((acc, s) => acc + s.price, 0);
      const totalDuration = selectedServices.reduce((acc, s) => acc + s.duration, 0);

      let assignedBarber = null;
      if (body.barberId) {
        assignedBarber = db.barbers.find(b => b.id === Number(body.barberId));
      }
      
      // Agar tanlanmagan bo'lsa, eng kam navbati bo'sh sartaroshni biriktirish
      if (!assignedBarber) {
        assignedBarber = db.barbers.find(b => b.status === 'available') || db.barbers[0];
      }

      const ticketCode = `BK-${nextTicketNumber++}`;
      const newQueueItem = {
        id: db.queue.length ? Math.max(...db.queue.map(q => q.id)) + 1 : 1,
        ticket: ticketCode,
        customerName: body.customerName,
        phone: body.phone,
        barberId: assignedBarber ? assignedBarber.id : null,
        barberName: assignedBarber ? assignedBarber.name : "Ixtiyoriy usta",
        services: body.serviceIds,
        serviceNames: selectedServices.map(s => s.name),
        totalPrice: totalPrice,
        totalDuration: totalDuration,
        status: "waiting",
        note: body.note || "",
        createdAt: new Date().toISOString()
      };

      db.queue.push(newQueueItem);

      return sendJSON(res, 201, {
        success: true,
        message: "Siz muvaffaqiyatli navbatga yozildingiz!",
        ticket: newQueueItem
      });
    }

    // 8. PATCH /api/v1/queue/:id/status - Navbat holatini boshqarish
    if (pathname.match(/^\/api\/v1\/queue\/(\d+)\/status$/) && method === 'PATCH') {
      const id = parseInt(pathname.split('/')[4]);
      const body = await parseBody(req);
      const queueItem = db.queue.find(q => q.id === id);

      if (!queueItem) {
        return sendJSON(res, 404, { success: false, message: "Navbat topilmadi" });
      }

      const validStatuses = ['waiting', 'calling', 'in_progress', 'completed', 'cancelled'];
      if (!validStatuses.includes(body.status)) {
        return sendJSON(res, 400, { success: false, message: "Noto'g'ri status!" });
      }

      queueItem.status = body.status;

      // Sartarosh statusini sinxronlashtirish
      if (queueItem.barberId) {
        const barber = db.barbers.find(b => b.id === queueItem.barberId);
        if (barber) {
          if (body.status === 'in_progress' || body.status === 'calling') {
            barber.status = 'busy';
            barber.currentTicket = queueItem.ticket;
          } else if (body.status === 'completed' || body.status === 'cancelled') {
            // Agar boshqa kutayotgan mijoz bo'lmasa bo'shatish
            const hasMore = db.queue.some(q => q.barberId === barber.id && q.status === 'in_progress');
            if (!hasMore) {
              barber.status = 'available';
              barber.currentTicket = null;
            }
          }
        }
      }

      if (body.status === 'completed') {
        db.stats.todayCompletedClients += 1;
        db.stats.todayTotalRevenue += queueItem.totalPrice;
      }

      return sendJSON(res, 200, {
        success: true,
        message: `Navbat holati yangilandi: ${body.status}`,
        data: queueItem
      });
    }

    // 9. GET /api/v1/stats - Statistika
    if (pathname === '/api/v1/stats' && method === 'GET') {
      const activeQueueCount = db.queue.filter(q => q.status === 'waiting' || q.status === 'calling').length;
      const inProgressCount = db.queue.filter(q => q.status === 'in_progress').length;
      return sendJSON(res, 200, {
        success: true,
        data: {
          ...db.stats,
          waitingInQueue: activeQueueCount,
          currentlyInChair: inProgressCount,
          activeBarbersCount: db.barbers.filter(b => b.status !== 'break').length,
          totalBarbers: db.barbers.length
        }
      });
    }

    // ============================================
    // STATIK FAYLLARNI SERVING QILISH (HTML/CSS/JS)
    // ============================================
    let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);
    
    // Fayl mavjudligini tekshirish
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      const mimeTypes = {
        '.html': 'text/html; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.svg': 'image/svg+xml'
      };
      const contentType = mimeTypes[ext] || 'application/octet-stream';

      res.writeHead(200, { 'Content-Type': contentType });
      return fs.createReadStream(filePath).pipe(res);
    }

    // Topilmasa 404
    return sendJSON(res, 404, { success: false, message: "Sahifa yoki API yo'li topilmadi" });

  } catch (error) {
    console.error("Server xatosi:", error);
    return sendJSON(res, 500, { success: false, message: "Ichki server xatoligi", error: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`💈 BARBER KING Tizimi ishga tushdi!`);
  console.log(`🌐 Veb-sayt va API manzili: http://localhost:${PORT}`);
  console.log(`📑 API Hujjatlari: http://localhost:${PORT} (Sayt ichida)`);
  console.log(`====================================================`);
});
