const FIREBASE_API_KEY = "AIzaSyC4bB8WU0aUgUE6EDod0VtKO9ysnQVXLpI";
const FIREBASE_DB_URL = "https://salkhad-smart-default-rtdb.firebaseio.com";
const AUTH_BASE = "https://identitytoolkit.googleapis.com/v1";

const DEFAULT_ITEMS = [
    { id: 'offer-1', category: 'offers', tag: 'عروض وحسومات', title: 'خصم 20% على اشتراك الشهر الأول في نادي القلعة (Gym)', location: 'صلخد - الشارع الرئيسي', phone: '0944889900', desc: 'عرض خاص لطلاب الجامعات والثانوية، يشمل برنامج تدريبي مجاني مع الكابتن.', status: 'approved', author: 'كابتن رامي', authorId: 'user-gym-coach', rating: 4.9, votes: 14, createdAt: 'عرض اليوم' },
    { id: 'offer-2', category: 'offers', tag: 'عروض وحسومات', title: 'عرض العائلة من مطعم القلعة: فروج مشوي + مقبلات بسعر مخفض', location: 'صلخد - ساحة القلعة', phone: '0933665544', desc: 'التوصيل مجاني داخل أحياء مدينة صلخد عبر خدمة الدليفري.', status: 'approved', author: 'مطعم القلعة', authorId: 'user-rest-1', rating: 4.8, votes: 21, createdAt: 'عرض اليوم' },
    { id: 'item-1', category: 'directory', tag: 'صيدلية', title: 'صيدلية الشفاء - مناوبة اليوم', location: 'صلخد - ساحة القلعة', phone: '016-752110', desc: 'مناوبة 24 ساعة، أدوية الأمراض المزمنة وحليب الأطفال.', status: 'approved', author: 'إدارة التطبيق', rating: 5.0, votes: 32, createdAt: 'محدث اليوم' },
    { id: 'item-2', category: 'directory', tag: 'صيدلية', title: 'صيدلية الجبل', location: 'صلخد - شرقي القلعة', phone: '016-752340', desc: 'دوام يومي من 9 صباحاً حتى 9 مساءً، مستلزمات إسعافية.', status: 'approved', author: 'إدارة التطبيق', rating: 4.9, votes: 18, createdAt: 'موثق' },
    { id: 'item-3', category: 'directory', tag: 'طبيب / عيادة', title: 'عيادة د. سامر الشوفي - داخلية وقلبية', location: 'صلخد - مقابل المركز الثقافي', phone: '0944112233', desc: 'تخطيط قلب وإيكو، يومياً من 10 صباحاً حتى 3 ظهراً.', status: 'approved', author: 'إدارة التطبيق', rating: 4.9, votes: 19, createdAt: 'موثق' },
    { id: 'item-4', category: 'directory', tag: 'طبيب / عيادة', title: 'عيادة د. ريم الأطرش - طب أطفال', location: 'صلخد - الحي الغربي', phone: '0933556677', desc: 'متابعة حديثي الولادة واللقاحات، السبت إلى الخميس.', status: 'approved', author: 'إدارة التطبيق', rating: 4.9, votes: 23, createdAt: 'موثق' },
    { id: 'item-tech-1', category: 'directory', tag: 'معلم صحية / كهربائي / صيانة أجهزة', title: 'أبو طارق - معلم صحية وكهرباء منازل وصيانة فورية', location: 'كافة أحياء صلخد', phone: '0988332211', desc: 'استجابة سريعة لأعطال المياه، السخانات، الكهرباء المنزلية والإنفرترات.', status: 'approved', author: 'أبو طارق', authorId: 'user-tech-1', rating: 4.9, votes: 27, createdAt: 'متاح الآن' },
    { id: 'item-solar-1', category: 'directory', tag: 'طاقة شمسية وكهربائيات', title: 'ورشة النور للطاقة الشمسية والإنفرترات', location: 'صلخد - طريق الكراج', phone: '0988776655', desc: 'تركيب وصيانة منظومات الطاقة الشمسية والبطاريات مع كفالة صيانة.', status: 'approved', author: 'ورشة النور', rating: 4.8, votes: 17, createdAt: 'موثق' },
    { id: 'item-gym-1', category: 'directory', tag: 'نادي رياضي / Gym', title: 'نادي القلعة الرياضي (Gym) للرشاقة وكمال الأجسام', location: 'صلخد - قرب المركز الثقافي', phone: '0944889900', desc: 'أجهزة حديثة، أوقات مخصصة للشباب وأوقات للسيدات.', status: 'approved', author: 'كابتن رامي', authorId: 'user-gym-coach', rating: 4.8, votes: 16, createdAt: 'موثق' },
    { id: 'item-beauty-1', category: 'directory', tag: 'كوافير رجالي', title: 'صالون وكوافير الأناقة الرجالي', location: 'صلخد - ساحة القلعة', phone: '0933778899', desc: 'حلاقة رجالية وشبابية حديثة وتجهيز عرسان.', status: 'approved', author: 'وسيم (كوافير)', authorId: 'user-barber-1', rating: 4.9, votes: 11, createdAt: 'موثق' },
    { id: 'item-beauty-2', category: 'directory', tag: 'كوافير نسائي', title: 'كوافير وصالون لمسة جمال النسائي', location: 'صلخد - الشارع الرئيسي', phone: '0988112244', desc: 'تصفيف شعر، صبغات، مكياج وتجهيز عرائس.', status: 'approved', author: 'مدام رنا', authorId: 'user-salon-2', rating: 4.9, votes: 18, createdAt: 'موثق' },
    { id: 'item-13', category: 'transport', tag: 'سرافيس وباصات', title: 'خط سرافيس صلخد - السويداء (كراج صلخد)', location: 'كراج الانطلاق الرئيسي', phone: '016-751444', desc: 'الانطلاق كل 30 دقيقة من 6:30 صباحاً حتى 5:00 مساءً.', status: 'approved', author: 'إدارة الكراج', rating: 4.7, votes: 25, createdAt: 'محدث اليوم' },
    { id: 'item-14', category: 'transport', tag: 'تكسي وتوصيل', title: 'مكتب تكسي القلعة - مناوبة 24 ساعة', location: 'صلخد - ساحة القلعة', phone: '0944556600', desc: 'طلبات داخل صلخد والقرى وسفرات السويداء ودمشق.', status: 'approved', author: 'مكتب القلعة', rating: 4.9, votes: 22, createdAt: 'متاح الآن' },
    { id: 'item-15', category: 'transport', tag: 'دليفري طلبات', title: 'دليفري السريع - توصيل للمنازل خلال 20 دقيقة', location: 'كافة أحياء صلخد', phone: '0998877112', desc: 'توصيل أدوية، خبز، خضار، ومواد غذائية لباب البيت.', status: 'approved', author: 'دليفري السريع', rating: 5.0, votes: 31, createdAt: 'متاح الآن' },
    { id: 'item-6', category: 'jobs', tag: 'تعليم ودورات', title: 'جلسات تقوية رياضيات (عاشر وحادي عشر)', location: 'صلخد - جانب الثانوية', phone: '0991234567', desc: 'شرح مبسط وحل نماذج امتحانية بإشراف مدرس مختص.', status: 'approved', author: 'أستاذ رياضيات', rating: 5.0, votes: 15, createdAt: 'موثق' },
    { id: 'item-9', category: 'initiatives', tag: 'دواء متوفر / مطلوب', title: 'نداء تكافل دوائي: تبرع وتبادل أدوية مزمنة بإشراف صيدلي', location: 'صلخد', phone: '0933111222', desc: 'يمكن للأهالي والجهات الأهلية نشر الأدوية المتوفرة أو المطلوبة ونداءات التبرع بالدم هنا بالتنسيق المباشر مع الناشر.', status: 'approved', author: 'تكافل أهالي صلخد', rating: 5.0, votes: 18, createdAt: 'مبادرة أهلية' }
];

const DEFAULT_EMERGENCY = [
    { id: 'emg-1', title: 'مشفى صلخد الوطني', subtitle: 'قسم الإسعاف والطوارئ 24/7', phone: '016-751000', highlight: true },
    { id: 'emg-2', title: 'فوج إطفاء صلخد / الدفاع المدني', subtitle: 'طوارئ الحرائق والإنقاذ', phone: '113', highlight: false },
    { id: 'emg-3', title: 'الهلال الأحمر - فرع صلخد', subtitle: 'إسعاف الحالات الحرجة', phone: '133', highlight: false },
    { id: 'emg-4', title: 'طوارئ الكهرباء والمياه - صلخد', subtitle: 'الإبلاغ عن الأعطال العامة', phone: '117', highlight: false }
];

const DEFAULT_PULSE = {
    pharmacy: 'صيدلية الشفاء', pharmacyLoc: 'ساحة القلعة',
    transport: 'السرافيس والتكاسي', transportSub: 'متوفر + دليفري',
    water: 'الحي الشرقي', waterSub: 'اليوم 4:00 عصراً',
    bread: 'من 7:00 صباحاً حتى 2:00 ظهراً',
    tanker: 'متوفرة - تعبئة فورية بالأحياء',
    gas: 'التوزيع حسب رسائل الدور',
    amp: 'تحديث دوري حسب برنامج التقنين',
    updatedAtTs: Date.now(),
    updatedBy: 'إدارة صلخد الذكي'
};

const DEFAULT_NOTIFICATIONS = [
    { id: 'notif-1', type: 'service', title: 'أهلاً بك في صلخد الذكي 🌿', time: 'اليوم', body: 'دليلك اليومي للخدمات، الصيدليات المناوبة، المواصلات، وعروض أهالي المدينة.', read: false }
];

let appItems = [], appPendingItems = [], appReports = [], appNotifications = [], appEmergencyContacts = [], appMessages = [];
let appCityPulse = { ...DEFAULT_PULSE };
let appStaffMeta = { ownerEmail: '', directive: 'مرحباً بفريق الإشراف! تأكد من تحديث الصيدلية المناوبة والمياه يومياً.', directiveTime: 'محدّث', moderators: [], activityLog: [] };
let userFavorites = [], userVotedIds = [], myLocalSubmissions = [], myDeletedItemIds = safeGet('salkhad_my_deleted_ids', []), readNotifIds = safeGet('salkhad_read_notif_ids', []);
let currentUser = null, authSession = null, devicePushEnabled = false;
let currentModalSection = 'directory', currentModalFilter = 'الكل', lastSeenNotifId = '', uniqueVisitorsCount = 1;

function safeGet(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
function safeSetLocal(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function isStaff() { return Boolean(authSession && authSession.idToken); }
function isOwner() { return Boolean(authSession && authSession.role === 'owner'); }
function authQuery() { return authSession && authSession.idToken ? `?auth=${encodeURIComponent(authSession.idToken)}` : ''; }

function applyDarkMode(isDark) {
    document.documentElement.classList.toggle('dark', isDark);
    const icon = document.getElementById('dark-mode-icon');
    if (icon) icon.innerText = isDark ? 'light_mode' : 'dark_mode';
}
function toggleDarkMode() {
    const next = !document.documentElement.classList.contains('dark');
    applyDarkMode(next); safeSetLocal('salkhad_dark_mode', next);
    showToast(next ? 'تم تفعيل الوضع الليلي 🌙' : 'تم التبديل للوضع النهاري ☀️');
}

async function pushPublicDataToCloud() {
    if (!isStaff()) return;
    try {
        const res = await fetch(`${FIREBASE_DB_URL}/salkhad_v4/public.json${authQuery()}`, {
            method: 'PUT', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: appItems, itemsCount: appItems.length, notifications: appNotifications, notifsCount: appNotifications.length, emergency: appEmergencyContacts, pulse: appCityPulse, updatedAt: Date.now() })
        });
        if (!res.ok) throw new Error('Auth/Rules rejected');
        updateCloudBadge(true, 'تم الحفظ والمزامنة الآمنة ✓');
    } catch (e) { updateCloudBadge(false, 'يرجى تجديد تسجيل الدخول ثم المحاولة'); }
}

async function pushStaffMetaToCloud() {
    if (!isStaff()) return;
    try {
        await fetch(`${FIREBASE_DB_URL}/salkhad_v4/staff_meta.json${authQuery()}`, {
            method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(appStaffMeta)
        });
    } catch (e) {}
}

async function pullPublicFromCloud(silent = false) {
    try {
        const res = await fetch(`${FIREBASE_DB_URL}/salkhad_v4/public.json`);
        if (res.ok) {
            const data = await res.json();
            if (data) {
                if (Array.isArray(data.items)) {
                    appItems = data.items; safeSetLocal('salkhad_v4_items', appItems);
                } else if (data.itemsCount === 0 || data.updatedAt) {
                    appItems = []; safeSetLocal('salkhad_v4_items', []);
                }
                if (Array.isArray(data.emergency)) {
                    appEmergencyContacts = data.emergency; safeSetLocal('salkhad_v4_emg', appEmergencyContacts);
                }
                if (data.pulse) { appCityPulse = { ...DEFAULT_PULSE, ...data.pulse }; safeSetLocal('salkhad_v4_pulse', appCityPulse); }
                if (Array.isArray(data.notifications)) {
                    const syncedNotifs = data.notifications.map(n => ({ ...n, read: readNotifIds.includes(n.id) }));
                    const newest = syncedNotifs[0];
                    if (newest && lastSeenNotifId && newest.id !== lastSeenNotifId) {
                        lastSeenNotifId = newest.id; appNotifications = syncedNotifs; safeSetLocal('salkhad_v4_notifs', appNotifications);
                        if (devicePushEnabled && !readNotifIds.includes(newest.id)) { playStrongAlertFeedback(newest.type === 'emergency'); showLivePushBanner(newest.title, newest.body); showRealOSNotification(newest.title, newest.body, newest.type === 'emergency'); }
                    } else {
                        if (newest) lastSeenNotifId = newest.id;
                        appNotifications = syncedNotifs; safeSetLocal('salkhad_v4_notifs', appNotifications);
                    }
                } else if (data.notifsCount === 0 || data.updatedAt) {
                    appNotifications = []; safeSetLocal('salkhad_v4_notifs', []);
                }
            }
        }
        const statsRes = await fetch(`${FIREBASE_DB_URL}/salkhad_v4/stats/uniqueVisitors.json`);
        if (statsRes.ok) { const v = await statsRes.json(); if (typeof v === 'number' && v >= 1) { uniqueVisitorsCount = Math.max(uniqueVisitorsCount, v); renderVisitorBadge(); } }
        const msgRes = await fetch(`${FIREBASE_DB_URL}/salkhad_v4/messages.json`);
        if (msgRes.ok) { const mObj = await msgRes.json(); if (mObj && typeof mObj === 'object') { appMessages = Object.values(mObj).sort((a, b) => (b.ts || 0) - (a.ts || 0)); safeSetLocal('salkhad_v4_msgs', appMessages); } }
        if (isStaff()) await pullPrivateStaffData();
        updateAllViews();
        updateCloudBadge(true, 'متصل ومحدّث الآن ✓');
        if (!silent) showToast('تمت المزامنة بنجاح ✓');
    } catch (e) { updateCloudBadge(false, 'وضع عدم الاتصال — عرض آخر نسخة محفوظة'); }
}

async function pullPrivateStaffData() {
    if (!isStaff()) return;
    try {
        const [pRes, rRes, sRes] = await Promise.all([
            fetch(`${FIREBASE_DB_URL}/salkhad_v4/private_pending.json${authQuery()}`),
            fetch(`${FIREBASE_DB_URL}/salkhad_v4/reports.json${authQuery()}`),
            fetch(`${FIREBASE_DB_URL}/salkhad_v4/staff_meta.json${authQuery()}`)
        ]);
        if (pRes.ok) { const pObj = await pRes.json(); appPendingItems = pObj ? Object.entries(pObj).map(([k, v]) => ({ ...v, _fbKey: k })).sort((a, b) => (b.ts || 0) - (a.ts || 0)) : []; }
        if (rRes.ok) { const rObj = await rRes.json(); appReports = rObj ? Object.entries(rObj).map(([k, v]) => ({ ...v, _fbKey: k })).sort((a, b) => (b.ts || 0) - (a.ts || 0)) : []; }
        if (sRes.ok) { const sm = await sRes.json(); if (sm) appStaffMeta = { ...appStaffMeta, ...sm, moderators: Array.isArray(sm.moderators) ? sm.moderators : [], activityLog: Array.isArray(sm.activityLog) ? sm.activityLog : [] }; }
    } catch (e) {}
}

function updateCloudBadge(ok, msg) {
    const dot = document.getElementById('cloud-status-dot'), lbl = document.getElementById('cloud-status-label');
    if (dot) dot.className = ok ? 'w-2.5 h-2.5 rounded-full bg-emerald-500 pulse-dot' : 'w-2.5 h-2.5 rounded-full bg-amber-500';
    if (lbl && msg) lbl.innerText = msg;
}

async function registerUniqueDailyVisit() {
    const todayKey = 'salkhad_unique_visit_' + new Date().toISOString().slice(0, 10);
    uniqueVisitorsCount = safeGet('salkhad_v4_unique_count', 1);
    renderVisitorBadge();
    if (safeGet(todayKey, false)) return;
    safeSetLocal(todayKey, true);
    try {
        const res = await fetch(`${FIREBASE_DB_URL}/salkhad_v4/stats/uniqueVisitors.json`);
        const cur = res.ok ? (await res.json()) : 0;
        const next = (typeof cur === 'number' && cur >= 0 ? cur : 0) + 1;
        uniqueVisitorsCount = next; safeSetLocal('salkhad_v4_unique_count', next); renderVisitorBadge();
        await fetch(`${FIREBASE_DB_URL}/salkhad_v4/stats/uniqueVisitors.json`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next) });
    } catch (e) {}
}
function renderVisitorBadge() { const el = document.getElementById('visitor-count-badge'); if (el) el.innerText = Number(uniqueVisitorsCount || 1).toLocaleString('en-US'); }

function switchTab(tabId, navIndex) {
    document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('view-' + tabId);
    if (target) target.classList.add('active');
    const title = document.getElementById('header-title');
    if (tabId === 'home') title.innerText = 'صلخد الذكي';
    else if (tabId === 'notifications') {
        title.innerText = 'التنبيهات';
        markAllNotificationsRead(true);
    } else if (tabId === 'profile') title.innerText = isStaff() ? (isOwner() ? 'لوحة المالك' : 'لوحة المشرف') : 'حسابي';
    else if (tabId === 'offline') title.innerText = 'طوارئ وبلا إنترنت';
    const spot = document.getElementById('spotlight-indicator');
    if (spot) spot.style.right = (navIndex * 20) + '%';
    document.querySelectorAll('.nav-pill-btn').forEach((btn, idx) => {
        const isAct = idx === navIndex; btn.classList.toggle('active', isAct);
        const ic = btn.querySelector('.nav-icon'); if (ic) ic.classList.toggle('icon-filled', isAct);
    });
}

function showToast(msg, type = 'success') {
    const c = document.getElementById('toast-container'), d = document.createElement('div');
    d.className = `${type === 'error' ? 'bg-error text-white' : (type === 'warning' ? 'bg-amber-600 text-white' : 'bg-deep-forest text-emerald-300 border border-emerald-500/40')} px-4 py-3 rounded-2xl shadow-xl text-xs font-bold pointer-events-auto transition-opacity duration-300`;
    d.innerText = msg; c.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 300); }, 3200);
}

function playStrongAlertFeedback(isEmergency = false) {
    try { if (navigator.vibrate) navigator.vibrate(isEmergency ? [250, 100, 250] : [180, 80, 180]); } catch (e) {}
    try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        const ctx = new AC(), now = ctx.currentTime;
        [659.25, 880, 1046.5].forEach((f, i) => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.frequency.setValueAtTime(f, now + i * 0.12); g.gain.setValueAtTime(0.18, now + i * 0.12); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.22);
            o.connect(g); g.connect(ctx.destination); o.start(now + i * 0.12); o.stop(now + i * 0.12 + 0.22);
        });
    } catch (e) {}
}

function showLivePushBanner(title, body) {
    document.getElementById('live-push-title').innerText = '🔔 ' + title;
    document.getElementById('live-push-body').innerText = body;
    document.getElementById('live-push-banner').classList.remove('hidden');
    clearTimeout(window._pushTimer);
    window._pushTimer = setTimeout(() => document.getElementById('live-push-banner').classList.add('hidden'), 6500);
}
function dismissLivePushBanner() { document.getElementById('live-push-banner').classList.add('hidden'); }

async function showRealOSNotification(title, body, isEmergency = false) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const opts = { body, icon: './icon-192.png', badge: './icon-192.png', dir: 'rtl', lang: 'ar', vibrate: isEmergency ? [250, 100, 250] : [180, 80, 180], tag: 'salkhad-' + Date.now(), renotify: true };
    try {
        if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.ready;
            if (reg && reg.showNotification) { await reg.showNotification('صلخد الذكي: ' + title, opts); return; }
        }
        new Notification('صلخد الذكي: ' + title, opts);
    } catch (e) {
        try { new Notification('صلخد الذكي: ' + title, { body }); } catch (err) {}
    }
}

function triggerDevicePushNotification(title, body, isEmergency = false) {
    const n = { id: 'notif-' + Date.now(), ts: Date.now(), type: isEmergency ? 'emergency' : 'service', title, time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' }), body, read: false };
    lastSeenNotifId = n.id; appNotifications.unshift(n); safeSetLocal('salkhad_v4_notifs', appNotifications);
    if (isStaff()) pushPublicDataToCloud();
    renderNotifications();
    if (devicePushEnabled) {
        playStrongAlertFeedback(isEmergency); showLivePushBanner(title, body);
        showRealOSNotification(title, body, isEmergency);
    }
}

async function toggleDevicePushNotifications() {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    if (isIOS && !isStandalone) {
        showToast('على آيفون: ثبّت التطبيق على الشاشة الرئيسية أولاً من زر المشاركة لتعمل الإشعارات', 'warning');
        openInstallGuideModal(); return;
    }
    if (!('Notification' in window)) {
        devicePushEnabled = !devicePushEnabled; safeSetLocal('salkhad_push_enabled', devicePushEnabled);
        showToast(devicePushEnabled ? 'تم تفعيل التنبيهات داخل التطبيق ✓' : 'تم إيقاف التنبيهات', devicePushEnabled ? 'success' : 'warning');
        updatePushToggleUI(); return;
    }
    if (Notification.permission === 'denied') {
        showToast('الإشعارات محظورة من إعدادات المتصفح — فعّلها من أيقونة القفل بجانب رابط الموقع ثم أعد المحاولة', 'error');
        updatePushToggleUI(); return;
    }
    if (!devicePushEnabled || Notification.permission !== 'granted') {
        const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
        if (perm === 'granted') {
            devicePushEnabled = true; safeSetLocal('salkhad_push_enabled', true);
            playStrongAlertFeedback(false);
            showLivePushBanner('تم تفعيل الإشعارات بنجاح', 'ستصلك تنبيهات المناوبات والخدمات الجديدة فور نشرها.');
            await showRealOSNotification('تم تفعيل الإشعارات بنجاح 🔔', 'ستصلك تنبيهات صلخد الذكي هنا مباشرة.', false);
            showToast('تم تفعيل إشعارات الجهاز وإرسال إشعار تجريبي ✓');
        } else {
            devicePushEnabled = false; safeSetLocal('salkhad_push_enabled', false);
            showToast('لم يتم منح إذن الإشعارات من المتصفح', 'warning');
        }
    } else {
        devicePushEnabled = false; safeSetLocal('salkhad_push_enabled', false);
        showToast('تم إيقاف إشعارات الجهاز', 'warning');
    }
    updatePushToggleUI();
}
function updatePushToggleUI() {
    const btn = document.getElementById('push-toggle-btn');
    const card = document.getElementById('push-prompt-card');
    const supported = 'Notification' in window;
    const actuallyOn = devicePushEnabled && (!supported || Notification.permission === 'granted');
    if (card) card.classList.toggle('hidden', actuallyOn);
    if (!btn) return;
    if (supported && Notification.permission === 'denied') {
        btn.innerText = 'محظورة بالمتصفح';
        btn.className = 'shrink-0 bg-red-500/15 text-error px-3 py-2 rounded-xl text-xs font-bold';
        return;
    }
    btn.innerText = actuallyOn ? 'مفعّل ✓' : 'تفعيل';
    btn.className = actuallyOn ? 'shrink-0 bg-emerald-600 text-white px-3.5 py-2 rounded-xl text-xs font-bold' : 'shrink-0 bg-emerald-600 text-white px-3.5 py-2 rounded-xl text-xs font-bold';
}

function copyTextSafe(text, toastMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(() => {});
    else { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    showToast(toastMsg);
}
function copyPhoneNumber(phone, label) { copyTextSafe(phone, `تم نسخ رقم ${label}: ${phone}`); }
function openWhatsAppChat(phone, title) {
    const d = (phone || '').replace(/[^\d]/g, ''); if (!d) { showToast('لا يوجد رقم واتساب لهذا الإعلان', 'warning'); return; }
    const intl = (d.startsWith('09') && d.length === 10) ? ('963' + d.slice(1)) : d;
    window.open(`https://wa.me/${intl}?text=${encodeURIComponent('مرحباً، أتواصل معك بخصوص إعلانك في تطبيق صلخد الذكي: ' + title)}`, '_blank', 'noopener');
}
function shareItemToWhatsApp(itemId) {
    const item = appItems.find(i => i.id === itemId); if (!item) return;
    copyTextSafe(`📍 *${item.title}*
التصنيف: ${item.tag}
الموقع: ${item.location}
التواصل: ${item.phone || 'عبر رسائل التطبيق'}
التفاصيل: ${item.desc}

عبر صلخد الذكي:
https://salkhad-smart.github.io`, 'تم نسخ الإعلان للمشاركة على واتساب ✓');
}
function toggleFavorite(itemId) {
    userFavorites = userFavorites.includes(itemId) ? userFavorites.filter(id => id !== itemId) : [itemId, ...userFavorites];
    safeSetLocal('salkhad_favorites_v3', userFavorites);
    showToast(userFavorites.includes(itemId) ? 'تم الحفظ في مفضلتي ❤️' : 'تمت الإزالة من المفضلة', userFavorites.includes(itemId) ? 'success' : 'warning');
    updateAllViews();
    if (!document.getElementById('section-modal').classList.contains('hidden')) renderSectionItems();
}
function upvoteItemRating(itemId) {
    if (userVotedIds.includes(itemId)) { showToast('لقد قيّمت هذه الخدمة مسبقاً ⭐'); return; }
    const item = appItems.find(i => i.id === itemId); if (!item) return;
    item.votes = (item.votes || 1) + 1; item.rating = Math.min(5.0, Number(((item.rating || 4.8) + 0.05).toFixed(1)));
    userVotedIds.push(itemId); safeSetLocal('salkhad_voted_v3', userVotedIds);
    showToast(`شكراً لتقييمك! (${item.votes} تقييم ⭐)`);
    if (!document.getElementById('section-modal').classList.contains('hidden')) renderSectionItems();
}

function openReportModal(itemId, itemTitle) {
    document.getElementById('report-item-id').value = itemId; document.getElementById('report-item-title').innerText = itemTitle;
    document.getElementById('report-reason').value = 'رقم خاطئ أو لا يرد'; document.getElementById('report-notes').value = '';
    document.getElementById('report-modal').classList.remove('hidden'); document.getElementById('report-modal').classList.add('flex');
}
function closeReportModal() { document.getElementById('report-modal').classList.add('hidden'); document.getElementById('report-modal').classList.remove('flex'); }
async function submitAbuseReport(e) {
    e.preventDefault();
    const payload = { id: 'rep-' + Date.now(), itemId: document.getElementById('report-item-id').value, itemTitle: document.getElementById('report-item-title').innerText, reason: document.getElementById('report-reason').value, notes: document.getElementById('report-notes').value.trim(), reporter: currentUser ? currentUser.name : 'زائر', ts: Date.now(), time: new Date().toLocaleString('ar-SY', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) };
    try { await fetch(`${FIREBASE_DB_URL}/salkhad_v4/reports.json`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); } catch (err) {}
    closeReportModal(); showToast('تم إرسال البلاغ بسرية لفريق الإشراف ✓');
}

function updateAllViews() {
    const dirN = appItems.filter(i => i.category === 'directory').length, offN = appItems.filter(i => i.category === 'offers').length, trN = appItems.filter(i => i.category === 'transport').length, jbN = appItems.filter(i => i.category === 'jobs').length, inN = appItems.filter(i => i.category === 'initiatives').length;
    document.getElementById('badge-count-directory').innerText = dirN ? `${dirN} خدمات` : 'أضف أول خدمة';
    document.getElementById('badge-count-offers').innerText = offN ? `${offN} عروض` : 'لا عروض اليوم';
    document.getElementById('badge-count-transport').innerText = trN ? `${trN} خطوط` : 'تحديث قريباً';
    document.getElementById('badge-count-jobs').innerText = jbN ? `${jbN} فرص` : 'لا فرص بعد';
    document.getElementById('badge-count-initiatives').innerText = inN ? `${inN} مبادرات` : 'لا مبادرات بعد';
    document.getElementById('stat-approved-count').innerText = appItems.length;
    document.getElementById('stat-pending-count').innerText = isStaff() ? appPendingItems.length : myLocalSubmissions.length;
    document.getElementById('admin-pending-num').innerText = appPendingItems.length;
    const repNum = document.getElementById('admin-reports-num'); if (repNum) repNum.innerText = appReports.length;

    const favCount = userFavorites.filter(id => appItems.some(i => i.id === id)).length;
    document.getElementById('profile-fav-count').innerText = favCount;
    const hFav = document.getElementById('header-fav-count'); hFav.innerText = favCount; hFav.classList.toggle('hidden', favCount === 0);

    const navBadge = document.getElementById('nav-admin-badge'), headDot = document.getElementById('header-pending-dot');
    const totalAlerts = appPendingItems.length + appReports.length;
    if (isStaff() && totalAlerts > 0) { navBadge.innerText = totalAlerts; navBadge.classList.remove('hidden'); headDot.classList.remove('hidden'); }
    else { navBadge.classList.add('hidden'); headDot.classList.add('hidden'); }

    renderPulseAndDailyViews(); renderUserProfileCard(); renderUserMessages(); renderUserSubmissions(); renderNotifications(); renderEmergencyViews();
    if (isStaff()) { renderAdminLists(); if (isOwner()) renderOwnerManagementPanel(); }
}

function renderPulseAndDailyViews() {
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val || ''; };
    setTxt('pulse-pharmacy-name', appCityPulse.pharmacy); setTxt('pulse-pharmacy-sub', appCityPulse.pharmacyLoc);
    setTxt('pulse-transport-title', appCityPulse.transport); setTxt('pulse-transport-sub', appCityPulse.transportSub);
    setTxt('pulse-water-title', appCityPulse.water); setTxt('pulse-water-sub', appCityPulse.waterSub);
    const ts = appCityPulse.updatedAtTs || Date.now(), hoursOld = Math.floor((Date.now() - ts) / 3600000);
    const timeStr = new Date(ts).toLocaleString('ar-SY', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const stampEl = document.getElementById('pulse-freshness-stamp');
    if (stampEl) {
        stampEl.innerText = hoursOld >= 24 ? `⚠️ آخر تحديث منذ أكثر من يوم (${timeStr}) • بحاجة لتحديث` : `✓ آخر تحديث: ${timeStr} • بواسطة ${appCityPulse.updatedBy || 'الإدارة'}`;
        stampEl.className = hoursOld >= 24 ? 'text-[10px] text-amber-300 font-bold mt-2.5 block' : 'text-[10px] text-emerald-200/90 mt-2.5 block';
    }
    setTxt('daily-view-water', `${appCityPulse.water} — ${appCityPulse.waterSub}`); setTxt('daily-view-bread', appCityPulse.bread); setTxt('daily-view-tanker', appCityPulse.tanker); setTxt('daily-view-gas', appCityPulse.gas); setTxt('daily-view-amp', appCityPulse.amp);
    setTxt('daily-view-stamp', `آخر تحديث: ${timeStr} (${appCityPulse.updatedBy || 'الإدارة'})`);
    const bindVal = (id, val) => { const el = document.getElementById(id); if (el && el.dataset.bound !== '1' && document.activeElement !== el) { el.value = val || ''; el.dataset.bound = '1'; } };
    bindVal('pulse-edit-pharmacy', appCityPulse.pharmacy); bindVal('pulse-edit-pharmacy-loc', appCityPulse.pharmacyLoc); bindVal('pulse-edit-trans', appCityPulse.transport); bindVal('pulse-edit-trans-sub', appCityPulse.transportSub); bindVal('pulse-edit-water', appCityPulse.water); bindVal('pulse-edit-water-sub', appCityPulse.waterSub); bindVal('daily-edit-bread', appCityPulse.bread); bindVal('daily-edit-tanker', appCityPulse.tanker); bindVal('daily-edit-gas', appCityPulse.gas); bindVal('daily-edit-amp', appCityPulse.amp);
}

function formatArabicRelativeTime(ts, fallback = 'اليوم') {
    if (!ts || isNaN(ts)) return fallback;
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return 'الآن';
    const mins = Math.floor(diffSec / 60);
    if (mins === 1) return 'منذ دقيقة';
    if (mins === 2) return 'منذ دقيقتين';
    if (mins < 11) return `منذ ${mins} دقائق`;
    if (mins < 60) return `منذ ${mins} دقيقة`;
    const hrs = Math.floor(mins / 60);
    if (hrs === 1) return 'منذ ساعة';
    if (hrs === 2) return 'منذ ساعتين';
    if (hrs < 11) return `منذ ${hrs} ساعات`;
    if (hrs < 24) return `منذ ${hrs} ساعة`;
    const days = Math.floor(hrs / 24);
    if (days === 1) return 'منذ يوم';
    if (days === 2) return 'منذ يومين';
    if (days < 11) return `منذ ${days} أيام`;
    return new Date(ts).toLocaleDateString('ar-SY', { month: 'short', day: 'numeric' });
}

function renderNotifications() {
    const list = document.getElementById('notifications-list'), dot = document.getElementById('nav-notif-dot');
    if (dot) dot.style.display = appNotifications.some(n => !n.read) ? 'block' : 'none';
    const canDel = isStaff() && (isOwner() || Boolean(authSession?.perms?.broadcast));
    list.innerHTML = !appNotifications.length ? `<p class="text-xs text-slate-400 text-center py-6">لا توجد إشعارات حالياً.</p>` : appNotifications.map(n => {
        const displayTime = n.ts ? formatArabicRelativeTime(n.ts, n.time) : (n.time || 'اليوم');
        return `<div class="emerald-card border-r-4 ${n.type === 'emergency' ? 'border-r-error' : 'border-r-emerald-500'} rounded-2xl p-4"><div class="flex justify-between items-center gap-2 mb-1"><span class="font-extrabold text-xs ${n.type === 'emergency' ? 'text-error' : 'text-emerald-700 dark:text-emerald-300'}">${n.title}</span><div class="flex items-center gap-1.5 shrink-0"><span class="text-[10px] text-slate-400">${displayTime}</span>${canDel ? `<button onclick="deleteNotificationItem('${n.id}')" class="p-1 rounded-lg bg-red-500/15 text-error" title="حذف الإشعار"><span class="material-symbols-outlined text-[15px]">delete</span></button>` : ''}</div></div><p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${n.body}</p></div>`;
    }).join('');
}
async function deleteNotificationItem(id) {
    if (!isStaff()) return;
    if (!confirm('هل تريد حذف هذا الإشعار من التطبيق للجميع؟')) return;
    appNotifications = appNotifications.filter(n => n.id !== id);
    safeSetLocal('salkhad_v4_notifs', appNotifications);
    await pushPublicDataToCloud();
    logStaffActivity('حذف إشعاراً من القائمة');
    renderNotifications();
    showToast('تم حذف الإشعار للجميع ✓');
}
function markAllNotificationsRead(silent = false) { appNotifications.forEach(n => { if (n.id && !readNotifIds.includes(n.id)) readNotifIds.push(n.id); }); readNotifIds = readNotifIds.slice(-100); safeSetLocal('salkhad_read_notif_ids', readNotifIds); appNotifications = appNotifications.map(n => ({ ...n, read: true })); safeSetLocal('salkhad_v4_notifs', appNotifications); renderNotifications(); if (!silent) showToast('تم تحديد الكل كمقروء ✓'); }

function handleSalouhiSearch(q) {
    const box = document.getElementById('salouhi-results-box'), list = document.getElementById('salouhi-results-list'), cnt = document.getElementById('salouhi-results-count'), clr = document.getElementById('clear-search-btn'), clean = q.trim().toLowerCase();
    if (clean === '#admin' || clean === '*1234#' || clean === 'ادمن صلخد') { document.getElementById('salouhi-search-input').value = ''; box.classList.add('hidden'); clr.classList.add('hidden'); openAdminLoginModal(); return; }
    if (!clean) { box.classList.add('hidden'); clr.classList.add('hidden'); return; }
    clr.classList.remove('hidden'); box.classList.remove('hidden');
    const matches = appItems.filter(i => i.title.toLowerCase().includes(clean) || i.desc.toLowerCase().includes(clean) || i.tag.toLowerCase().includes(clean) || i.location.toLowerCase().includes(clean));
    cnt.innerText = `${matches.length} نتيجة`;
    list.innerHTML = matches.length === 0 ? `<div class="text-center py-3"><p class="text-xs text-slate-500 mb-2">لا توجد نتيجة لـ "${q}"</p><button onclick="openSubmitModal()" class="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-xl font-bold">+ أضف هذه الخدمة</button></div>` : matches.map(item => buildItemCardHTML(item)).join('');
}
function quickSearch(t) { document.getElementById('salouhi-search-input').value = t; handleSalouhiSearch(t); }
function clearSalouhiSearch() { document.getElementById('salouhi-search-input').value = ''; handleSalouhiSearch(''); }
function triggerSalouhiButton() { const v = document.getElementById('salouhi-search-input').value.trim(); v ? handleSalouhiSearch(v) : quickSearch('صيدلية'); }

function buildItemCardHTML(item) {
    const isFav = userFavorites.includes(item.id), hasPhone = item.phone && item.phone !== 'غير محدد', safeTitle = (item.title || '').replace(/'/g, "");
    const canStaffDel = isStaff() && (isOwner() || Boolean(authSession?.perms?.approved));
    const isMyPost = Boolean(currentUser && ((item.authorId && item.authorId === currentUser.id) || (currentUser.name && currentUser.name !== 'زائر جديد' && item.author === currentUser.name)));
    if (!canStaffDel && myDeletedItemIds.includes(item.id)) return '';
    const deleteBtnHtml = canStaffDel
        ? `<button onclick="confirmAndDeletePost('${item.id}', true)" class="bg-red-500/15 text-error px-2.5 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1 mr-auto" title="حذف المنشور"><span class="material-symbols-outlined text-[14px]">delete</span><span>حذف</span></button>`
        : (isMyPost ? `<button onclick="confirmAndDeletePost('${item.id}', false)" class="bg-red-500/15 text-error px-2.5 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1 mr-auto" title="حذف منشوري"><span class="material-symbols-outlined text-[14px]">delete</span><span>حذف منشوري</span></button>` : '');
    return `<div class="emerald-card p-4 rounded-2xl"><div class="flex justify-between items-start gap-2 mb-1.5"><div class="flex items-center gap-1.5 flex-wrap"><span class="text-[10px] bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded-full">${item.tag}</span><button onclick="upvoteItemRating('${item.id}')" class="text-[10px] bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold px-2 py-0.5 rounded-full">⭐ ${item.rating || 4.9} (${item.votes || 5})</button></div><div class="flex items-center gap-0.5"><button onclick="toggleFavorite('${item.id}')" class="p-1 rounded-lg ${isFav ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500'}"><span class="material-symbols-outlined text-[18px] ${isFav ? 'icon-filled' : ''}">favorite</span></button><button onclick="shareItemToWhatsApp('${item.id}')" class="p-1 rounded-lg text-slate-400 hover:text-emerald-500"><span class="material-symbols-outlined text-[18px]">share</span></button><button onclick="openReportModal('${item.id}', '${safeTitle}')" class="p-1 rounded-lg text-slate-400 hover:text-error" title="إبلاغ"><span class="material-symbols-outlined text-[17px]">flag</span></button></div></div><h4 class="font-extrabold text-sm mb-1">${item.title}</h4><p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2.5">${item.desc}</p><div class="text-[11px] text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1"><span class="material-symbols-outlined text-[15px] text-emerald-500">location_on</span><span>${item.location} • <strong>${item.author || 'مواطن'}</strong></span></div><div class="flex items-center gap-1.5 flex-wrap pt-2 border-t border-emerald-500/15">${hasPhone ? `<button onclick="openWhatsAppChat('${item.phone}', '${safeTitle}')" class="bg-emerald-600 text-white px-2.5 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">chat</span><span>واتساب</span></button><button onclick="copyPhoneNumber('${item.phone}', '${safeTitle}')" class="bg-deep-forest text-emerald-300 px-2.5 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">call</span><span>${item.phone}</span></button>` : ''}<button onclick="openDirectMessageModal('${item.authorId || ''}', '${(item.author || 'صاحب الإعلان').replace(/'/g, '')}', '${safeTitle}')" class="bg-amber-500/15 text-amber-800 dark:text-amber-300 px-2.5 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">mail</span><span>رسالة</span></button>${deleteBtnHtml}</div></div>`;
}

function openSectionModal(section, presetFilter = 'الكل') {
    currentModalSection = section; currentModalFilter = presetFilter;
    const modal = document.getElementById('section-modal'), title = document.getElementById('modal-section-title'), sub = document.getElementById('modal-section-subtitle'), icon = document.getElementById('modal-section-icon'), filterBar = document.getElementById('modal-filter-bar'), addBtn = document.getElementById('modal-add-btn');
    modal.classList.remove('hidden'); modal.classList.add('flex');
    if (section === 'history') { icon.innerText = 'castle'; title.innerText = 'عن صلخد القلعة والتاريخ'; sub.innerText = 'حاضرة جنوبي جبل العرب'; filterBar.classList.add('hidden'); addBtn.classList.add('hidden'); document.getElementById('modal-section-body').innerHTML = `<div class="emerald-hero text-white p-5 rounded-3xl"><h4 class="text-lg font-extrabold text-emerald-300 mb-1">قلعة صلخد الأثرية (صرخد)</h4><p class="text-xs text-gray-200 leading-relaxed">ترتفع مدينة صلخد حوالي 1350 متراً عن سطح البحر جنوب محافظة السويداء، وتتوسطها قلعتها الشهيرة المشيدة فوق تل بركاني مخروطي تعاقبت عليه الحضارات النبطية والرومانية والأيوبية (1214 - 1247م).</p></div>`; return; }
    if (section === 'favorites') { icon.innerText = 'favorite'; title.innerText = 'مفضلتي المحفوظة ❤️'; sub.innerText = 'أرقامك وخدماتك المفضلة'; filterBar.classList.add('hidden'); addBtn.classList.add('hidden'); renderSectionItems(); return; }
    filterBar.classList.remove('hidden'); addBtn.classList.remove('hidden');
    if (section === 'directory') { icon.innerText = 'storefront'; title.innerText = 'دليل صلخد الشامل'; sub.innerText = 'أطباء، صيدليات، تجميل، Gym، ومعلمو الصيانة'; renderFilterPills(['الكل', 'معلم صحية / كهربائي / صيانة أجهزة', 'صيدلية', 'طبيب / عيادة', 'كوافير رجالي', 'كوافير نسائي', 'عناية بالبشرة وتجميل', 'نادي رياضي / Gym', 'طاقة شمسية وكهربائيات', 'مطاعم ومأكولات']); }
    else if (section === 'offers') { icon.innerText = 'local_offer'; title.innerText = 'عروض وحسومات اليوم'; sub.innerText = 'أقوى العروض اليومية في محلات ومطاعم صلخد'; renderFilterPills(['الكل', 'عروض وحسومات']); }
    else if (section === 'transport') { icon.innerText = 'local_taxi'; title.innerText = 'المواصلات، التكاسي، والدليفري'; sub.innerText = 'تحديثات السرافيس والتكاسي والتوصيل المنزلي'; renderFilterPills(['الكل', 'سرافيس وباصات', 'تكسي وتوصيل', 'دليفري طلبات', 'نقل طلاب وموظفين']); }
    else if (section === 'jobs') { icon.innerText = 'campaign'; title.innerText = 'الوظائف، التعليم، والعقارات'; sub.innerText = 'فرص العمل، الدورات، والإعلانات'; renderFilterPills(['الكل', 'تعليم ودورات', 'فرصة عمل', 'عقارات وإيجارات']); }
    else if (section === 'initiatives') { icon.innerText = 'handshake'; title.innerText = 'المبادرات المجتمعية والتكافل'; sub.innerText = 'منشورات أهلية مستقلة للأدوية ونداءات الدم'; renderFilterPills(['الكل', 'دواء متوفر / مطلوب']); }
    renderSectionItems();
}
function renderFilterPills(tags) { document.getElementById('modal-filter-bar').innerHTML = tags.map(t => `<button onclick="openSectionModal('${currentModalSection}', '${t}')" class="px-3 py-1 rounded-full text-xs font-bold shrink-0 ${currentModalFilter === t ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-deep-forest border border-emerald-500/20'}">${t}</button>`).join(''); }
function renderSectionItems() {
    const body = document.getElementById('modal-section-body');
    let items = currentModalSection === 'favorites' ? appItems.filter(i => userFavorites.includes(i.id)) : appItems.filter(i => i.category === currentModalSection);
    if (currentModalSection !== 'favorites' && currentModalFilter !== 'الكل') items = items.filter(i => i.tag === currentModalFilter);
    const medBanner = currentModalSection === 'initiatives' ? `<div class="p-3 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed mb-2"><strong>⚠️ إخلاء مسؤولية طبية:</strong> المنصة وسيط مجتمعي فقط لتسهيل التكافل؛ يرجى التأكد من صلاحية أي دواء واستشارة طبيب أو صيدلي مختص قبل استخدامه.</div>` : '';
    body.innerHTML = items.length === 0 ? medBanner + `<div class="text-center py-8 text-xs text-slate-500">لا توجد بيانات منشورة في هذا التصنيف بعد. كن أول من يضيف!</div>` : medBanner + items.map(item => buildItemCardHTML(item)).join('');
}
function closeSectionModal() { document.getElementById('section-modal').classList.add('hidden'); document.getElementById('section-modal').classList.remove('flex'); }
function openDailyPricesModal() { document.getElementById('daily-prices-modal').classList.remove('hidden'); document.getElementById('daily-prices-modal').classList.add('flex'); }
function closeDailyPricesModal() { document.getElementById('daily-prices-modal').classList.add('hidden'); document.getElementById('daily-prices-modal').classList.remove('flex'); }
function openLegalModal() { document.getElementById('legal-modal').classList.remove('hidden'); document.getElementById('legal-modal').classList.add('flex'); }
function closeLegalModal() { document.getElementById('legal-modal').classList.add('hidden'); document.getElementById('legal-modal').classList.remove('flex'); }

function renderUserProfileCard() {
    if (!currentUser) return;
    document.getElementById('profile-display-name').innerText = currentUser.name;
    document.getElementById('profile-display-bio').innerText = currentUser.bio;
    document.getElementById('profile-display-contact').innerText = currentUser.contact ? `وسيلة الاتصال: ${currentUser.contact}` : 'التواصل مفعل عبر رسائل الحساب الداخلية';
    document.getElementById('stat-my-submissions').innerText = appItems.filter(i => i.authorId === currentUser.id || i.author === currentUser.name).length + myLocalSubmissions.length;
}
function toggleEditProfileForm() {
    const f = document.getElementById('user-profile-form');
    if (f.classList.contains('hidden')) {
        document.getElementById('prof-name-input').value = currentUser.name !== 'زائر جديد' ? currentUser.name : '';
        document.getElementById('prof-identity-input').value = currentUser.identityProof || '';
        document.getElementById('prof-bio-input').value = currentUser.bio || '';
        document.getElementById('prof-contact-input').value = currentUser.contact || '';
        f.classList.remove('hidden');
    } else f.classList.add('hidden');
}
function saveUserProfile(e) {
    e.preventDefault();
    currentUser = { id: currentUser.id, name: document.getElementById('prof-name-input').value.trim(), identityProof: document.getElementById('prof-identity-input').value.trim(), bio: document.getElementById('prof-bio-input').value.trim() || 'عضو موثق في صلخد الذكي', contact: document.getElementById('prof-contact-input').value.trim() };
    safeSetLocal('salkhad_user_profile_v3', currentUser); document.getElementById('user-profile-form').classList.add('hidden'); updateAllViews(); showToast(`تم حفظ حسابك باسم "${currentUser.name}" ✓`);
}
function renderUserSubmissions() {
    const c = document.getElementById('user-submissions-list');
    const pub = appItems.filter(i => !myDeletedItemIds.includes(i.id) && (i.authorId === currentUser.id || (currentUser.name !== 'زائر جديد' && i.author === currentUser.name))).map(i => ({ ...i, _st: 'approved' }));
    const pend = myLocalSubmissions.filter(p => !pub.some(x => x.id === p.id)).map(i => ({ ...i, _st: 'pending' }));
    const all = [...pend, ...pub];
    c.innerHTML = !all.length ? `<p class="text-xs text-slate-400 text-center py-2">لا توجد طلبات مرسلة من جهازك بعد.</p>` : all.map(item => `<div class="p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/15 flex justify-between items-center gap-2"><div class="min-w-0"><span class="text-xs font-bold block truncate">${item.title}</span><span class="text-[10px] text-slate-500">${item.tag} • ${item.location}</span></div><div class="flex items-center gap-1.5 shrink-0"><span class="text-[10px] font-bold px-2 py-1 rounded-full ${item._st === 'approved' ? 'bg-emerald-500/20 text-emerald-700' : 'bg-amber-500/20 text-amber-800'}">${item._st === 'approved' ? '✓ منشور' : '⏳ مراجعة'}</span><button onclick="${item._st === 'approved' ? `confirmAndDeletePost('${item.id}', ${isStaff() ? 'true' : 'false'})` : `deleteMyPendingPost('${item.id}')`}" class="p-1.5 rounded-xl bg-red-500/15 text-error" title="حذف"><span class="material-symbols-outlined text-[15px]">delete</span></button></div></div>`).join('');
}

function deleteMyPendingPost(id) {
    if (!confirm('هل تريد حذف هذا الطلب؟')) return;
    myLocalSubmissions = myLocalSubmissions.filter(p => p.id !== id);
    safeSetLocal('salkhad_my_pending', myLocalSubmissions);
    updateAllViews();
    showToast('تم حذف الطلب من جهازك ✓');
}

async function confirmAndDeletePost(id, asStaff) {
    const item = appItems.find(i => i.id === id);
    if (!item) return;
    if (!confirm(`هل أنت متأكد من حذف المنشور "${item.title}"؟`)) return;
    if (asStaff && isStaff()) {
        await adminDeleteItem(id);
        return;
    }
    if (!myDeletedItemIds.includes(id)) {
        myDeletedItemIds.push(id);
        safeSetLocal('salkhad_my_deleted_ids', myDeletedItemIds);
    }
    const payload = { id: 'delreq-' + Date.now(), ts: Date.now(), itemId: id, itemTitle: item.title, reason: 'طلب حذف من الناشر', notes: `الناشر (${currentUser.name}) طلب إزالة منشوره.`, reporter: currentUser.name, time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' }) };
    try { await fetch(`${FIREBASE_DB_URL}/salkhad_v4/reports.json`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); } catch (e) {}
    updateAllViews();
    showToast('تم إخفاء منشورك وإرسال طلب الحذف النهائي للإدارة ✓');
}
function renderUserMessages() {
    const c = document.getElementById('user-messages-list');
    const myMsgs = appMessages.filter(m => m.toUserId === currentUser.id || m.toName === currentUser.name || m.fromUserId === currentUser.id || (isStaff() && (m.toName || '').includes('إدارة')));
    document.getElementById('my-messages-count').innerText = myMsgs.length;
    c.innerHTML = !myMsgs.length ? `<p class="text-xs text-slate-400 text-center py-2">لا توجد رسائل حالياً.</p>` : myMsgs.map(m => {
        const mine = m.fromUserId === currentUser.id;
        return `<div class="p-3 rounded-2xl ${mine ? 'bg-slate-500/10' : 'bg-emerald-500/10 border border-emerald-500/25'}"><div class="flex justify-between text-[11px] font-extrabold mb-0.5"><span>${mine ? '📤 إلى: ' + m.toName : '📥 من: ' + m.fromName}</span><span class="text-[10px] text-slate-400">${m.time}</span></div><p class="text-xs font-bold text-emerald-700 dark:text-emerald-300">${m.subject}</p><p class="text-xs text-slate-600 dark:text-slate-300">${m.body}</p>${!mine ? `<div class="mt-1.5 text-left"><button onclick="openDirectMessageModal('${m.fromUserId || ''}', '${(m.fromName || '').replace(/'/g, '')}', '${(m.subject || '').replace(/'/g, '')}')" class="text-[10px] bg-deep-forest text-emerald-300 px-2.5 py-1 rounded-lg font-bold">رد</button></div>` : ''}</div>`;
    }).join('');
}
function openDirectMessageModal(toId = '', toName = '', subj = '') { document.getElementById('dm-to-userid').value = toId; document.getElementById('dm-to-name').value = toName; document.getElementById('dm-subject').value = subj ? 'بخصوص: ' + subj : ''; document.getElementById('dm-body').value = ''; document.getElementById('direct-message-modal').classList.remove('hidden'); document.getElementById('direct-message-modal').classList.add('flex'); }
function closeDirectMessageModal() { document.getElementById('direct-message-modal').classList.add('hidden'); document.getElementById('direct-message-modal').classList.remove('flex'); }
async function handleSendDirectMessage(e) {
    e.preventDefault();
    const msg = { id: 'msg-' + Date.now(), ts: Date.now(), fromUserId: currentUser.id, fromName: currentUser.name, toUserId: document.getElementById('dm-to-userid').value, toName: document.getElementById('dm-to-name').value.trim(), subject: document.getElementById('dm-subject').value.trim(), body: document.getElementById('dm-body').value.trim(), time: 'الآن' };
    appMessages.unshift(msg); safeSetLocal('salkhad_v4_msgs', appMessages);
    try { await fetch(`${FIREBASE_DB_URL}/salkhad_v4/messages.json`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(msg) }); } catch (err) {}
    closeDirectMessageModal(); updateAllViews(); showToast('تم إرسال رسالتك ✓');
}

function openSubmitModal(defaultCat = 'directory') {
    document.getElementById('sub-edit-item-id').value = ''; document.getElementById('sub-category').value = defaultCat;
    if (currentUser.name !== 'زائر جديد') document.getElementById('sub-author-realname').value = currentUser.name;
    if (currentUser.identityProof) document.getElementById('sub-identity-proof').value = currentUser.identityProof;
    document.getElementById('submit-modal').classList.remove('hidden'); document.getElementById('submit-modal').classList.add('flex');
}
function openSubmitModalFromSection() { const cat = ['directory', 'offers', 'transport', 'jobs', 'initiatives'].includes(currentModalSection) ? currentModalSection : 'directory'; closeSectionModal(); openSubmitModal(cat); }
function openEditItemModal(itemId) {
    const t = appItems.find(i => i.id === itemId); if (!t || !isStaff()) return;
    document.getElementById('sub-edit-item-id').value = t.id; document.getElementById('sub-author-realname').value = t.author || ''; document.getElementById('sub-identity-proof').value = 'تعديل مشرف';
    document.getElementById('sub-category').value = t.category; document.getElementById('sub-tag').value = t.tag; document.getElementById('sub-title').value = t.title;
    document.getElementById('sub-location').value = t.location; document.getElementById('sub-phone').value = t.phone === 'غير محدد' ? '' : (t.phone || ''); document.getElementById('sub-desc').value = t.desc;
    document.getElementById('submit-modal').classList.remove('hidden'); document.getElementById('submit-modal').classList.add('flex');
}
function closeSubmitModal() { document.getElementById('submit-modal').classList.add('hidden'); document.getElementById('submit-modal').classList.remove('flex'); }

async function handleUserSubmission(e) {
    e.preventDefault();
    const editId = document.getElementById('sub-edit-item-id').value;
    if (!isStaff()) {
        const now = Date.now(), recent = safeGet('salkhad_rate_limit', []).filter(ts => now - ts < 3600000);
        if (recent.length >= 2) { showToast('الحد الأقصى طلبان كل ساعة لمنع إساءة الاستخدام؛ يرجى المحاولة لاحقاً', 'error'); return; }
        recent.push(now); safeSetLocal('salkhad_rate_limit', recent);
    }
    const realName = document.getElementById('sub-author-realname').value.trim(), idProof = document.getElementById('sub-identity-proof').value.trim(), category = document.getElementById('sub-category').value, tag = document.getElementById('sub-tag').value, title = document.getElementById('sub-title').value.trim(), location = document.getElementById('sub-location').value.trim(), phone = document.getElementById('sub-phone').value.trim() || currentUser.contact || 'غير محدد', desc = document.getElementById('sub-desc').value.trim();
    currentUser.name = realName; currentUser.identityProof = idProof; safeSetLocal('salkhad_user_profile_v3', currentUser);

    if (editId && isStaff()) {
        const ex = appItems.find(i => i.id === editId);
        if (ex) Object.assign(ex, { category, tag, title, location, phone, desc, author: realName, createdAt: 'معدّل الآن' });
        safeSetLocal('salkhad_v4_items', appItems); await pushPublicDataToCloud(); logStaffActivity(`عدّل الإعلان: ${title}`);
        closeSubmitModal(); updateAllViews(); showToast('تم حفظ التعديلات ✓'); return;
    }
    if (isStaff()) {
        appItems.unshift({ id: 'item-' + Date.now(), category, tag, title, location, phone, desc, status: 'approved', author: realName, authorId: currentUser.id, rating: 5.0, votes: 1, createdAt: 'الآن' });
        safeSetLocal('salkhad_v4_items', appItems); await pushPublicDataToCloud(); logStaffActivity(`نشر خدمة مباشرة: ${title}`);
        document.getElementById('user-submit-form').reset(); closeSubmitModal(); updateAllViews(); showToast('تم النشر مباشرة ✓'); return;
    }
    const pendingObj = { id: 'item-' + Date.now(), ts: Date.now(), category, tag, title, location, phone, desc, author: realName, authorId: currentUser.id, identityProof: idProof, createdAt: 'الآن' };
    myLocalSubmissions.unshift(pendingObj); safeSetLocal('salkhad_my_pending', myLocalSubmissions);
    try { await fetch(`${FIREBASE_DB_URL}/salkhad_v4/private_pending.json`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(pendingObj) }); } catch (err) {}
    document.getElementById('user-submit-form').reset(); closeSubmitModal(); updateAllViews();
    showToast('تم إرسال طلبك بسرية للمشرفين! ستصلك رسالة موافقة في حسابك.');
}

let logoTapCount = 0, logoTapTimer = null, longPressTimer = null;
function handleSecretLogoTap() { logoTapCount++; clearTimeout(logoTapTimer); if (logoTapCount >= 5) { logoTapCount = 0; openAdminLoginModal(); return; } logoTapTimer = setTimeout(() => { logoTapCount = 0; }, 1800); }
function startSecretLongPress() { longPressTimer = setTimeout(() => openAdminLoginModal(), 1500); }
function cancelSecretLongPress() { clearTimeout(longPressTimer); }
function openAdminLoginModal() { if (isStaff()) { switchTab('profile', 3); return; } document.getElementById('admin-login-modal').classList.remove('hidden'); document.getElementById('admin-login-modal').classList.add('flex'); setTimeout(() => document.getElementById('admin-email-input').focus(), 100); }
function closeAdminLoginModal() { document.getElementById('admin-login-modal').classList.add('hidden'); document.getElementById('admin-login-modal').classList.remove('flex'); }

function toggleAdminPassVisibility() {
    const inp = document.getElementById('admin-pin-input');
    const eye = document.getElementById('admin-pass-eye');
    if (!inp) return;
    const isPass = inp.type === 'password';
    inp.type = isPass ? 'text' : 'password';
    if (eye) eye.innerText = isPass ? 'visibility_off' : 'visibility';
}

function showAdminLoginError(msg) {
    const box = document.getElementById('admin-login-error-box');
    if (box) { box.innerText = msg; box.classList.remove('hidden'); }
    showToast(msg, 'error');
}

function hideAdminLoginError() {
    const box = document.getElementById('admin-login-error-box');
    if (box) { box.innerText = ''; box.classList.add('hidden'); }
}

function normalizeAsciiDigits(str) {
    return str.replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]);
}

async function sendAdminPasswordReset() {
    const email = document.getElementById('admin-email-input').value.trim().toLowerCase();
    if (!email || !email.includes('@')) { showAdminLoginError('اكتب بريدك الإلكتروني أولاً ثم اضغط على نسيت كلمة السر'); return; }
    hideAdminLoginError();
    try {
        const res = await fetch(`${AUTH_BASE}/accounts:sendOobCode?key=${FIREBASE_API_KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ requestType: 'PASSWORD_RESET', email }) });
        const data = await res.json();
        if (!res.ok) {
            const code = data?.error?.message || 'ERROR';
            if (code.includes('EMAIL_NOT_FOUND')) showAdminLoginError('هذا البريد الإلكتروني غير مسجّل ضمن فريق الإدارة.');
            else showAdminLoginError(`تعذّر إرسال الرابط (${code})`);
            return;
        }
        showToast('تم إرسال رابط تعيين كلمة السر إلى بريدك الإلكتروني ✉️ تفقد البريد الوارد أو Spam.');
    } catch (err) { showAdminLoginError('تعذّر الاتصال بالخادم — تأكد من اتصال الإنترنت وجرّب مجدداً.'); }
}

async function handleAdminLogin(e) {
    e.preventDefault();
    hideAdminLoginError();
    const email = document.getElementById('admin-email-input').value.trim().toLowerCase();
    const password = normalizeAsciiDigits(document.getElementById('admin-pin-input').value.trim());
    const btn = document.getElementById('admin-login-submit-btn'); if (btn) btn.innerText = 'جاري التحقق الآمن...';
    try {
        const res = await fetch(`${AUTH_BASE}/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: true }) });
        const data = await res.json();
        if (!res.ok || !data.idToken) {
            const code = data?.error?.message || 'UNKNOWN_ERROR';
            if (code.includes('INVALID_LOGIN_CREDENTIALS') || code.includes('INVALID_PASSWORD') || code.includes('EMAIL_NOT_FOUND')) {
                showAdminLoginError('البريد الإلكتروني أو كلمة السر غير صحيحة، تأكد منهما أو اضغط «نسيت كلمة السر».');
            } else if (code.includes('OPERATION_NOT_ALLOWED')) {
                showAdminLoginError('تسجيل الدخول غير مفعّل حالياً، يرجى مراجعة الإعدادات.');
            } else if (code.includes('TOO_MANY_ATTEMPTS')) {
                showAdminLoginError('تم إيقاف المحاولات مؤقتاً لكثرة الأخطاء — انتظر 5 دقائق أو اضغط «نسيت كلمة السر».');
            } else if (code.includes('USER_DISABLED')) {
                showAdminLoginError('هذا الحساب معطّل حالياً.');
            } else {
                showAdminLoginError(`تعذّر تسجيل الدخول (${code})`);
            }
            return;
        }
        authSession = { idToken: data.idToken, email: data.email.toLowerCase(), uid: data.localId, role: 'owner', name: data.email.split('@')[0], perms: { pending: true, reports: true, daily: true, transport: true, emergency: true, approved: true, broadcast: true } };
        await pullPrivateStaffData();
        if (!appStaffMeta.ownerEmail) { appStaffMeta.ownerEmail = authSession.email; await pushStaffMetaToCloud(); }
        if (authSession.email === appStaffMeta.ownerEmail.toLowerCase()) { authSession.role = 'owner'; authSession.name = 'المالك'; }
        else {
            const mod = (appStaffMeta.moderators || []).find(m => (m.email || '').toLowerCase() === authSession.email);
            if (mod && mod.active === false) { authSession = null; showAdminLoginError('حساب المشرف موقوف من المالك'); return; }
            authSession.role = 'moderator'; authSession.name = mod ? mod.name : authSession.email.split('@')[0]; authSession.perms = mod ? mod.perms : { pending: true, reports: true, daily: true, transport: true, approved: true };
        }
        document.getElementById('admin-pin-input').value = ''; hideAdminLoginError(); closeAdminLoginModal();
        document.getElementById('admin-dashboard-panel').classList.remove('hidden');
        applyStaffPermissionsUI(); logStaffActivity('سجّل الدخول إلى لوحة الإدارة');
        switchTab('profile', 3); updateAllViews();
        showToast(isOwner() ? 'أهلاً بك يا مالك المنصة 👑' : `مرحباً بك كمشرف: ${authSession.name} 🛡️`);
    } catch (err) {
        showAdminLoginError('تعذّر الاتصال بالخادم، تأكد من الإنترنت وجرّب مجدداً.');
    }
    finally { if (btn) btn.innerText = 'دخول آمن'; }
}

function logoutAdmin() { authSession = null; appPendingItems = []; appReports = []; document.getElementById('admin-status-chip').classList.add('hidden'); document.getElementById('admin-dashboard-panel').classList.add('hidden'); updateAllViews(); showToast('تم تسجيل الخروج الآمن'); }
function logStaffActivity(actionText) { if (!isStaff()) return; appStaffMeta.activityLog = [{ id: 'log-' + Date.now(), actor: authSession.name, role: authSession.role, action: actionText, time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' }) }, ...(appStaffMeta.activityLog || [])].slice(0, 40); pushStaffMetaToCloud(); }

function applyStaffPermissionsUI() {
    if (!isStaff()) return;
    const chip = document.getElementById('admin-status-chip'); chip.innerText = isOwner() ? '👑 المالك' : `🛡️ مشرف: ${authSession.name}`; chip.classList.remove('hidden');
    document.getElementById('admin-panel-title').innerText = isOwner() ? 'لوحة تحكم المالك' : `لوحة المشرف: ${authSession.name}`;
    document.getElementById('staff-directive-text').innerText = appStaffMeta.directive || ''; document.getElementById('staff-directive-time').innerText = appStaffMeta.directiveTime || 'محدّث';
    const perms = authSession.perms || {}; let firstTab = 'pending', found = false;
    ['pending', 'reports', 'daily', 'transport', 'emergency', 'approved', 'broadcast'].forEach(t => {
        const btn = document.getElementById('admin-tab-' + t), ok = isOwner() || Boolean(perms[t]);
        if (btn) btn.classList.toggle('hidden', !ok); if (ok && !found) { firstTab = t; found = true; }
    });
    document.getElementById('admin-tab-owner').classList.toggle('hidden', !isOwner());
    switchAdminSubTab(firstTab);
}

function switchAdminSubTab(tab) {
    if (tab === 'owner' && !isOwner()) return;
    ['pending', 'reports', 'daily', 'transport', 'emergency', 'approved', 'broadcast', 'owner'].forEach(t => {
        const btn = document.getElementById('admin-tab-' + t), c = document.getElementById('admin-' + t + '-container');
        if (!btn || !c) return;
        if (t === 'owner') btn.className = (t === tab ? 'col-span-3 py-2.5 rounded-xl text-xs font-extrabold bg-amber-600 text-white' : 'col-span-3 py-2.5 rounded-xl text-xs font-extrabold bg-amber-500/20 text-amber-900 border border-amber-500/40') + (isOwner() ? '' : ' hidden');
        else { const hid = btn.classList.contains('hidden'); btn.className = (t === tab ? 'py-2 rounded-xl text-[11px] font-bold bg-deep-forest text-emerald-300' : 'py-2 rounded-xl text-[11px] font-bold bg-slate-100 dark:bg-slate-800') + (hid ? ' hidden' : ''); }
        c.classList.toggle('hidden', t !== tab);
    });
    if (tab === 'owner') renderOwnerManagementPanel();
}

async function changeOwnerPassword() {
    if (!isStaff()) return;
    const newPassword = document.getElementById('owner-new-pin').value.trim();
    if (newPassword.length < 6) { showToast('كلمة السر يجب أن تكون 6 خانات على الأقل', 'error'); return; }
    try {
        const res = await fetch(`${AUTH_BASE}/accounts:update?key=${FIREBASE_API_KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken: authSession.idToken, password: newPassword, returnSecureToken: true }) });
        const data = await res.json(); if (!res.ok) throw new Error('err');
        authSession.idToken = data.idToken; document.getElementById('owner-new-pin').value = '';
        logStaffActivity('غيّر كلمة سر حسابه'); showToast('تم تغيير كلمة السر بنجاح 🔒');
    } catch (err) { showToast('أعد تسجيل الدخول ثم حاول تغيير كلمة السر', 'error'); }
}
async function updateStaffDirective() {
    if (!isOwner()) return; const txt = document.getElementById('owner-directive-input').value.trim(); if (!txt) return;
    appStaffMeta.directive = txt; appStaffMeta.directiveTime = new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('owner-directive-input').value = ''; await pushStaffMetaToCloud(); applyStaffPermissionsUI(); showToast('تم تحديث التوجيه للمشرفين ✓');
}
async function addNewModerator() {
    if (!isOwner()) return;
    const name = document.getElementById('new-mod-name').value.trim(), email = document.getElementById('new-mod-email').value.trim().toLowerCase(), password = document.getElementById('new-mod-pin').value.trim(), roleLabel = document.getElementById('new-mod-role').value.trim() || 'مشرف مجتمعي';
    if (!name || !email || password.length < 6) { showToast('أدخل الاسم والإيميل وكلمة سر (6 خانات+)', 'error'); return; }
    try { await fetch(`${AUTH_BASE}/accounts:signUp?key=${FIREBASE_API_KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: false }) }); } catch (err) {}
    const perms = { pending: document.getElementById('perm-pending').checked, reports: true, daily: document.getElementById('perm-daily').checked, transport: document.getElementById('perm-transport').checked, approved: document.getElementById('perm-approved').checked, emergency: document.getElementById('perm-emergency').checked, broadcast: document.getElementById('perm-broadcast').checked };
    appStaffMeta.moderators = [{ id: 'mod-' + Date.now(), name, email, roleLabel, perms, active: true }, ...(appStaffMeta.moderators || []).filter(m => m.email !== email)];
    ['new-mod-name', 'new-mod-email', 'new-mod-pin', 'new-mod-role'].forEach(id => document.getElementById(id).value = '');
    await pushStaffMetaToCloud(); logStaffActivity(`أضاف المشرف: ${name}`); renderOwnerManagementPanel(); showToast(`تمت إضافة المشرف "${name}" بأمان 🔒`);
}
async function toggleModeratorActive(id) { const m = (appStaffMeta.moderators || []).find(x => x.id === id); if (!m) return; m.active = m.active === false ? true : false; await pushStaffMetaToCloud(); renderOwnerManagementPanel(); }
async function deleteModerator(id) { appStaffMeta.moderators = (appStaffMeta.moderators || []).filter(x => x.id !== id); await pushStaffMetaToCloud(); renderOwnerManagementPanel(); }

function renderOwnerManagementPanel() {
    const list = document.getElementById('owner-moderators-list'), cnt = document.getElementById('owner-mods-count'), logEl = document.getElementById('owner-activity-log'), mods = appStaffMeta.moderators || [];
    if (cnt) cnt.innerText = mods.length;
    if (list) list.innerHTML = !mods.length ? `<p class="text-xs text-slate-400 text-center py-2">لا يوجد مشرفون بعد.</p>` : mods.map(m => `<div class="p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex justify-between items-center gap-2"><div><strong class="text-xs">${m.name}</strong> <span class="text-[10px] px-2 py-0.5 rounded-full ${m.active !== false ? 'bg-emerald-500/20 text-emerald-700' : 'bg-red-100 text-error'}">${m.active !== false ? 'نشط' : 'موقوف'}</span><span class="text-[10px] text-slate-500 block">${m.email} • ${m.roleLabel}</span></div><div class="flex gap-1"><button onclick="toggleModeratorActive('${m.id}')" class="p-1.5 rounded-xl bg-amber-500/15 text-amber-700"><span class="material-symbols-outlined text-[16px]">${m.active !== false ? 'pause_circle' : 'play_circle'}</span></button><button onclick="deleteModerator('${m.id}')" class="p-1.5 rounded-xl bg-red-500/15 text-error"><span class="material-symbols-outlined text-[16px]">delete</span></button></div></div>`).join('');
    if (logEl) { const logs = appStaffMeta.activityLog || []; logEl.innerHTML = !logs.length ? `<p class="text-[11px] text-slate-400 text-center py-2">لا نشاطات بعد.</p>` : logs.map(l => `<div class="p-2 rounded-xl bg-slate-500/10 text-[11px] flex justify-between gap-2"><span><strong>${l.role === 'owner' ? '👑' : '🛡️'} ${l.actor}:</strong> ${l.action}</span><span class="text-[10px] text-slate-400 shrink-0">${l.time}</span></div>`).join(''); }
}

function renderAdminLists() {
    const pCont = document.getElementById('admin-pending-container'), rCont = document.getElementById('admin-reports-container'), aCont = document.getElementById('admin-approved-container');
    pCont.innerHTML = !appPendingItems.length ? `<p class="text-xs text-center text-slate-400 py-4">لا توجد طلبات معلقة حالياً ✓</p>` : appPendingItems.map(item => `<div class="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30"><div class="flex justify-between text-[10px] mb-1"><span class="font-bold text-amber-800 dark:text-amber-300">${item.tag}</span><span>${item.author}</span></div><h4 class="font-extrabold text-sm">${item.title}</h4><p class="text-xs text-slate-600 dark:text-slate-300 my-1">${item.desc}</p><div class="text-[11px] bg-white/70 dark:bg-deep-forest rounded-xl p-2 mb-2.5"><strong>التوثيق السري (للمشرفين فقط):</strong> ${item.identityProof || 'غير مرفق'}</div><div class="flex gap-2"><button onclick="adminApprovePending('${item._fbKey}')" class="flex-1 bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold">موافقة ونشر + رسالة دعم</button><button onclick="adminRejectPending('${item._fbKey}')" class="px-3 bg-red-100 text-error py-2 rounded-xl text-xs font-bold">رفض</button></div></div>`).join('');
    rCont.innerHTML = !appReports.length ? `<p class="text-xs text-center text-slate-400 py-4">لا توجد بلاغات حالياً ✓</p>` : appReports.map(r => `<div class="p-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-xs space-y-1"><div class="flex justify-between font-bold text-error"><span>🚩 ${r.reason}</span><span class="text-[10px] text-slate-400">${r.time}</span></div><p class="font-bold">على إعلان: ${r.itemTitle}</p>${r.notes ? `<p>${r.notes}</p>` : ''}<div class="flex gap-2 pt-1.5"><button onclick="adminDeleteItem('${r.itemId}'); dismissReport('${r._fbKey}');" class="flex-1 bg-error text-white py-1.5 rounded-xl text-[11px] font-bold">حذف الإعلان</button><button onclick="dismissReport('${r._fbKey}')" class="px-3 bg-slate-200 dark:bg-slate-800 py-1.5 rounded-xl text-[11px] font-bold">إغلاق البلاغ</button></div></div>`).join('');
    aCont.innerHTML = appItems.map(item => `<div class="p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/15 flex justify-between items-center gap-2"><div><span class="text-[10px] text-emerald-600 font-bold">${item.tag}</span><h5 class="font-bold text-xs">${item.title}</h5></div><div class="flex gap-1"><button onclick="openEditItemModal('${item.id}')" class="p-1.5 rounded-xl bg-amber-500/15 text-amber-700"><span class="material-symbols-outlined text-[16px]">edit</span></button><button onclick="adminDeleteItem('${item.id}')" class="p-1.5 rounded-xl bg-red-500/15 text-error"><span class="material-symbols-outlined text-[16px]">delete</span></button></div></div>`).join('');
}

async function adminApprovePending(fbKey) {
    const t = appPendingItems.find(i => i._fbKey === fbKey); if (!t) return;
    appItems.unshift({ id: t.id, category: t.category, tag: t.tag, title: t.title, location: t.location, phone: t.phone, desc: t.desc, status: 'approved', author: t.author, authorId: t.authorId || '', rating: 5.0, votes: 1, createdAt: 'تمت الموافقة الآن' });
    appPendingItems = appPendingItems.filter(i => i._fbKey !== fbKey); safeSetLocal('salkhad_v4_items', appItems);
    try { await fetch(`${FIREBASE_DB_URL}/salkhad_v4/private_pending/${fbKey}.json${authQuery()}`, { method: 'DELETE' }); } catch (e) {}
    const supportMsg = { id: 'msg-approve-' + Date.now(), ts: Date.now(), fromUserId: 'support-team', fromName: 'فريق دعم صلخد الذكي', toUserId: t.authorId || '', toName: t.author || 'مواطن', subject: `إخطار بالموافقة على منشورك: ${t.title}`, body: `مرحباً ${t.author || ''}، تمت الموافقة على منشورك (${t.title}) وأصبح الآن منشوراً لجميع أهالي صلخد. نتمنى لك كل التوفيق!`, time: 'الآن' };
    try { await fetch(`${FIREBASE_DB_URL}/salkhad_v4/messages.json`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(supportMsg) }); } catch (e) {}
    logStaffActivity(`وافق على نشر: ${t.title}`); await pushPublicDataToCloud(); updateAllViews();
    triggerDevicePushNotification(`إضافة جديدة: ${t.tag}`, `تم نشر "${t.title}" في صلخد الذكي.`);
}
async function adminRejectPending(fbKey) { appPendingItems = appPendingItems.filter(i => i._fbKey !== fbKey); try { await fetch(`${FIREBASE_DB_URL}/salkhad_v4/private_pending/${fbKey}.json${authQuery()}`, { method: 'DELETE' }); } catch (e) {} logStaffActivity('رفض طلباً معلقاً'); updateAllViews(); showToast('تم رفض الطلب', 'warning'); }
async function dismissReport(fbKey) { appReports = appReports.filter(r => r._fbKey !== fbKey); try { await fetch(`${FIREBASE_DB_URL}/salkhad_v4/reports/${fbKey}.json${authQuery()}`, { method: 'DELETE' }); } catch (e) {} updateAllViews(); showToast('تم إغلاق البلاغ ✓'); }
async function adminDeleteItem(id) { appItems = appItems.filter(i => i.id !== id); safeSetLocal('salkhad_v4_items', appItems); await pushPublicDataToCloud(); logStaffActivity('حذف إعلاناً'); updateAllViews(); showToast('تم الحذف', 'warning'); }

async function saveCityPulseAndDailyAdmin() {
    appCityPulse = { pharmacy: document.getElementById('pulse-edit-pharmacy').value.trim() || appCityPulse.pharmacy, pharmacyLoc: document.getElementById('pulse-edit-pharmacy-loc').value.trim() || appCityPulse.pharmacyLoc, transport: document.getElementById('pulse-edit-trans').value.trim() || appCityPulse.transport, transportSub: document.getElementById('pulse-edit-trans-sub').value.trim() || appCityPulse.transportSub, water: document.getElementById('pulse-edit-water').value.trim() || appCityPulse.water, waterSub: document.getElementById('pulse-edit-water-sub').value.trim() || appCityPulse.waterSub, bread: document.getElementById('daily-edit-bread').value.trim() || appCityPulse.bread, tanker: document.getElementById('daily-edit-tanker').value.trim() || appCityPulse.tanker, gas: document.getElementById('daily-edit-gas').value.trim() || appCityPulse.gas, amp: document.getElementById('daily-edit-amp').value.trim() || appCityPulse.amp, updatedAtTs: Date.now(), updatedBy: authSession ? authSession.name : 'الإدارة' };
    safeSetLocal('salkhad_v4_pulse', appCityPulse); await pushPublicDataToCloud(); logStaffActivity('حدّث نبض صلخد والأسعار'); updateAllViews();
    triggerDevicePushNotification('تحديث الخدمات اليومية بصلخد', `المناوبة: ${appCityPulse.pharmacy} | المياه: ${appCityPulse.water}`);
}
async function adminAddTransportUpdate() {
    const title = document.getElementById('admin-trans-title').value.trim(), desc = document.getElementById('admin-trans-desc').value.trim(); if (!title || !desc) { showToast('أدخل العنوان والتفاصيل', 'error'); return; }
    const tag = document.getElementById('admin-trans-type').value;
    appItems.unshift({ id: 'item-' + Date.now(), category: 'transport', tag, title, location: document.getElementById('admin-trans-location').value.trim() || 'صلخد', phone: document.getElementById('admin-trans-phone').value.trim() || 'غير محدد', desc, status: 'approved', author: authSession ? authSession.name : 'مشرف المواصلات', rating: 5.0, votes: 1, createdAt: 'الآن' });
    safeSetLocal('salkhad_v4_items', appItems); await pushPublicDataToCloud(); logStaffActivity(`أضاف تحديث مواصلات: ${title}`);
    document.getElementById('admin-trans-title').value = ''; document.getElementById('admin-trans-desc').value = ''; updateAllViews(); triggerDevicePushNotification(`تحديث ${tag}`, `${title} — ${desc}`);
}
function renderEmergencyViews() {
    const m = document.getElementById('modal-emergency-list'), o = document.getElementById('offline-emergency-list'), a = document.getElementById('admin-emergency-list');
    if (m) m.innerHTML = appEmergencyContacts.map(c => `<button onclick="copyPhoneNumber('${c.phone}','${c.title}')" class="w-full p-3 rounded-2xl ${c.highlight ? 'bg-red-500/10 text-error' : 'bg-slate-500/10'} text-right flex justify-between items-center"><div><strong class="text-xs block">${c.title}</strong><span class="text-[10px] opacity-75">${c.subtitle}</span></div><strong class="text-sm">${c.phone}</strong></button>`).join('');
    if (o) o.innerHTML = appEmergencyContacts.map(c => `<div class="bg-white/10 rounded-2xl p-3.5 flex justify-between items-center"><div><strong class="text-sm block">${c.title}</strong><span class="text-[11px] text-gray-300">${c.subtitle}</span></div><button onclick="copyPhoneNumber('${c.phone}','${c.title}')" class="bg-emerald-accent text-deep-forest px-3 py-1.5 rounded-xl font-extrabold text-xs">${c.phone}</button></div>`).join('');
    if (a) a.innerHTML = appEmergencyContacts.map(c => `<div class="p-2.5 rounded-xl bg-emerald-500/5 flex justify-between items-center text-xs"><span><strong>${c.title}</strong> (${c.phone})</span><div class="flex gap-1"><button onclick="editEmergencyContact('${c.id}')" class="text-amber-600 p-1"><span class="material-symbols-outlined text-[16px]">edit</span></button><button onclick="deleteEmergencyContact('${c.id}')" class="text-error p-1"><span class="material-symbols-outlined text-[16px]">delete</span></button></div></div>`).join('');
}
function editEmergencyContact(id) { const c = appEmergencyContacts.find(x => x.id === id); if (!c) return; document.getElementById('emg-edit-id').value = c.id; document.getElementById('emg-title').value = c.title; document.getElementById('emg-subtitle').value = c.subtitle; document.getElementById('emg-phone').value = c.phone; }
function resetEmergencyForm() { ['emg-edit-id', 'emg-title', 'emg-subtitle', 'emg-phone'].forEach(id => document.getElementById(id).value = ''); }
async function saveEmergencyContact() {
    const id = document.getElementById('emg-edit-id').value, title = document.getElementById('emg-title').value.trim(), subtitle = document.getElementById('emg-subtitle').value.trim() || 'طوارئ', phone = document.getElementById('emg-phone').value.trim(); if (!title || !phone) return;
    if (id) { const t = appEmergencyContacts.find(x => x.id === id); if (t) Object.assign(t, { title, subtitle, phone }); }
    else appEmergencyContacts.unshift({ id: 'emg-' + Date.now(), title, subtitle, phone, highlight: true });
    safeSetLocal('salkhad_v4_emg', appEmergencyContacts); await pushPublicDataToCloud(); logStaffActivity(`حدّث رقم الطوارئ: ${title}`); resetEmergencyForm(); updateAllViews(); triggerDevicePushNotification('تحديث رقم طوارئ', `${title}: ${phone}`, true);
}
async function deleteEmergencyContact(id) { appEmergencyContacts = appEmergencyContacts.filter(x => x.id !== id); safeSetLocal('salkhad_v4_emg', appEmergencyContacts); await pushPublicDataToCloud(); updateAllViews(); }
function sendAdminBroadcast() { const title = document.getElementById('broadcast-title').value.trim(), body = document.getElementById('broadcast-body').value.trim(); if (!title || !body) return; logStaffActivity(`بث إشعاراً: ${title}`); triggerDevicePushNotification(title, body, document.getElementById('broadcast-type').value === 'emergency'); document.getElementById('broadcast-title').value = ''; document.getElementById('broadcast-body').value = ''; }
function openEmergencyModal() { document.getElementById('emergency-modal').classList.remove('hidden'); document.getElementById('emergency-modal').classList.add('flex'); }
function closeEmergencyModal() { document.getElementById('emergency-modal').classList.add('hidden'); document.getElementById('emergency-modal').classList.remove('flex'); }

function renderWeatherFromObj(w) {
    document.getElementById('weather-temp-badge').innerText = `${w.temp}°C`; document.getElementById('story-weather-temp').innerText = `${w.temp}°C صلخد`;
    document.getElementById('story-weather-icon').innerText = w.icon; document.getElementById('road-weather-icon').innerText = w.icon;
    document.getElementById('road-weather-title').innerText = `طقس صلخد الحي: ${w.temp}°C (${w.cond})`; document.getElementById('road-weather-desc').innerText = w.road;
}
async function fetchRealSalkhadWeather(manual = false) {
    renderWeatherFromObj(safeGet('salkhad_v4_weather_cache', { temp: 14, cond: 'جبلي لطيف', icon: 'partly_cloudy_day', road: '✅ طقس جبلي معتدل في صلخد (1350م) — طريق صلخد - السويداء سالك.' }));
    try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=32.492&longitude=36.711&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto');
        if (!res.ok) return; const cur = (await res.json()).current; if (!cur) return;
        const temp = Math.round(cur.temperature_2m), wind = Math.round(cur.wind_speed_10m), code = cur.weather_code;
        let cond = 'صافي', icon = 'wb_sunny', road = `✅ الجو ${temp}°C والرياح ${wind} كم/س — طريق صلخد - السويداء سالك بوضوح.`;
        if (code === 2 || code === 3) { cond = 'غائم جزئياً'; icon = 'partly_cloudy_day'; }
        else if (code === 45 || code === 48) { cond = 'ضباب كثيف'; icon = 'foggy'; road = '⚠️ ضباب جبلي كثيف حالياً في صلخد، يرجى الحذر على طريق صلخد - السويداء.'; }
        else if (code >= 51 && code <= 67) { cond = 'ممطر'; icon = 'rainy'; road = '⚠️ هطول مطري وطرقات زلقة على طريق صلخد الجبلي.'; }
        else if (code >= 71) { cond = 'ثلوج وصقيع'; icon = 'ac_unit'; road = '🚨 تحذير صقيع/ثلوج في مرتفعات صلخد (1350م).'; }
        const obj = { temp, cond, icon, road }; safeSetLocal('salkhad_v4_weather_cache', obj); renderWeatherFromObj(obj);
        if (manual) showToast(`تم تحديث طقس صلخد: ${temp}°C (${cond})`);
    } catch (e) {}
}

let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; });
function dismissInstallBanner() { document.getElementById('install-app-banner').classList.add('hidden'); safeSetLocal('salkhad_install_dismissed', true); }
function openInstallGuideModal() {
    if (deferredInstallPrompt) { deferredInstallPrompt.prompt(); deferredInstallPrompt.userChoice.then(() => { deferredInstallPrompt = null; dismissInstallBanner(); }).catch(() => {}); return; }
    document.getElementById('install-guide-modal').classList.remove('hidden'); document.getElementById('install-guide-modal').classList.add('flex');
}
function closeInstallGuideModal() { document.getElementById('install-guide-modal').classList.add('hidden'); document.getElementById('install-guide-modal').classList.remove('flex'); }
function triggerNativeInstallOrClose() { closeInstallGuideModal(); dismissInstallBanner(); }

function initApp() {
    applyDarkMode(safeGet('salkhad_dark_mode', false));
    if (safeGet('salkhad_install_dismissed', false)) document.getElementById('install-app-banner').classList.add('hidden');
    currentUser = safeGet('salkhad_user_profile_v3', { id: 'user-' + Math.random().toString(36).slice(2, 9), name: 'زائر جديد', identityProof: '', bio: 'عضو في مجتمع صلخد الذكي', contact: '' });
    safeSetLocal('salkhad_user_profile_v3', currentUser);
    appItems = safeGet('salkhad_v4_items', DEFAULT_ITEMS);
    appNotifications = safeGet('salkhad_v4_notifs', DEFAULT_NOTIFICATIONS);
    appEmergencyContacts = safeGet('salkhad_v4_emg', DEFAULT_EMERGENCY);
    appCityPulse = { ...DEFAULT_PULSE, ...safeGet('salkhad_v4_pulse', DEFAULT_PULSE) };
    appMessages = safeGet('salkhad_v4_msgs', []);
    myLocalSubmissions = safeGet('salkhad_my_pending', []);
    userFavorites = safeGet('salkhad_favorites_v3', []);
    userVotedIds = safeGet('salkhad_voted_v3', []);
    devicePushEnabled = safeGet('salkhad_push_enabled', false) && (!('Notification' in window) || Notification.permission === 'granted');
    appNotifications = appNotifications.map(n => ({ ...n, read: readNotifIds.includes(n.id) })); if (appNotifications.length > 0) lastSeenNotifId = appNotifications[0].id;
    updatePushToggleUI(); updateAllViews(); fetchRealSalkhadWeather(false); registerUniqueDailyVisit(); pullPublicFromCloud(true);
    setInterval(() => pullPublicFromCloud(true), 6000);
    const CURRENT_APP_VER = '5.3';
    if (localStorage.getItem('salkhad_app_ver') !== CURRENT_APP_VER) {
        localStorage.setItem('salkhad_app_ver', CURRENT_APP_VER);
        if ('caches' in window) caches.keys().then(ks => ks.forEach(k => { if (!k.includes(CURRENT_APP_VER)) caches.delete(k); })).catch(() => {});
    }
    let swRegRef = null, swReloading = false;
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            pullPublicFromCloud(true);
            if (swRegRef) swRegRef.update().catch(() => {});
        }
    });
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
        const hadController = Boolean(navigator.serviceWorker.controller);
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (hadController && !swReloading) { swReloading = true; window.location.reload(); }
        });
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
                swRegRef = reg;
                reg.update().catch(() => {});
            }).catch(() => {});
        });
    }
}
initApp();
