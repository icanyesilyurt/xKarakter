/* ============================================================
   XORA — App Logic (static MVP, mock data)
   Supabase-ready: every data write goes through DB.* stubs
   ============================================================ */

/* ---------- safe storage (works even where localStorage is blocked) ---------- */
const Store = (() => {
  let mem = {};
  let ok = false;
  try {
    localStorage.setItem("__t", "1");
    localStorage.removeItem("__t");
    ok = true;
  } catch (e) { ok = false; }
  return {
    get(k) {
      try { return ok ? JSON.parse(localStorage.getItem(k)) : (mem[k] ?? null); }
      catch (e) { return mem[k] ?? null; }
    },
    set(k, v) {
      mem[k] = v;
      try { if (ok) localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    },
    del(k) {
      delete mem[k];
      try { if (ok) localStorage.removeItem(k); } catch (e) {}
    }
  };
})();

/* ---------- Supabase-ready data layer (stubs) ----------
   Swap these bodies for supabase-js calls later:
   e.g. supabase.from('reports').insert(report)            */
const DB = {
  saveUser(user)        { Store.set("cdna_user", user); },
  getUser()             { return Store.get("cdna_user"); },
  clearUser()           { Store.del("cdna_user"); },
  saveReport(report)    { const r = Store.get("cdna_reports") || []; r.unshift(report); Store.set("cdna_reports", r.slice(0, 50)); },
  getReports()          { return Store.get("cdna_reports") || []; },
  logSearch(handle)     { const s = Store.get("cdna_searches") || []; s.unshift({ handle, at: Date.now() }); Store.set("cdna_searches", s.slice(0, 50)); },
  logShare(handle)      { const n = (Store.get("cdna_shares") || 0) + 1; Store.set("cdna_shares", n); return n; },
  getCredits()          { return Store.get("cdna_credits") ?? 0; },
  setCredits(n)         { Store.set("cdna_credits", n); }
};


/* ---------- i18n (EN default, TR persisted) ---------- */
const I18N_KEY = "cdna_lang";
const LANGS = ["en", "tr"];
const TRANSLATIONS = {
  en: {
    brand: "XORA",
    adminBadge: "ADMIN",
    navHow: "How it works",
    navDiscover: "What you'll discover",
    navPricing: "Pricing",
    navFaq: "FAQ",
    navReport: "My Report",
    navAnalyze: "Analyze a Profile",
    navCards: "Share Cards",
    navSite: "Site",
    navDashboard: "Dashboard",
    navLogin: "Log in",
    navAdmin: "Admin",
    navLogout: "Log out",
    navContinueX: "Continue with X",
    heroEyebrow: "Profile analysis · X (Twitter)",
    heroTitle: "Discover Your <span class=\"grad-text\">XORA</span>",
    heroLede: "Your profile is not just a profile. It is a character file with receipts: content style, audience psychology, creator personality, growth potential, and a report people actually want to share.",
    heroAnalyze: "Analyze My Profile",
    heroSample: "See Sample Report",
    statReports: "Reports Generated",
    statProfiles: "Profiles Analyzed",
    statRating: "User Rating",
    howEyebrow: "How it works",
    howTitle: "From handle to identity in under a minute",
    howText: "No surveys. No 40-question quizzes. Your profile has already been talking.",
    step01: "STEP 01",
    step02: "STEP 02",
    step03: "STEP 03",
    connectTitle: "Connect your X account",
    connectText: "One tap. We read your public posting patterns: style, rhythm, tone, and the clues hiding in plain sight.",
    getTitle: "Get your XORA",
    getText: "One of 20 creator archetypes, nine scored dimensions, psychological signals, and a growth playbook built for your timeline personality.",
    shareTitle: "Share your card",
    shareText: "Download it, post it on X, start a debate... maybe keep it friendly.",
    whyEyebrow: "Why people share it",
    whyTitle: "It is not analytics. It is identity with a screenshot button.",
    whyText: "Nobody screenshots a dashboard. Everybody screenshots a mirror that politely calls them chaotic.",
    selfTitle: "Self-discovery",
    selfText: "See yourself the way the timeline sees you, sharper than any bio you have written.",
    statusTitle: "Status",
    statusText: "Your archetype is a flex. \"The Visionary, 91/100\" says more than a follower count.",
    curiosityTitle: "Curiosity",
    curiosityText: "Once you know your DNA, you need to know everyone else's. That is the game.",
    comparisonTitle: "Comparison",
    comparisonText: "Tag your group chat. Compare results. Start a tiny civil war, responsibly.",
    discoverEyebrow: "What you'll discover",
    discoverTitle: "Nine dimensions. Twenty archetypes. One suspiciously accurate you.",
    sampleEyebrow: "Sample report",
    sampleTitle: "This is what you will be posting in 60 seconds",
    sampleOpen: "Open the full sample report ->",
    pricingCtaTitle: "Your report is <span class=\"grad-text\">free.</span> Theirs isn't.",
    pricingCtaText: "Analyze yourself free, forever. Curious about a friend, rival, or that account you keep checking? Other profiles start from $3.",
    pricingCtaAnalyze: "Analyze My Profile - Free",
    pricingCtaSee: "See Pricing",
    faqEyebrow: "FAQ",
    faqTitle: "Questions, answered",
    faq1Q: "Is my report really free?",
    faq1A: "Yes. Analyzing your own profile is free forever: archetype, nine scores, and a downloadable share card. Paid plans are only for analyzing other people's profiles.",
    faq2Q: "What data do you use?",
    faq2A: "Only public profile signals: posting patterns, writing style, and engagement rhythm. We never read DMs and never post on your behalf without an explicit tap.",
    faq3Q: "How accurate are the archetypes?",
    faq3A: "XORA blends linguistic style analysis with behavioral patterns across 20 creator archetypes. It is a mirror, not a verdict, but the mirror has jokes.",
    faq4Q: "Can I analyze accounts that are not mine?",
    faq4A: "Yes, that is the paid side. Single profiles from $3, packs of 5 or 25, or unlimited monthly for power users, scouts, and brand teams.",
    faq5Q: "Will the person know I analyzed them?",
    faq5A: "No. Profile analyses are private to you unless you choose to share the card.",
    footerNote: "© 2026 XORA · MVP DEMO",
    adminFooterNote: "© 2026 XORA · ADMIN · MVP DEMO",
    dashShareTop: "Share on X",
    dashCardStudio: "Card Studio",
    dashTypeLabel: "Your XORA",
    dashNine: "Nine dimensions",
    dashShape: "DNA shape",
    dashPosting: "Posting profile",
    dashPostingStyle: "Posting style",
    dashComm: "Communication archetype",
    dashAudience: "Most likely audience",
    dashCategory: "Creator category",
    dashGrowthPattern: "Estimated growth pattern",
    dashStrengths: "Strengths",
    dashWeaknesses: "Weaknesses",
    dashPsych: "Psychological signals",
    dashGrowthOpps: "Growth opportunities",
    dashSuggestions: "Content suggestions, built for your DNA",
    dashDownload: "Download Card",
    inviteTitle: "Invite friends, decode together",
    inviteText: "Every friend who joins from your link unlocks <strong style=\"color:var(--text)\">+1 free profile analysis</strong> for you. Tag your group chat and compare archetypes.",
    copyReferral: "Copy referral link",
    leaderboard: "Leaderboard",
    mostShared: "MOST SHARED REPORTS · THIS WEEK",
    commonTypes: "MOST COMMON DNA TYPES",
    upsellTitle: "Now decode <span class=\"grad-text\">anyone.</span>",
    upsellText: "You know your DNA. What about your co-founder, rival, or that account you cannot stop reading? Deep reports on any profile, from $3.",
    upsellAnalyze: "Analyze Another Profile",
    upsellPlans: "View Plans",
    profileEyebrow: "Premium · Deep analysis",
    profileTitle: "Decode <span class=\"grad-text\">anyone's</span> XORA",
    profileText: "Enter any public X handle. Get their archetype, audience, influence score, monetization potential, and a 12-month growth prediction.",
    handleLabel: "X handle to analyze",
    handlePlaceholder: "@anyhandle",
    runDeep: "Run deep analysis",
    credits: "Credits:",
    resultLabel: "XORA ·",
    audienceAnalysis: "Audience analysis",
    audienceMatch: "Audience match",
    growthPrediction: "Growth prediction",
    premiumTitle: "This is a premium report",
    premiumText: "Unlock the full deep analysis: influence, monetization, brand compatibility, community power, trust, and growth prediction.",
    unlockFrom: "Unlock from $3",
    simulatePurchase: "Simulate purchase (demo)",
    shareThis: "Share this report on X",
    recentSearches: "Your recent profile searches",
    noSearches: "No searches yet. Curiosity starts above. ^",
    cardEyebrow: "Card Studio",
    cardTitle: "Make your DNA <span class=\"grad-text\">timeline-ready</span>",
    cardText: "Three designs, one identity. Pick a style, download as a 1080x1350 PNG, and post it with one tap.",
    designViolet: "Violet Pulse",
    designElectric: "Electric Tide",
    designMono: "Midnight Mono",
    exportNote: "EXPORTS AT 1080x1350 · OPTIMIZED FOR X TIMELINE",
    captionTitle: "Your share caption",
    copyCaption: "Copy caption",
    inviteFriends: "Invite friends",
    inviteCardText: "Each friend who runs their report from your link earns you <strong style=\"color:var(--text)\">+1 free profile analysis</strong>.",
    allDesigns: "All three designs",
    pricingEyebrow: "Pricing",
    pricingTitle: "You are free. <span class=\"grad-text\">Everyone else costs extra.</span>",
    pricingText: "Analyze yourself for free. Being nosy about other profiles is where the meter starts.",
    tierFree: "Free",
    tierSingle: "Single",
    tier5: "5-Pack",
    tier25: "25-Pack",
    tierUnlimited: "Unlimited",
    forever: "forever",
    oneProfile: "one profile",
    profiles5: "5 profiles · $2 each",
    profiles25: "25 profiles · $1.56 each",
    perMonth: "per month",
    free1: "Analyze yourself",
    free2: "1 full report",
    free3: "Share card studio",
    free4: "Basic metrics",
    single1: "1 other profile",
    single2: "Detailed deep report",
    single3: "Influence & trust scores",
    single4: "Share card",
    pack5_1: "5 profile analyses",
    pack5_2: "Detailed deep reports",
    pack5_3: "All premium scores",
    pack5_4: "Share cards for each",
    pack25_1: "25 profile analyses",
    pack25_2: "Brand compatibility",
    pack25_3: "Community power index",
    pack25_4: "Priority processing",
    unlimited1: "Unlimited analyses",
    unlimited2: "For scouts & brand teams",
    unlimited3: "Growth predictions",
    unlimited4: "Everything in 25-Pack",
    startFree: "Start free",
    analyzeOne: "Analyze one",
    get5: "Get 5-pack",
    get25: "Get 25-pack",
    goUnlimited: "Go unlimited",
    popular: "Most popular",
    pricingBottomTitle: "Not sure yet? <span class=\"grad-text\">Meet yourself first.</span>",
    pricingBottomText: "Run your own free report. Most people buy their first pack within ten minutes of seeing their own card.",
    loginTitle: "Decode your profile",
    loginSub: "Connect your X account to generate your XORA report. Free for your own profile.",
    divider: "MOCK AUTH · OAUTH-READY",
    oauthNote: "This demo simulates the X OAuth flow. The real integration plugs into the same <span class=\"mono\">Auth.login()</span> entry point.",
    yourHandle: "Your X handle",
    handleMinePlaceholder: "@yourhandle",
    authorize: "Authorize & Analyze ->",
    readonly: "Read-only access · We never post without asking",
    loading1: "Reading posting patterns...",
    adminEyebrow: "Admin panel",
    adminTitle: "Platform overview",
    adminText: "Demo data. In production these cards read from Supabase aggregates.",
    users: "Users",
    reports: "Reports",
    shares: "Shares",
    revenue: "Revenue",
    popularTypes: "Popular DNA types",
    revenueByPlan: "Revenue by plan",
    conversion: "Free -> paid conversion",
    arpb: "Avg. revenue per buyer",
    kfactor: "K-factor (shares -> signups)",
    recentProfileSearches: "Recent profile searches",
    thSearched: "Searched handle",
    thBy: "By user",
    thType: "DNA type",
    thPlan: "Plan",
    thStatus: "Status",
    pricingControls: "Pricing controls",
    singlePrice: "Single profile ($)",
    pack5Price: "5-Pack ($)",
    pack25Price: "25-Pack ($)",
    monthlyPrice: "Unlimited / mo ($)",
    savePricing: "Save pricing",
    reportTitle: "XORA Report",
    creatorType: "Creator Type",
    topTraits: "Top Traits",
    cardAudienceMatch: "Audience Match",
    growthScore: "Growth Score",
    viralPotential: "Viral Potential",
    cardLine: "I discovered my XORA.",
    discoverYours: "discover yours",
    shareText: "I discovered my XORA.",
    cardDownloadToast: "Card downloaded",
    shareToast: "Opening X to share...",
    referralCopied: "Referral link copied",
    captionCopied: "Caption copied",
    pricingSaved: "Pricing saved",
    enterHandle: "Enter a handle to analyze",
    enterOwnHandle: "Enter your X handle to continue",
    deepUnlocked: "Deep report unlocked - 1 credit used",
    demoCredit: "Demo credit added - re-running analysis",
    purchaseSimulated: "Purchase simulated",
    creditAdded: "credit added",
    creditsAdded: "credits added",
    unlimitedAdded: "unlimited added"
  },
  tr: {
    brand: "XORA",
    adminBadge: "ADMIN",
    navHow: "Nasıl çalışır",
    navDiscover: "Neyi keşfedeceksin",
    navPricing: "Fiyatlar",
    navFaq: "SSS",
    navReport: "Raporum",
    navAnalyze: "Profil Analizi",
    navCards: "Paylaşım Kartları",
    navSite: "Site",
    navDashboard: "Dashboard",
    navLogin: "Giriş",
    navAdmin: "Admin",
    navLogout: "Çıkış yap",
    navContinueX: "X ile devam et",
    heroEyebrow: "Profil analizi · X (Twitter)",
    heroTitle: "<span class=\"grad-text\">XORA</span> dosyanı aç",
    heroLede: "Profilin düz profil değil, karakter dosyası. İçerik tarzını, kitle psikolojini, karakter tipini, büyüme ihtimalini ve paylaşmalık raporunu tek ekranda gör.",
    heroAnalyze: "Profilimi Analiz Et",
    heroSample: "Örnek Raporu Gör",
    statReports: "Üretilen Rapor",
    statProfiles: "Analiz Edilen Profil",
    statRating: "Kullanıcı Puanı",
    howEyebrow: "Nasıl çalışır",
    howTitle: "Kullanıcı adından karakter dosyasına: bir dakikadan kısa",
    howText: "Anket yok. 40 soruluk test yok. Profilin zaten konuşmuş.",
    step01: "ADIM 01",
    step02: "ADIM 02",
    step03: "ADIM 03",
    connectTitle: "X hesabını bağla",
    connectText: "Tek dokunuş. Herkese açık paylaşım ritmini, tonunu, tarzını ve saklanan sinyalleri okuruz.",
    getTitle: "XORA raporunu al",
    getText: "20 karakter tipinden biri, dokuz skor, psikolojik sinyaller ve timeline kişiliğine göre büyüme reçetesi.",
    shareTitle: "Kartını paylaş",
    shareText: "Kartını indir, X'te paylaş, kavga başlatma... belki.",
    whyEyebrow: "Neden paylaşılır",
    whyTitle: "Bu analytics değil. Ekran görüntüsü alınan kimlik analizi.",
    whyText: "Kimse dashboard screenshot'ı atmaz. Herkes kendine 'biraz kaotikmişsin' diyen aynayı paylaşır.",
    selfTitle: "Kendini keşfet",
    selfText: "Timeline'ın seni nasıl gördüğünü öğren. Bio'ndan daha keskin, biraz daha acımasız.",
    statusTitle: "Statü",
    statusText: "Karakter tipin yeni flex'in. 'Vizyoner, 91/100' takipçi sayısından daha çok konuşur.",
    curiosityTitle: "Merak",
    curiosityText: "Kendi karakterini öğrenince herkesinkini merak ediyorsun. Oyun burada başlıyor.",
    comparisonTitle: "Karşılaştırma",
    comparisonText: "Grup sohbetini etiketle. Sonuçları karşılaştır. Küçük bir fikir savaşı çıkar, dozunda.",
    discoverEyebrow: "Neyi keşfedeceksin",
    discoverTitle: "Dokuz boyut. Yirmi tip. Biraz fazla doğru çıkan sen.",
    sampleEyebrow: "Örnek rapor",
    sampleTitle: "60 saniye sonra paylaşacağın şey buna benziyor",
    sampleOpen: "Tam örnek raporu aç ->",
    pricingCtaTitle: "Senin raporun <span class=\"grad-text\">ücretsiz.</span> Başkalarını merak etmek ücretli.",
    pricingCtaText: "Kendini ücretsiz analiz et. Arkadaş, rakip ya da sürekli baktığın hesabı merak ediyorsan diğer profiller $3'dan başlar.",
    pricingCtaAnalyze: "Profilimi Analiz Et - Ücretsiz",
    pricingCtaSee: "Fiyatları Gör",
    faqEyebrow: "SSS",
    faqTitle: "Sorular, cevaplar",
    faq1Q: "Raporum gerçekten ücretsiz mi?",
    faq1A: "Evet. Kendi profilini analiz etmek sonsuza kadar ücretsiz: karakter tipi, dokuz skor ve indirilebilir paylaşım kartı. Ücretli planlar sadece başkalarının profilleri için.",
    faq2Q: "Hangi verileri kullanıyorsunuz?",
    faq2A: "Sadece herkese açık profil sinyalleri: paylaşım düzeni, yazı tarzı ve etkileşim ritmi. DM okumayız, açık onayın olmadan paylaşım yapmayız.",
    faq3Q: "Karakter tipleri ne kadar doğru?",
    faq3A: "XORA, dil tarzı analiziyle davranış sinyallerini 20 içerik üretici arketipiyle eşleştirir. Hüküm değil, ayna. Ama ayna biraz dobra.",
    faq4Q: "Bana ait olmayan hesapları analiz edebilir miyim?",
    faq4A: "Evet, ücretli taraf orası. Tek profil $3, 5'li veya 25'li paketler ve yoğun kullanıcılar için sınırsız aylık plan var.",
    faq5Q: "Analiz ettiğim kişi bunu öğrenir mi?",
    faq5A: "Hayır. Profil analizleri, kartı paylaşmayı seçmediğin sürece sana özeldir.",
    footerNote: "© 2026 XORA · MVP DEMO",
    adminFooterNote: "© 2026 XORA · ADMIN · MVP DEMO",
    dashShareTop: "X'te paylaş",
    dashCardStudio: "Kart Stüdyosu",
    dashTypeLabel: "XORA tipin",
    dashNine: "Dokuz boyut",
    dashShape: "Karakter şekli",
    dashPosting: "Paylaşım profili",
    dashPostingStyle: "Paylaşım tarzı",
    dashComm: "İletişim arketipi",
    dashAudience: "En olası kitle",
    dashCategory: "Karakter kategorisi",
    dashGrowthPattern: "Tahmini büyüme deseni",
    dashStrengths: "Güçlü yanlar",
    dashWeaknesses: "Zayıf yanlar",
    dashPsych: "Psikolojik sinyaller",
    dashGrowthOpps: "Büyüme fırsatları",
    dashSuggestions: "Karakterine göre içerik önerileri",
    dashDownload: "Kartı İndir",
    inviteTitle: "Arkadaşlarını çağır, birlikte çözün",
    inviteText: "Linkinden katılan her arkadaş sana <strong style=\"color:var(--text)\">+1 ücretsiz profil analizi</strong> kazandırır. Grup sohbetini etiketle, arketipleri karşılaştır.",
    copyReferral: "Referans linkini kopyala",
    leaderboard: "Leaderboard",
    mostShared: "BU HAFTANIN EN ÇOK PAYLAŞILANLARI",
    commonTypes: "EN YAYGIN KARAKTER TİPLERİ",
    upsellTitle: "Şimdi <span class=\"grad-text\">başkalarını</span> çöz.",
    upsellText: "Kendi karakterini öğrendin. Peki ortağın, rakibin ya da okumadan duramadığın hesap? Her profil için derin rapor $3'dan başlar.",
    upsellAnalyze: "Başka Profil Analiz Et",
    upsellPlans: "Planları Gör",
    profileEyebrow: "Premium · Derin analiz",
    profileTitle: "<span class=\"grad-text\">Herhangi bir</span> X karakterini çöz",
    profileText: "Herkese açık bir X kullanıcı adı gir. Karakter tipi, kitlesi, etki skoru, para kazanma potansiyeli ve 12 aylık büyüme tahminini gör.",
    handleLabel: "Analiz edilecek X kullanıcı adı",
    handlePlaceholder: "@herhangibiri",
    runDeep: "Derin analizi çalıştır",
    credits: "Kredi:",
    resultLabel: "XORA ·",
    audienceAnalysis: "Kitle analizi",
    audienceMatch: "Kitle uyumu",
    growthPrediction: "Büyüme tahmini",
    premiumTitle: "Bu premium bir rapor",
    premiumText: "Bunu ücretsiz yapmak isterdik ama X verisi bedava akmıyor. Etki, para kazanma, marka uyumu, topluluk gücü, güven ve büyüme tahminini aç.",
    unlockFrom: "$3'dan aç",
    simulatePurchase: "Satın alma simülasyonu (demo)",
    shareThis: "Bu raporu X'te paylaş",
    recentSearches: "Son profil aramaların",
    noSearches: "Henüz arama yok. Merak yukarıda başlıyor. ^",
    cardEyebrow: "Kart Stüdyosu",
    cardTitle: "Karakter kartını <span class=\"grad-text\">timeline'a hazırla</span>",
    cardText: "Üç tasarım, tek karakter dosyası. Stil seç, 1080x1350 PNG indir, X'e at.",
    designViolet: "Violet Pulse",
    designElectric: "Electric Tide",
    designMono: "Midnight Mono",
    exportNote: "1080x1350 DIŞA AKTARIR · X TIMELINE İÇİN OPTİMİZE",
    captionTitle: "Paylaşım metnin",
    copyCaption: "Metni kopyala",
    inviteFriends: "Arkadaşlarını çağır",
    inviteCardText: "Linkinden rapor alan her arkadaş sana <strong style=\"color:var(--text)\">+1 ücretsiz profil analizi</strong> kazandırır.",
    allDesigns: "Üç tasarımın tamamı",
    pricingEyebrow: "Fiyatlar",
    pricingTitle: "Sen ücretsizsin. <span class=\"grad-text\">Herkes ekstra.</span>",
    pricingText: "Kendini ücretsiz analiz et. Başkalarını merak etmek ücretli.",
    tierFree: "Ücretsiz",
    tierSingle: "Tekil",
    tier5: "5'li Paket",
    tier25: "25'li Paket",
    tierUnlimited: "Sınırsız",
    forever: "sonsuza kadar",
    oneProfile: "tek profil",
    profiles5: "5 profil · tanesi $2",
    profiles25: "25 profil · tanesi $1.56",
    perMonth: "aylık",
    free1: "Kendini analiz et",
    free2: "1 tam rapor",
    free3: "Paylaşım kartı stüdyosu",
    free4: "Temel metrikler",
    single1: "1 başka profil",
    single2: "Detaylı derin rapor",
    single3: "Etki ve güven skorları",
    single4: "Paylaşım kartı",
    pack5_1: "5 profil analizi",
    pack5_2: "Detaylı derin raporlar",
    pack5_3: "Tüm premium skorlar",
    pack5_4: "Her biri için paylaşım kartı",
    pack25_1: "25 profil analizi",
    pack25_2: "Marka uyumu",
    pack25_3: "Topluluk gücü endeksi",
    pack25_4: "Öncelikli işleme",
    unlimited1: "Sınırsız analiz",
    unlimited2: "Scout'lar ve marka ekipleri için",
    unlimited3: "Büyüme tahminleri",
    unlimited4: "25'li paketteki her şey",
    startFree: "Ücretsiz başla",
    analyzeOne: "Birini analiz et",
    get5: "5'li paketi al",
    get25: "25'li paketi al",
    goUnlimited: "Sınırsıza geç",
    popular: "En popüler",
    pricingBottomTitle: "Kararsız mısın? <span class=\"grad-text\">Önce kendinle tanış.</span>",
    pricingBottomText: "Kendi ücretsiz raporunu al. Çoğu kişi kartını gördükten sonraki on dakika içinde ilk paketini alıyor.",
    loginTitle: "Profilini çöz",
    loginSub: "X hesabını bağla ve XORA raporunu üret. Kendi profilin ücretsiz.",
    divider: "MOCK AUTH · OAUTH'A HAZIR",
    oauthNote: "Bu demo X OAuth akışını simüle eder. Gerçek entegrasyon aynı <span class=\"mono\">Auth.login()</span> giriş noktasına bağlanır.",
    yourHandle: "X kullanıcı adın",
    handleMinePlaceholder: "@kullaniciadin",
    authorize: "Yetkilendir ve Analiz Et ->",
    readonly: "Salt okunur erişim · Sormadan asla paylaşım yapmayız",
    loading1: "Paylaşım ritmi okunuyor...",
    adminEyebrow: "Admin paneli",
    adminTitle: "Platform özeti",
    adminText: "Demo veri. Prod'da bu kartlar Supabase aggregate verilerinden okunacak.",
    users: "Kullanıcılar",
    reports: "Raporlar",
    shares: "Paylaşımlar",
    revenue: "Gelir",
    popularTypes: "Popüler karakter tipleri",
    revenueByPlan: "Plana göre gelir",
    conversion: "Ücretsiz -> ücretli dönüşüm",
    arpb: "Alıcı başına ort. gelir",
    kfactor: "K-faktörü (paylaşım -> kayıt)",
    recentProfileSearches: "Son profil aramaları",
    thSearched: "Aranan kullanıcı",
    thBy: "Kullanıcı",
    thType: "Karakter tipi",
    thPlan: "Plan",
    thStatus: "Durum",
    pricingControls: "Fiyat kontrolleri",
    singlePrice: "Tek profil ($)",
    pack5Price: "5'li Paket ($)",
    pack25Price: "25'li Paket ($)",
    monthlyPrice: "Sınırsız / ay ($)",
    savePricing: "Fiyatı kaydet",
    reportTitle: "XORA Raporu",
    creatorType: "Karakter Tipi",
    topTraits: "En Baskın Özellikler",
    cardAudienceMatch: "Kitle Uyumu",
    growthScore: "Büyüme Skoru",
    viralPotential: "Viral Potansiyel",
    cardLine: "Benim X karakterim bu çıktı.",
    discoverYours: "seninkini keşfet",
    shareText: "Benim X karakterim bu çıktı.",
    cardDownloadToast: "Kart indirildi",
    shareToast: "Paylaşmak için X açılıyor...",
    referralCopied: "Referans linki kopyalandı",
    captionCopied: "Paylaşım metni kopyalandı",
    pricingSaved: "Fiyat kaydedildi",
    enterHandle: "Analiz etmek için kullanıcı adı gir",
    enterOwnHandle: "Devam etmek için X kullanıcı adını gir",
    deepUnlocked: "Derin rapor açıldı - 1 kredi kullanıldı",
    demoCredit: "Demo kredi eklendi - analiz tekrar çalışıyor",
    purchaseSimulated: "Satın alma simüle edildi",
    creditAdded: "kredi eklendi",
    creditsAdded: "kredi eklendi",
    unlimitedAdded: "sınırsız eklendi"
  }
};

/* ---------- XORA product language overrides ---------- */
Object.assign(TRANSLATIONS.en, {
  brand: "XORA",
  navHow: "X Mirror",
  navDiscover: "X Stalk",
  navPricing: "Credits",
  navFaq: "Trust",
  navReport: "My Card",
  navAnalyze: "X Stalk",
  navCards: "Card Studio",
  navDashboard: "My Card",
  navContinueX: "Continue with X",
  heroEyebrow: "X identity cards · powered by XORA",
  heroTitle: "Ever wondered who you are on X?",
  heroLede: "XORA reads your posts and turns your X identity into a shareable character card.",
  heroAnalyze: "Reveal my card",
  heroSample: "See a sample card",
  statReports: "Cards revealed",
  statProfiles: "Profiles peeked at",
  statRating: "Too honest rating",
  mirrorTitle: "X Mirror",
  mirrorText: "Reveal your own X character. Free, fast, and slightly too honest.",
  stalkTitle: "X Stalk",
  stalkText: "Analyze another public account when curiosity wins. Uses Curiosity Credits.",
  matchTitle: "X Match",
  matchText: "Compare two handles and see if the timeline chemistry is real or just noise.",
  mirrorCta: "Reveal my card",
  stalkCta: "Stalk a profile",
  matchCta: "Test compatibility",
  ethicsTitle: "Tiny reality check",
  ethicsText: "This is not a clinical or psychological diagnosis. It is a playful content-style analysis based on public posts.",
  xoraAside: "XORA can be a little too honest.",
  reportTitle: "X Identity Card",
  creatorType: "Character Type",
  cardAudienceMatch: "Audience Match",
  growthScore: "Growth Score",
  viralPotential: "Viral Potential",
  cardLine: "I discovered my X identity.",
  shareText: "I discovered my X identity.",
  discoverYours: "reveal yours",
  dashDownload: "Download card",
  dashShareTop: "Share on X",
  dashCardStudio: "Card Studio",
  dashTypeLabel: "XORA says you are",
  dashNine: "Card scores",
  dashShape: "Signal shape",
  dashPosting: "Profile notes",
  credits: "Curiosity Credits:",
  curiosityCredits: "Curiosity Credits",
  lastCard: "Latest card",
  history: "Past analyses",
  characterHistory: "Character history",
  reanalyzeDate: "Next re-analysis",
  shareImageNote: "X does not attach the image automatically. Download your card and attach it to the post.",
  profileEyebrow: "X Stalk · paid curiosity",
  profileTitle: "Stalk a public X profile",
  profileText: "Drop a public handle. XORA will make a character read, then ask for a credit before the juicy bits.",
  handleLabel: "X handle",
  runDeep: "Stalk a profile",
  matchEyebrow: "X Match",
  matchTitlePage: "Test two X identities",
  matchTextPage: "Two handles. One compatibility score. Probably one group chat argument.",
  firstHandle: "First X handle",
  secondHandle: "Second X handle",
  runMatch: "Test compatibility",
  matchResultTitle: "Compatibility read",
  premiumTitle: "This uses Curiosity Credits",
  premiumText: "We would make this free, but X data does not arrive with tea. Unlock the full read with credits.",
  unlockFrom: "Get credits from $3",
  recentSearches: "Recent curiosity",
  noSearches: "No peeking yet. Curiosity starts above.",
  cardEyebrow: "X Identity Card",
  cardTitle: "Make your card ready for the timeline",
  cardText: "Pick a style, download the 1080x1350 card, then add it to your X post.",
  copyCaption: "Copy caption",
  pricingEyebrow: "Curiosity Credits",
  pricingTitle: "Your card is free. <span class=\"grad-text\">Curiosity costs.</span>",
  pricingText: "Reveal yourself for free. X Stalk and X Match use Curiosity Credits.",
  pricingBottomTitle: "Start with the mirror.",
  pricingBottomText: "Your own X identity card is free. Then decide who else deserves XORA's honesty.",
  pricingCtaAnalyze: "Reveal my card",
  startFree: "Reveal my card",
  analyzeOne: "Stalk a profile",
  get5: "Get 5 credits",
  get25: "Get 25 credits",
  goUnlimited: "Go unlimited",
  loginTitle: "Let XORA read your X self",
  loginSub: "Connect with X in this demo flow and reveal your shareable X identity card.",
  authorize: "Reveal my card",
  footerNote: "© 2026 XORA · STATIC MVP",
  adminFooterNote: "© 2026 XORA · ADMIN · STATIC MVP"
});
Object.assign(TRANSLATIONS.tr, {
  brand: "XORA",
  navHow: "X Mirror",
  navDiscover: "X Stalk",
  navPricing: "Krediler",
  navFaq: "Güven",
  navReport: "Kartım",
  navAnalyze: "X Stalk",
  navCards: "Kart Stüdyosu",
  navDashboard: "Kartım",
  navContinueX: "X ile giriş yap",
  heroEyebrow: "X kimlik kartları · XORA okur",
  heroTitle: "X’te nasıl biri olduğunu merak ettin mi?",
  heroLede: "XORA, paylaşımlarına bakar ve X’teki karakterini çıkarır. Gerçek hayatta başka biri olabilirsin; ama X’te de bir kimliğin var.",
  heroAnalyze: "Kendi kartımı çıkar",
  heroSample: "Örnek karta bak",
  statReports: "Çıkan kart",
  statProfiles: "Merak edilen profil",
  statRating: "Fazla dürüst puanı",
  mirrorTitle: "X Mirror",
  mirrorText: "Kendi X karakterini öğren. Ücretsiz, hızlı ve bazen fazla dürüst.",
  stalkTitle: "X Stalk",
  stalkText: "Başka bir hesabı merak et. Merak Kredisi kullanır, dedikodu değil analiz yapar.",
  matchTitle: "X Match",
  matchText: "İki hesabın uyumunu test et. Timeline kimyası mı, algoritma kazası mı?",
  mirrorCta: "Kendi kartımı çıkar",
  stalkCta: "Bir hesabı merak et",
  matchCta: "Uyum testi yap",
  ethicsTitle: "Küçük gerçeklik notu",
  ethicsText: "Bu klinik/psikolojik teşhis değildir. Herkese açık paylaşımlara dayalı eğlenceli içerik tarzı analizidir.",
  xoraAside: "XORA bazen fazla dürüst olabilir.",
  reportTitle: "X Kimlik Kartı",
  creatorType: "Karakter Tipi",
  cardAudienceMatch: "Kitle Uyumu",
  growthScore: "Büyüme Skoru",
  viralPotential: "Viral Potansiyel",
  cardLine: "Benim X karakterim bu çıktı.",
  shareText: "Benim X karakterim bu çıktı.",
  discoverYours: "seninkini çıkar",
  dashDownload: "Kartımı indir",
  dashShareTop: "X’te paylaş",
  dashCardStudio: "Kart Stüdyosu",
  dashTypeLabel: "XORA’ya göre sen",
  dashNine: "Kart skorları",
  dashShape: "Sinyal şekli",
  dashPosting: "Profil notları",
  credits: "Merak Kredisi:",
  curiosityCredits: "Merak Kredileri",
  lastCard: "Son kartım",
  history: "Geçmiş analizler",
  characterHistory: "Karakter geçmişi",
  reanalyzeDate: "Tekrar analiz tarihi",
  shareImageNote: "X görseli otomatik ekletmiyor. Kartı indir, açılan X paylaşımına görseli ekle.",
  profileEyebrow: "X Stalk · ücretli merak",
  profileTitle: "Bir X hesabını merak et",
  profileText: "Herkese açık bir kullanıcı adı gir. XORA karakter okumasını yapar, detaylar için Merak Kredisi ister.",
  handleLabel: "X kullanıcı adı",
  runDeep: "Bir hesabı merak et",
  matchEyebrow: "X Match",
  matchTitlePage: "İki X kimliğini karşılaştır",
  matchTextPage: "İki kullanıcı adı. Bir uyum skoru. Muhtemelen bir grup sohbeti tartışması.",
  firstHandle: "İlk X kullanıcı adı",
  secondHandle: "İkinci X kullanıcı adı",
  runMatch: "Uyum testi yap",
  matchResultTitle: "Uyum okuması",
  premiumTitle: "Bu Merak Kredisi kullanır",
  premiumText: "Bunu ücretsiz yapmak isterdik ama X verisi bize çayla gelmiyor. Detaylı okuma için kredi kullan.",
  unlockFrom: "$3’dan kredi al",
  recentSearches: "Son merakların",
  noSearches: "Henüz kimseyi merak etmedin. Merak yukarıda başlıyor.",
  cardEyebrow: "X Kimlik Kartı",
  cardTitle: "Kartını timeline’a hazırla",
  cardText: "Stil seç, 1080x1350 kartı indir, sonra X paylaşımına ekle.",
  copyCaption: "Metni kopyala",
  pricingEyebrow: "Merak Kredileri",
  pricingTitle: "Kendi karakterin ücretsiz. <span class=\"grad-text\">Başkalarını merak etmek biraz masraflı.</span>",
  pricingText: "Kendi kartını ücretsiz çıkar. X Stalk ve X Match Merak Kredisi kullanır.",
  pricingBottomTitle: "Önce aynaya bak.",
  pricingBottomText: "Kendi X kimlik kartın ücretsiz. Sonra XORA’nın dürüstlüğünü kime yönelteceğine karar ver.",
  pricingCtaAnalyze: "Kendi kartımı çıkar",
  startFree: "Kendi kartımı çıkar",
  analyzeOne: "Bir hesabı merak et",
  get5: "5 kredi al",
  get25: "25 kredi al",
  goUnlimited: "Sınırsıza geç",
  loginTitle: "XORA X’teki seni okusun",
  loginSub: "Demo akışında X ile giriş yap ve paylaşılabilir X kimlik kartını çıkar.",
  authorize: "Kendi kartımı çıkar",
  footerNote: "© 2026 XORA · STATİK MVP",
  adminFooterNote: "© 2026 XORA · ADMIN · STATİK MVP"
});

function lang() {
  const saved = Store.get(I18N_KEY);
  return LANGS.includes(saved) ? saved : "en";
}
function t(key) {
  const l = lang();
  return (TRANSLATIONS[l] && TRANSLATIONS[l][key]) || TRANSLATIONS.en[key] || key;
}
function setLang(next) {
  if (!LANGS.includes(next)) return;
  Store.set(I18N_KEY, next);
  applyI18n();
  document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: next } }));
}
function applyI18n(scope = document) {
  const l = lang();
  document.documentElement.lang = l;
  document.title = document.title
    .replaceAll(l === "tr" ? "XORA" : "XORA", t("brand"))
    .replaceAll(l === "tr" ? "Log in" : "Giriş", l === "tr" ? "Giriş" : "Log in");
  scope.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  scope.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder)); });
  scope.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  scope.querySelectorAll("[data-i18n-title]").forEach(el => { el.setAttribute("title", t(el.dataset.i18nTitle)); });
  scope.querySelectorAll("[data-brand]").forEach(el => { el.textContent = t("brand"); });
  scope.querySelectorAll(".lang-toggle [data-lang]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === l);
    btn.setAttribute("aria-pressed", btn.dataset.lang === l ? "true" : "false");
  });
}
function langToggleHTML() {
  return '<div class="lang-toggle" role="group" aria-label="Language"><button type="button" data-lang="en" onclick="setLang(\'en\')">EN</button><button type="button" data-lang="tr" onclick="setLang(\'tr\')">TR</button></div>';
}

/* ---------- 20 XORA archetypes ---------- */
const DNA_TYPES = [
  { id:"philosopher", name:"The Philosopher", emoji:"🧠",
    desc:"You turn everyday noise into ideas people quote back at you. Your feed reads like a thinking gym — abstract, layered, and quietly addictive.",
    strengths:["Original frameworks","Depth over noise","Earned authority","Quotable one-liners"],
    weaknesses:["Can feel distant","Posts inconsistently","Avoids trends entirely"],
    audience:["Thinkers","Writers","Founders"],
    growth:"Pair one abstract idea with one concrete story each week. Your depth converts when it touches the ground." },
  { id:"builder", name:"The Builder", emoji:"🛠️",
    desc:"You document the work, not the dream. Shipping in public is your content strategy — progress screenshots, lessons, and receipts.",
    strengths:["Radical transparency","Proof over claims","Compounding trust","Practical value"],
    weaknesses:["Underestimates storytelling","Skips emotional hooks","Too humble in headlines"],
    audience:["Indie hackers","Engineers","Early adopters"],
    growth:"Add a narrative arc to your build logs. People follow the journey, not just the changelog." },
  { id:"visionary", name:"The Visionary", emoji:"🔮",
    desc:"You write from five years in the future. Big claims, bigger horizons — your audience comes to you to feel where the world is going.",
    strengths:["Bold predictions","Magnetic optimism","Trend antennae","Big-picture framing"],
    weaknesses:["Light on specifics","Can over-promise","Loses skeptics"],
    audience:["Investors","Dreamers","Operators"],
    growth:"Anchor one prediction per month to data. Accuracy receipts turn a visionary into an oracle." },
  { id:"strategist", name:"The Strategist", emoji:"♟️",
    desc:"Every post is a playbook. You break complex games — markets, growth, careers — into moves anyone can copy.",
    strengths:["Clear frameworks","High save-rate content","Tactical authority","Structured threads"],
    weaknesses:["Low personal warmth","Predictable formats","Rarely vulnerable"],
    audience:["Marketers","Operators","Ambitious professionals"],
    growth:"Share one strategy that failed. Vulnerability is the strategist's most underused tactic." },
  { id:"teacher", name:"The Teacher", emoji:"📚",
    desc:"You make hard things feel learnable. Your replies are full of 'this finally clicked for me' — the highest compliment on the internet.",
    strengths:["Crystal-clear explanations","Generous detail","Beginner empathy","Evergreen content"],
    weaknesses:["Underprices expertise","Over-explains","Avoids hot takes"],
    audience:["Students","Career-switchers","Curious minds"],
    growth:"Turn your best lessons into a flagship series. Teachers win when their curriculum has a name." },
  { id:"explorer", name:"The Explorer", emoji:"🧭",
    desc:"You go first so others don't have to. New tools, new places, new ideas — your timeline is a field report from the edge.",
    strengths:["First-mover content","Authentic curiosity","Discovery value","Broad range"],
    weaknesses:["Scattered focus","Weak niche identity","Inconsistent depth"],
    audience:["Early adopters","Creators","Trend-watchers"],
    growth:"Pick one frontier per quarter. Exploration compounds when the map has a theme." },
  { id:"entertainer", name:"The Entertainer", emoji:"🎭",
    desc:"People open your profile to feel something. Timing, absurdity, and delivery — your humor is a distribution engine.",
    strengths:["Native virality","Perfect timing","Memorable voice","High engagement"],
    weaknesses:["Hard to monetize","Trapped by the bit","Depth gets ignored"],
    audience:["Everyone scrolling","Meme accounts","Casual fans"],
    growth:"Smuggle one real insight into every ten jokes. Funny + smart is the rarest combination online." },
  { id:"storyteller", name:"The Storyteller", emoji:"📖",
    desc:"You don't post updates, you post scenes. Hooks, tension, payoff — people read your threads to the last line.",
    strengths:["Emotional pull","High completion rate","Personal brand depth","Narrative hooks"],
    weaknesses:["Slow production","Inconsistent cadence","Underuses data"],
    audience:["Readers","Creators","Brand builders"],
    growth:"Build a story bank. Capture moments daily so publishing never waits on inspiration." },
  { id:"rebel", name:"The Rebel", emoji:"⚡",
    desc:"You say what the room is thinking but won't post. Contrarian, sharp, allergic to consensus — your takes start arguments that trend.",
    strengths:["Pattern-breaking takes","Fierce loyalty","Algorithm-friendly conflict","Fearless voice"],
    weaknesses:["Burns bridges","Attracts pile-ons","Negativity ceiling"],
    audience:["Skeptics","Independent thinkers","The quietly frustrated"],
    growth:"Follow every teardown with a blueprint. Rebels become leaders when they build, not just break." },
  { id:"connector", name:"The Connector", emoji:"🤝",
    desc:"Your superpower is the reply section. You amplify others, make introductions, and somehow know everyone worth knowing.",
    strengths:["Network gravity","Generous amplification","Community trust","Deal-flow energy"],
    weaknesses:["Own voice underdeveloped","Audience borrows, not owns","Hard to scale"],
    audience:["Founders","Community builders","Networkers"],
    growth:"Publish your own POV weekly. The best connectors are also destinations, not just bridges." },
  { id:"analyst", name:"The Analyst", emoji:"📊",
    desc:"You bring receipts. Charts, breakdowns, numbers nobody else bothered to pull — your credibility is quantitative.",
    strengths:["Data authority","Trustworthy claims","Citation-worthy posts","Calm precision"],
    weaknesses:["Dry delivery","Slow to publish","Misses emotional angles"],
    audience:["Professionals","Researchers","Decision-makers"],
    growth:"Lead with the surprising conclusion, then show the math. Insight first, methodology second." },
  { id:"contrarian", name:"The Contrarian", emoji:"🔄",
    desc:"'Actually...' is your love language. You stress-test popular ideas in public and your audience trusts you because you can't be bought by consensus.",
    strengths:["Intellectual honesty","Debate magnetism","Independent credibility","Sharp reasoning"],
    weaknesses:["Reflexive opposition","Exhausting to casual fans","Hard to predict"],
    audience:["Debaters","Analysts","Free thinkers"],
    growth:"Agree loudly once in a while. Selective contrarianism reads as judgment; constant contrarianism reads as a tic." },
  { id:"minimalist", name:"The Minimalist", emoji:"⬜",
    desc:"One line. No thread. Massive reach. You've mastered compression — saying in nine words what others need nine paragraphs for.",
    strengths:["Extreme clarity","Effortless aesthetic","High shareability","Strong taste signal"],
    weaknesses:["Depth rarely shown","Easily imitated","Low audience intimacy"],
    audience:["Designers","Writers","Taste-driven scrollers"],
    growth:"Drop one long-form piece per month. Proof of depth makes the short lines hit harder." },
  { id:"hypeman", name:"The Hype Architect", emoji:"📣",
    desc:"You make things feel like events. Launches, milestones, other people's wins — your energy is contagious and your CAPS LOCK is strategic.",
    strengths:["Launch amplification","Infectious energy","Community morale","Momentum creation"],
    weaknesses:["Credibility dilution","Everything is 'huge'","Low analytical weight"],
    audience:["Founders","Communities","Launch-day crowds"],
    growth:"Rate your hype. When you call only true 9/10s 'huge', your signal becomes a market mover." },
  { id:"craftsman", name:"The Craftsman", emoji:"🪚",
    desc:"Quality is your content strategy. Fewer posts, obsessively polished — your profile feels like a portfolio, not a feed.",
    strengths:["Exceptional quality bar","Portfolio effect","Premium positioning","Timeless content"],
    weaknesses:["Painfully slow output","Algorithm-unfriendly cadence","Perfectionism loops"],
    audience:["Professionals","Buyers","Fellow craftspeople"],
    growth:"Show the unfinished work. Process content fills the gaps between masterpieces and humanizes the polish." },
  { id:"satirist", name:"The Satirist", emoji:"🃏",
    desc:"You critique through comedy. Your parodies say more about the industry than most op-eds — and they travel ten times further.",
    strengths:["Cultural commentary","Double-layer content","Viral parody","Sharp observation"],
    weaknesses:["Misread by half the room","Pigeonholed as 'just jokes'","Risky targets"],
    audience:["Insiders","Media-literate scrollers","Industry veterans"],
    growth:"Occasionally break character to write straight analysis. The contrast multiplies your authority." },
  { id:"mentor", name:"The Mentor", emoji:"🌱",
    desc:"You write to who you were five years ago. Career advice, hard-won lessons, encouragement with edges — people screenshot your posts for later.",
    strengths:["High save-rate wisdom","Emotional resonance","Cross-generation reach","Trusted voice"],
    weaknesses:["Advice fatigue risk","Vague without stories","Platitude gravity"],
    audience:["Early-career professionals","Builders","Lurkers who need it"],
    growth:"Attach a specific failure to every lesson. Scars convert better than slogans." },
  { id:"curator", name:"The Curator", emoji:"🗂️",
    desc:"You read everything so your audience doesn't have to. Your links, lists, and finds are a taste-filter people genuinely rely on.",
    strengths:["Taste authority","Consistent value","Low-effort high-trust format","Discovery engine"],
    weaknesses:["Original voice hidden","Dependent on others' work","Commodity risk"],
    audience:["Busy professionals","Researchers","Lifelong learners"],
    growth:"Add two sentences of your own take to every share. Curation plus commentary is a moat." },
  { id:"documentarian", name:"The Documentarian", emoji:"🎥",
    desc:"Your life is the content. Raw, chronological, unfiltered — people don't follow your topics, they follow you.",
    strengths:["Parasocial depth","Authenticity moat","Daily consistency","Compounding narrative"],
    weaknesses:["Privacy erosion","Niche-less drift","Burnout exposure"],
    audience:["Day-one fans","Fellow creators","The journey-curious"],
    growth:"Add chapters. Framing your documentation as seasons gives casual viewers an entry point." },
  { id:"provocateur", name:"The Provocateur", emoji:"🔥",
    desc:"You post the question everyone argues about for 48 hours. Engagement is your instrument and you play it deliberately.",
    strengths:["Conversation ignition","Massive reach spikes","Fearless framing","Cultural pulse"],
    weaknesses:["Trust volatility","Shallow-engagement trap","Reputation risk"],
    audience:["Debate-lovers","Quote-tweeters","The whole timeline"],
    growth:"Cash the attention into substance within 24 hours of every spike. Reach without retention is rented." }
];

/* ---------- deterministic pseudo-analysis ---------- */
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function seeded(seed) {
  let s = seed || 1;
  return () => { s = Math.imul(s ^ (s >>> 15), s | 1); s ^= s + Math.imul(s ^ (s >>> 7), s | 61); return ((s ^ (s >>> 14)) >>> 0) / 4294967296; };
}
function pct(rnd, lo, hi) { return Math.round(lo + rnd() * (hi - lo)); }
function pick(rnd, arr, n) {
  const c = [...arr], out = [];
  while (out.length < n && c.length) out.push(c.splice(Math.floor(rnd() * c.length), 1)[0]);
  return out;
}

const METRICS = ["Writing Style","Audience Trust","Leadership","Humor","Creativity","Consistency","Virality Potential","Monetization Potential","Community Building"];
const METRIC_LABELS_TR = {
  "Writing Style": "Yazı Tarzı",
  "Audience Trust": "Kitle Güveni",
  "Leadership": "Liderlik",
  "Humor": "Mizah",
  "Creativity": "Yaratıcılık",
  "Consistency": "Tutarlılık",
  "Virality Potential": "Viral Potansiyel",
  "Monetization Potential": "Gelir Potansiyeli",
  "Community Building": "Topluluk Kurma"
};
const TRAITS = ["Awareness","Curiosity","Independent Thinking","Conviction","Wit","Discipline","Empathy","Vision","Precision","Boldness","Patience","Taste"];
const POSTING_STYLES = ["Short bursts, high frequency","Long-form threads, weekly cadence","Reactive replies + original takes","Visual-first with sharp captions","Late-night idea dumps","Scheduled, ritual-like consistency"];
const PSYCH_SIGNALS = ["High openness to new ideas","Status-aware but not status-driven","Strong internal locus of control","Pattern-seeking under uncertainty","Recognition-motivated output","Mastery-driven, slow-burn ambition"];
const COMM_ARCHETYPES = ["Socratic questioner","Direct declarer","Story-first persuader","Data-backed explainer","Playful provocateur","Quiet authority"];
const GROWTH_PATTERNS = ["Slow compounding — breakout expected within 6–9 months of consistency","Spike-driven — growth arrives in viral bursts, retention is the work","Steady linear climber — reliable +8–12% monthly with current cadence","Network-effect grower — each collab multiplies baseline reach"];
const AUDIENCE_TYPES = ["Ambitious builders aged 22–35 who read more than they post","Senior operators who lurk, save, and DM","Creative generalists hunting for their next obsession","Early-career professionals looking for a map","Fellow creators studying your playbook"];
const CONTENT_SUGGESTIONS = [
  "A weekly named series — formats with names get followed, not just read",
  "One vulnerable post per month — your trust score has room your polish is hiding",
  "Turn your 3 best threads into a free guide and pin it",
  "Reply to 5 large accounts daily in your niche — borrowed reach compounds",
  "A monthly prediction post with public scoreboard",
  "Behind-the-scenes process content — your audience wants the how, not just the what"
];

function analyzeProfile(handle, deep = false) {
  const clean = handle.replace(/^@+/, "").toLowerCase().trim() || "anonymous";
  const seed = hashStr(clean);
  const rnd = seeded(seed);
  const type = DNA_TYPES[seed % DNA_TYPES.length];

  const scores = {};
  METRICS.forEach(m => { scores[m] = pct(rnd, 24, 96); });

  const report = {
    handle: "@" + clean,
    type,
    scores,
    growthScore: pct(rnd, 55, 97),
    topTraits: pick(rnd, TRAITS, 3),
    postingStyle: POSTING_STYLES[Math.floor(rnd() * POSTING_STYLES.length)],
    psychSignals: pick(rnd, PSYCH_SIGNALS, 3),
    commArchetype: COMM_ARCHETYPES[Math.floor(rnd() * COMM_ARCHETYPES.length)],
    growthPattern: GROWTH_PATTERNS[Math.floor(rnd() * GROWTH_PATTERNS.length)],
    audienceType: AUDIENCE_TYPES[Math.floor(rnd() * AUDIENCE_TYPES.length)],
    contentSuggestions: pick(rnd, CONTENT_SUGGESTIONS, 3),
    createdAt: Date.now()
  };

  if (deep) {
    report.deep = {
      influenceScore: pct(rnd, 40, 95),
      monetization: pct(rnd, 30, 92),
      brandCompat: pct(rnd, 35, 96),
      communityPower: pct(rnd, 40, 94),
      trustScore: pct(rnd, 45, 97),
      growthPrediction: "+" + pct(rnd, 12, 140) + "% followers in 12 months at current trajectory"
    };
  }
  return report;
}

/* ---------- auth (mock — swap for X OAuth later) ---------- */
const Auth = {
  login(handle) {
    const clean = (handle || "").replace(/^@+/, "").trim() || "creator" + Math.floor(Math.random() * 9999);
    const user = { handle: clean, joinedAt: Date.now() };
    DB.saveUser(user);
    return user;
  },
  user() { return DB.getUser(); },
  logout() { DB.clearUser(); window.location.href = "index.html"; },
  require() {
    const u = DB.getUser();
    if (!u) { window.location.href = "login.html"; return null; }
    return u;
  }
};

/* ---------- UI helpers ---------- */
function metricLabel(m) { return lang() === "tr" ? (METRIC_LABELS_TR[m] || m) : m; }
const TYPE_TR = {
  philosopher: ["Filozof", "Gündelik gürültüden alıntılanacak fikir çıkarıyorsun. Profilin biraz düşünce laboratuvarı, biraz gece yarısı not defteri."],
  builder: ["İnşa Eden", "Hayali değil, işi gösteriyorsun. Public build, ilerleme notları ve somut kanıtlar senin ana içerik motorun."],
  visionary: ["Vizyoner", "Beş yıl sonrasından yazıyor gibisin. Büyük iddialar, daha büyük ufuklar; insanlar sende geleceğin kokusunu arıyor."],
  strategist: ["Stratejist", "Her post bir oyun planı. Karmaşık meseleleri takipçinin kopyalayabileceği hamlelere bölüyorsun."],
  teacher: ["Öğretmen", "Zor şeyleri öğrenilebilir hale getiriyorsun. Yanıtlarında bol bol 'sonunda anladım' enerjisi var."],
  explorer: ["Kaşif", "Yeni araçlara, fikirlere ve yerlere önce sen giriyorsun. Timeline'ın kenardan gelen saha raporu gibi."],
  entertainer: ["Eğlendirici", "İnsanlar profilini bir şey hissetmek için açıyor. Zamanlama, absürtlük ve delivery senin dağıtım motorun."],
  storyteller: ["Hikayeci", "Güncelleme değil sahne yazıyorsun. Hook, gerilim, final; insanlar thread'i son satıra kadar okuyor."],
  rebel: ["İsyankar", "Odanın düşündüğü ama yazmadığı şeyi sen yazıyorsun. Keskin, aykırı ve tartışma başlatmaya fazlasıyla müsait."],
  connector: ["Bağlayıcı", "Süper gücün reply bölümü. İnsanları büyütüyor, tanıştırıyor ve herkesin tanımak istediği hesapları biliyorsun."],
  analyst: ["Analist", "Kanıtla geliyorsun. Grafikler, kırılımlar ve kimsenin uğraşmadığı sayılar güvenilirliğini kuruyor."],
  contrarian: ["Ters Köşe", "'Aslında...' senin sevgi dilin. Popüler fikirleri test ediyor, kalabalığın hızını düşürüyorsun."],
  minimalist: ["Minimalist", "Tek satır. Thread yok. Yüksek etki. Başkalarının paragraflarla anlattığını dokuz kelimeye sıkıştırıyorsun."],
  hypeman: ["Hype Mimarı", "Her şeyi etkinlik gibi hissettiriyorsun. Lansmanlar, kilometre taşları ve başkalarının başarıları sende daha parlak."],
  craftsman: ["Zanaatkar", "Kalite senin içerik stratejin. Az ama cilalı; profilin feed'den çok portfolyo gibi duruyor."],
  satirist: ["Satirist", "Eleştiriyi komediyle yapıyorsun. Parodilerin çoğu analizden daha hızlı yayılıyor."],
  mentor: ["Mentor", "Beş yıl önceki haline yazıyorsun. Kariyer tavsiyesi, kazanılmış dersler ve kenarlı köşeli cesaret verişler."],
  curator: ["Küratör", "Herkes okumak zorunda kalmasın diye sen okuyorsun. Linklerin ve listelerin güvenilen bir zevk filtresi."],
  documentarian: ["Belgeselci", "Hayatın içeriğin. Ham, kronolojik, filtresiz; insanlar konudan çok yolculuğunu takip ediyor."],
  provocateur: ["Provokatör", "48 saat tartışılacak soruyu atıyorsun. Etkileşim senin enstrümanın ve onu bilerek çalıyorsun."]
};
const DYN_TR = {
  "Original frameworks": "Özgün çerçeveler",
  "Depth over noise": "Gürültü yerine derinlik",
  "Earned authority": "Kazanılmış otorite",
  "Quotable one-liners": "Alıntılanabilir tek cümleler",
  "Can feel distant": "Mesafeli görünebilir",
  "Posts inconsistently": "Düzensiz paylaşır",
  "Avoids trends entirely": "Trendlerden fazla kaçar",
  "Thinkers": "Düşünenler",
  "Writers": "Yazarlar",
  "Founders": "Kurucular",
  "Radical transparency": "Radikal şeffaflık",
  "Proof over claims": "İddia yerine kanıt",
  "Compounding trust": "Bileşik güven",
  "Practical value": "Pratik değer",
  "Underestimates storytelling": "Hikayeyi hafife alır",
  "Skips emotional hooks": "Duygusal hook'ları atlar",
  "Too humble in headlines": "Başlıklarda fazla mütevazı",
  "Indie hackers": "Indie hacker'lar",
  "Engineers": "Mühendisler",
  "Early adopters": "Erken benimseyenler",
  "Bold predictions": "Cesur tahminler",
  "Magnetic optimism": "Manyetik iyimserlik",
  "Trend antennae": "Trend anteni",
  "Big-picture framing": "Büyük resim çerçevesi",
  "Light on specifics": "Detayda zayıf kalabilir",
  "Can over-promise": "Fazla vaat verebilir",
  "Loses skeptics": "Şüphecileri kaybedebilir",
  "Investors": "Yatırımcılar",
  "Dreamers": "Hayal kuranlar",
  "Operators": "Operatörler",
  "Clear frameworks": "Net çerçeveler",
  "High save-rate content": "Kaydedilen içerikler",
  "Tactical authority": "Taktik otorite",
  "Structured threads": "Yapılı thread'ler",
  "Low personal warmth": "Kişisel sıcaklık düşük",
  "Predictable formats": "Formüller tahmin edilebilir",
  "Rarely vulnerable": "Nadiren kırılgan görünür",
  "Marketers": "Pazarlamacılar",
  "Ambitious professionals": "Hırslı profesyoneller",
  "Crystal-clear explanations": "Kristal net açıklamalar",
  "Generous detail": "Cömert detay",
  "Beginner empathy": "Yeni başlayan empatisi",
  "Evergreen content": "Eskimeyen içerik",
  "Underprices expertise": "Uzmanlığını ucuza koyar",
  "Over-explains": "Fazla açıklar",
  "Avoids hot takes": "Sıcak take'lerden kaçar",
  "Students": "Öğrenciler",
  "Career-switchers": "Kariyer değiştirenler",
  "Curious minds": "Meraklı zihinler",
  "First-mover content": "İlk giren içeriği",
  "Authentic curiosity": "Sahici merak",
  "Discovery value": "Keşif değeri",
  "Broad range": "Geniş menzil",
  "Scattered focus": "Dağınık odak",
  "Weak niche identity": "Niş kimliği zayıf",
  "Inconsistent depth": "Derinlik tutarsız",
  "Creators": "Üreticiler",
  "Trend-watchers": "Trend takipçileri",
  "Native virality": "Doğal virallik",
  "Perfect timing": "Kusursuz zamanlama",
  "Memorable voice": "Akılda kalan ses",
  "High engagement": "Yüksek etkileşim",
  "Hard to monetize": "Paraya çevirmesi zor",
  "Trapped by the bit": "Şakanın içinde sıkışabilir",
  "Depth gets ignored": "Derinlik gözden kaçabilir",
  "Everyone scrolling": "Scroll yapan herkes",
  "Meme accounts": "Meme hesapları",
  "Casual fans": "Rahat takipçiler",
  "Emotional pull": "Duygusal çekim",
  "High completion rate": "Yüksek bitirme oranı",
  "Personal brand depth": "Kişisel marka derinliği",
  "Narrative hooks": "Anlatı hook'ları",
  "Slow production": "Yavaş üretim",
  "Inconsistent cadence": "Ritim tutarsız",
  "Underuses data": "Veriyi az kullanır",
  "Readers": "Okurlar",
  "Brand builders": "Marka kuranlar",
  "Pattern-breaking takes": "Kalıp kıran take'ler",
  "Fierce loyalty": "Sert sadakat",
  "Algorithm-friendly conflict": "Algoritma dostu tartışma",
  "Fearless voice": "Korkusuz ses",
  "Burns bridges": "Köprü yakabilir",
  "Attracts pile-ons": "Toplu tepki çekebilir",
  "Negativity ceiling": "Negatiflik tavanı",
  "Skeptics": "Şüpheciler",
  "Independent thinkers": "Bağımsız düşünenler",
  "The quietly frustrated": "Sessizce sinirlenenler",
  "Network gravity": "Ağ çekimi",
  "Generous amplification": "Cömert büyütme",
  "Community trust": "Topluluk güveni",
  "Deal-flow energy": "Fırsat akışı enerjisi",
  "Own voice underdeveloped": "Kendi sesi az gelişmiş",
  "Audience borrows, not owns": "Kitleyi ödünç alır",
  "Hard to scale": "Ölçeklemesi zor",
  "Community builders": "Topluluk kurucuları",
  "Networkers": "Network insanları",
  "Data authority": "Veri otoritesi",
  "Trustworthy claims": "Güvenilir iddialar",
  "Citation-worthy posts": "Alıntılanacak postlar",
  "Calm precision": "Sakin kesinlik",
  "Dry delivery": "Kuru anlatım",
  "Slow to publish": "Yavaş yayınlar",
  "Misses emotional angles": "Duygusal açıyı kaçırır",
  "Professionals": "Profesyoneller",
  "Researchers": "Araştırmacılar",
  "Decision-makers": "Karar vericiler",
  "Awareness": "Farkındalık",
  "Curiosity": "Merak",
  "Independent Thinking": "Bağımsız Düşünme",
  "Conviction": "İnanç",
  "Wit": "Zeka",
  "Discipline": "Disiplin",
  "Empathy": "Empati",
  "Vision": "Vizyon",
  "Precision": "Kesinlik",
  "Boldness": "Cesaret",
  "Patience": "Sabır",
  "Taste": "Zevk",
  "Short bursts, high frequency": "Kısa patlamalar, yüksek frekans",
  "Long-form threads, weekly cadence": "Uzun thread'ler, haftalık ritim",
  "Reactive replies + original takes": "Reaktif yanıtlar + özgün take'ler",
  "Visual-first with sharp captions": "Görsel odaklı, keskin caption'lar",
  "Late-night idea dumps": "Gece fikir dökümleri",
  "Scheduled, ritual-like consistency": "Planlı, ritüel gibi tutarlılık",
  "High openness to new ideas": "Yeni fikirlere yüksek açıklık",
  "Status-aware but not status-driven": "Statü farkındalığı var, statü bağımlılığı yok",
  "Strong internal locus of control": "Güçlü iç kontrol odağı",
  "Pattern-seeking under uncertainty": "Belirsizlikte kalıp arama",
  "Recognition-motivated output": "Tanınma motivasyonlu üretim",
  "Mastery-driven, slow-burn ambition": "Ustalık odaklı, yavaş yanan hırs",
  "Socratic questioner": "Sokratik soru soran",
  "Direct declarer": "Doğrudan ilan eden",
  "Story-first persuader": "Hikaye önce ikna eden",
  "Data-backed explainer": "Veri destekli açıklayıcı",
  "Playful provocateur": "Oyuncu provokatör",
  "Quiet authority": "Sessiz otorite"
};
function dyn(v) { return lang() === "tr" ? (DYN_TR[v] || v) : v; }
function dynList(items) { return items.map(dyn); }
function typeName(type) { return lang() === "tr" ? ((TYPE_TR[type.id] && TYPE_TR[type.id][0]) || type.name) : type.name; }
function typeDesc(type) { return lang() === "tr" ? ((TYPE_TR[type.id] && TYPE_TR[type.id][1]) || type.desc) : type.desc; }
function typeAudience(type) { return dynList(type.audience); }
function typeStrengths(type) { return dynList(type.strengths); }
function typeWeaknesses(type) { return dynList(type.weaknesses); }
function typeGrowth(type) {
  if (lang() !== "tr") return type.growth;
  return "Bir soyut fikri somut bir hikayeyle eşleştir. Derinlik, timeline'a dokunduğunda büyür.";
}
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 2600);
}

function siteUrl() {
  const base = window.location.href.split(/[?#]/)[0].replace(/[^/]*$/, "");
  return base || "https://xora.app/";
}
function cardScores(report) {
  const keys = ["Writing Style", "Humor", "Creativity", "Audience Trust", "Virality Potential"];
  return keys.map(key => [metricLabel(key), report.scores[key]]);
}
function cardComment(report) {
  if (lang() === "tr") return "XORA okudu: " + typeName(report.type) + " enerjin timeline'da saklanamıyor.";
  return "XORA read: your " + typeName(report.type) + " energy is hard to hide on the timeline.";
}
function avatarLetters(report) {
  return report.handle.replace("@", "").slice(0, 2).toUpperCase() || "XO";
}
function shareOnX(report) {
  DB.logShare(report.handle);
  const text = `${t("shareText")}\n\n${report.handle} -> ${typeName(report.type)} ${report.type.emoji}\n${t("viralPotential")}: ${report.scores["Virality Potential"]}/100\n\n${t("discoverYours")}:`;
  window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(siteUrl()), "_blank");
  toast(t("shareToast"));
}

function copyReferral(handle) {
  const link = siteUrl() + "?ref=" + handle.replace("@", "");
  const done = () => toast(t("referralCopied"));
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(done).catch(() => { prompt("Copy your referral link:", link); });
  } else { prompt("Copy your referral link:", link); }
}

/* scroll reveal */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach(e => io.observe(e));
}

/* animate score bars */
function animateBars(scope = document) {
  scope.querySelectorAll(".score-bar .fill").forEach(f => {
    const w = f.dataset.w || "0";
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.width = w + "%"; }));
  });
}

/* radar chart (canvas) */
function drawRadar(canvas, labels, values) {
  const dpr = window.devicePixelRatio || 1;
  const size = Math.min(canvas.parentElement.clientWidth, 420);
  canvas.width = size * dpr; canvas.height = size * dpr;
  canvas.style.width = size + "px"; canvas.style.height = size + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const cx = size / 2, cy = size / 2, R = size / 2 - 52, n = labels.length;
  const angle = i => (Math.PI * 2 * i) / n - Math.PI / 2;

  // grid
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  for (let ring = 1; ring <= 4; ring++) {
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = angle(i % n), r = (R * ring) / 4;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < n; i++) {
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle(i)) * R, cy + Math.sin(angle(i)) * R);
    ctx.stroke();
  }
  // shape
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "rgba(124,58,237,0.55)");
  grad.addColorStop(1, "rgba(56,189,248,0.45)");
  ctx.beginPath();
  values.forEach((v, i) => {
    const r = (R * v) / 100, a = angle(i);
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();
  ctx.strokeStyle = "rgba(192,132,252,0.9)"; ctx.lineWidth = 2; ctx.stroke();
  // labels
  ctx.fillStyle = "rgba(168,159,192,1)";
  ctx.font = "10px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  labels.forEach((l, i) => {
    const a = angle(i);
    const x = cx + Math.cos(a) * (R + 28), y = cy + Math.sin(a) * (R + 28);
    ctx.fillText(l.toUpperCase(), x, y + 3);
  });
}

/* ---------- share card canvas renderer (download as PNG) ---------- */
function renderCardPNG(report, variant = "violet") {
  const W = 1080, H = 1350;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  const palettes = {
    violet:   { bg: "#11140b", panel: "#f5ff3d", accent: "#7dd3fc", ink: "#f8fafc", dark: "#060706" },
    electric: { bg: "#071316", panel: "#7dd3fc", accent: "#f8ff62", ink: "#f8fafc", dark: "#061014" },
    mono:     { bg: "#0b0b0b", panel: "#f8fafc", accent: "#bef264", ink: "#f8fafc", dark: "#050505" }
  };
  const p = palettes[variant] || palettes.violet;
  ctx.fillStyle = p.bg; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(860, 150, 20, 860, 150, 520);
  glow.addColorStop(0, p.panel + "cc"); glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  roundRect(ctx, 54, 54, W - 108, H - 108, 42); ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = p.panel; ctx.font = "700 38px 'JetBrains Mono', monospace"; ctx.fillText(t("reportTitle").toUpperCase(), 96, 150);
  ctx.fillStyle = "rgba(255,255,255,0.72)"; ctx.font = "34px 'JetBrains Mono', monospace"; ctx.fillText(report.handle, 96, 220);
  roundRect(ctx, 96, 270, 220, 220, 44); ctx.fillStyle = p.panel; ctx.fill();
  ctx.fillStyle = p.dark; ctx.font = "700 82px 'Space Grotesk', sans-serif"; ctx.textAlign = "center"; ctx.fillText(avatarLetters(report), 206, 405); ctx.textAlign = "left";
  ctx.fillStyle = "#fff"; ctx.font = "700 88px 'Space Grotesk', sans-serif"; wrapText(ctx, typeName(report.type).toUpperCase(), 350, 330, 600, 92);
  ctx.fillStyle = "rgba(255,255,255,0.74)"; ctx.font = "28px 'Inter', sans-serif"; wrapText(ctx, cardComment(report), 350, 530, 590, 38);
  let y = 650;
  cardScores(report).forEach(([label, val]) => {
    ctx.fillStyle = "rgba(255,255,255,0.72)"; ctx.font = "24px 'JetBrains Mono', monospace"; ctx.fillText(label.toUpperCase(), 96, y);
    ctx.fillStyle = "#fff"; ctx.font = "700 34px 'Space Grotesk', sans-serif"; ctx.fillText(String(val), 830, y);
    ctx.fillStyle = "rgba(255,255,255,0.12)"; roundRect(ctx, 96, y + 18, 820, 18, 9); ctx.fill();
    ctx.fillStyle = p.panel; roundRect(ctx, 96, y + 18, Math.max(18, 820 * val / 100), 18, 9); ctx.fill();
    y += 88;
  });
  ctx.fillStyle = p.accent; ctx.font = "700 28px 'JetBrains Mono', monospace"; ctx.fillText(t("topTraits").toUpperCase(), 96, 1112);
  drawChips(ctx, dynList(report.topTraits), 96, 1142, p.panel);
  ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.font = "24px 'JetBrains Mono', monospace"; ctx.fillText(t("cardLine"), 96, 1268);
  return c.toDataURL("image/png");
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(" ");
  let line = "", yy = y;
  words.forEach(w => {
    const t = line ? line + " " + w : w;
    if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += lh; }
    else line = t;
  });
  ctx.fillText(line, x, yy);
}
function drawChips(ctx, items, x, y, color) {
  let cx = x;
  items.forEach(t => {
    ctx.font = "30px 'Inter', sans-serif";
    const w = ctx.measureText(t).width + 56;
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    roundRect(ctx, cx, y, w, 66, 33);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillText(t, cx + 28, y + 45);
    cx += w + 18;
  });
}
function downloadCard(report, variant) {
  const url = renderCardPNG(report, variant);
  const a = document.createElement("a");
  a.href = url;
  a.download = "xora-" + report.handle.replace("@", "") + "-" + variant + ".png";
  document.body.appendChild(a); a.click(); a.remove();
  toast(t("cardDownloadToast"));
}

/* ---------- shared nav auth state ---------- */
function hydrateNav() {
  const slot = document.getElementById("nav-auth");
  if (!slot) return;
  const u = Auth.user();
  if (u) {
    slot.innerHTML = '<a href="dashboard.html" class="btn btn-ghost btn-sm" data-i18n="navDashboard">Dashboard</a> <button class="btn btn-primary btn-sm" onclick="Auth.logout()" data-i18n="navLogout">Log out</button>' + langToggleHTML();
  } else {
    slot.innerHTML = '<a href="login.html" class="btn btn-primary btn-sm" data-i18n="navContinueX">Continue with X</a>' + langToggleHTML();
  }
  applyI18n(slot);
}

/* render a DOM share card into a container */
function cardHTML(report, variant = "") {
  return `
  <div class="dna-card ${variant}">
    <div class="card-topline"><span>${t("reportTitle")}</span><strong>XORA</strong></div>
    <div class="card-hero-row">
      <div class="card-avatar">${avatarLetters(report)}</div>
      <div>
        <div class="card-user">${report.handle}</div>
        <div class="card-sec">${t("creatorType")}</div>
        <div class="card-type">${typeName(report.type)}</div>
      </div>
    </div>
    <div class="mini-score-grid">
      ${cardScores(report).map(([label, value]) => `<div class="mini-score"><span>${label}</span><strong>${value}</strong></div>`).join("")}
    </div>
    <div class="card-sec">${t("topTraits")}</div>
    <div class="chiprow">${dynList(report.topTraits).map(trait => `<span class="chip">${trait}</span>`).join("")}</div>
    <div class="card-sec">${t("cardAudienceMatch")}</div>
    <div class="chiprow">${typeAudience(report.type).map(aud => `<span class="chip blue">${aud}</span>`).join("")}</div>
    <div class="card-callout"><span>${t("viralPotential")}</span><strong>${report.scores["Virality Potential"]}/100</strong></div>
    <p class="card-comment">${cardComment(report)}</p>
    <div class="card-foot">${t("cardLine")}</div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => { hydrateNav(); applyI18n(); initReveal(); });
