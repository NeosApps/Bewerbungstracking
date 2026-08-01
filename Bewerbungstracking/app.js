(() => {
  "use strict";
  const CFG = window.BEWERBUNGSTRACKING_CONFIG || {},
    ADMIN = String(
      CFG.ADMIN_EMAIL || "jeremyleungfotos@gmail.com",
    ).toLowerCase();
  const LOCAL_KEY = "bt_database_v1",
    SESSION_KEY = "bt_session_v1",
    FILE_DB = "bt_files_v1",
    RETIRED_ACCOUNT_ID = "demo-jeremy";
  const TYPES = [
    {
      key: "coverLetter",
      label: "Bewerbungsschreiben",
      hint: "Text einfügen oder Datei hochladen",
    },
    { key: "cv", label: "Lebenslauf", hint: "Aktuellen Lebenslauf zuordnen" },
    {
      key: "certificates",
      label: "Zeugnisse",
      hint: "Schulzeugnisse hinterlegen",
    },
    {
      key: "stellwerk",
      label: "Stellwerk",
      hint: "Stellwerk-Auswertung hinterlegen",
    },
    {
      key: "multicheck",
      label: "Multicheck",
      hint: "Multicheck-Auswertung hinterlegen",
    },
    {
      key: "trialReports",
      label: "Schnupperberichte",
      hint: "Schnupperberichte hinterlegen",
    },
  ];
  const ACCENTS = [
    { name: "Orange", value: "#f97316", rgb: "249,115,22", dark: "#c2410c" },
    { name: "Blau", value: "#2563eb", rgb: "37,99,235", dark: "#1d4ed8" },
    { name: "Violett", value: "#7c3aed", rgb: "124,58,237", dark: "#6d28d9" },
    { name: "Grün", value: "#168f63", rgb: "22,143,99", dark: "#0f7650" },
    { name: "Rot", value: "#dc3f4c", rgb: "220,63,76", dark: "#b92f3b" },
    { name: "Petrol", value: "#087f8c", rgb: "8,127,140", dark: "#066672" },
  ];
  const CARD_COLORS = [
    { name: "Orange", value: "#f97316" },
    { name: "Blau", value: "#2563eb" },
    { name: "Violett", value: "#7c3aed" },
    { name: "Pink", value: "#db2777" },
    { name: "Rot", value: "#dc3f4c" },
    { name: "Gelb", value: "#d99a16" },
    { name: "Grün", value: "#168f63" },
    { name: "Petrol", value: "#087f8c" },
  ];
  const DEFAULT_CARD_COLOR = CARD_COLORS[0].value;
  const ADMIN_CATEGORY = {
      id: "platform",
      name: "Informatik · Plattformentwicklung",
    },
    GENERAL_CATEGORY = { id: "general", name: "Allgemein" };
  const SEEDS = [
    [
      "KSW",
      "2026-08-01",
      "https://www.ksw.ch/jobs-karriere/ausbildung/lehrstellen/informatikerin-informatiker-efz/",
      true,
    ],
    [
      "Bison Schweiz AG",
      "2026-08-01",
      "https://www.bison-group.com/karriere/ausbildung-bison/informatiker-plattformentwicklung/#keine-lehrstelle-informatiker-in-plattformentwicklung",
      true,
    ],
    [
      "SWICA",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=de96af36-3373-4c14-ad41-051aaed10256&start_year=2027",
      true,
    ],
    [
      "record Group",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=e806f810-7be0-4252-85e1-94e93d68a6ce&start_year=2027",
      true,
    ],
    [
      "neobix AG",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=c7d9b5e6-4118-4b37-86df-a64cd4281787&start_year=2027",
      false,
    ],
    [
      "MS Direct AG",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=39bd43ea-bcba-4155-8564-0eca3bdd509c&start_year=2027",
      true,
    ],
    [
      "Zürcher Kantonalbank",
      "2026-07-20",
      "https://junior.gateway.one/de/p/zuercher-kantonalbank/ProfessionByApr/463734",
      false,
    ],
    [
      "Siemens Schweiz AG",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=2772c25f-a4a7-4845-9521-c4e95cf7481c&start_year=2027",
      false,
    ],
    ["Inventx AG", "", "", true],
    [
      "UMB AG",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=41bc89ac-192f-4f3c-bcbf-1798e0222968&start_year=2027",
      false,
    ],
    ["Kanton Zürich Finanzdirektion", "2026-08-01", "", false],
    [
      "RIZ AG",
      "2026-12-15",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=0c72f3c4-faf7-4f16-a9d1-10043884762c&start_year=2027",
      false,
    ],
    [
      "UBS",
      "2026-07-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=9b1c0146-552c-4247-b29c-c8f410737d42&start_year=2027",
      true,
    ],
    [
      "Profond",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=064d0e6e-9c82-4f02-a06b-88bf72410773&start_year=2027",
      true,
    ],
    [
      "Voicepoint AG",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=4b72ed0f-b25a-484b-891f-0da0cc03beb2&start_year=2027",
      true,
    ],
    [
      "Schweizerische Nationalbank SNB",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=4290c707-bb5f-4fe6-827f-98e3c7d7e3cf&start_year=2027",
      true,
    ],
    [
      "Axxeva Services AG",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=d5dea786-6c18-48d8-bfda-c43712b4cad5&start_year=2027",
      true,
    ],
    [
      "Vontobel",
      "2026-07-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=89fe6cee-118c-4e49-92fc-d10f2231628c&start_year=2027",
      false,
    ],
    [
      "ESPAS",
      "2026-08-01",
      "https://www.yousty.ch/de-CH/bewerbungen/neu?apprenticeship_id=11dc5355-0230-4ef0-afb0-0fdd6e95ccc2",
      true,
    ],
    ["zurichnetgroup", "2026-07-01", "", null],
  ];
  const S = {
    mode: "login",
    view: "dashboard",
    search: "",
    filter: "all",
    sort: "availableAsc",
    session: null,
    profile: null,
    data: null,
    selected: null,
    textOpen: false,
    messages: [],
    activeMessage: null,
    users: [],
    cloud: false,
    pendingImage: "",
    pendingCategoryApp: null,
  };
  const $ = (q, r = document) => r.querySelector(q),
    $$ = (q, r = document) => [...r.querySelectorAll(q)],
    id = () =>
      crypto.randomUUID?.() ||
      `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    iso = () => new Date().toISOString();
  const esc = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  const admin = (e) => String(e || "").toLowerCase() === ADMIN;
  function url(v) {
    try {
      const u = new URL(v);
      return ["http:", "https:"].includes(u.protocol) ? u.href : "";
    } catch {
      return "";
    }
  }
  function safeCardColor(v) {
    const value = String(v || "").trim();
    return /^#[0-9a-f]{6}$/i.test(value)
      ? value.toLowerCase()
      : DEFAULT_CARD_COLOR;
  }
  function initials(n) {
    const p = String(n || "Nutzer")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return (
      p.length > 1 ? p[0][0] + p.at(-1)[0] : p[0]?.slice(0, 2) || "BT"
    ).toUpperCase();
  }
  function date(v) {
    if (!v) return "Kein Datum";
    const d = new Date(v + "T12:00:00");
    return isNaN(d)
      ? "Kein Datum"
      : new Intl.DateTimeFormat("de-CH", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }).format(d);
  }
  function datetime(v) {
    return v
      ? new Intl.DateTimeFormat("de-CH", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date(v))
      : "";
  }
  function bytes(n) {
    return n < 1024
      ? `${n} B`
      : n < 1048576
        ? `${Math.round(n / 1024)} KB`
        : `${(n / 1048576).toFixed(1)} MB`;
  }
  function tasks(pre = false) {
    return Object.fromEntries(
      TYPES.map((t) => [
        t.key,
        {
          completed:
            pre &&
            [
              "certificates",
              "stellwerk",
              "multicheck",
              "trialReports",
            ].includes(t.key),
          text: "",
          file: null,
          updatedAt: iso(),
        },
      ]),
    );
  }
  function seeds() {
    return SEEDS.map(([company, availableFrom, link, trialPossible]) => {
      const isYousty = String(link).includes("yousty.ch");
      return {
        id: id(),
        company,
        availableFrom,
        deadline: "",
        website: isYousty ? "" : link,
        youstyUrl: isYousty ? link : "",
        trialPossible,
        role: "Informatiker/in EFZ Plattformentwicklung",
        categoryId: ADMIN_CATEGORY.id,
        rating: 3,
        companyImage: "",
        cardColor: DEFAULT_CARD_COLOR,
        location: "",
        notes: "",
        responsibleName: "",
        responsibleRole: "",
        responsibleEmail: "",
        responsiblePhone: "",
        submitted: false,
        submittedAt: "",
        responseEmail: "",
        accepted: false,
        acceptedAt: "",
        trialCompleted: false,
        trialCompletedAt: "",
        trialDate: "",
        trialConfirmationFile: null,
        createdAt: iso(),
        updatedAt: iso(),
        tasks: tasks(true),
      };
    });
  }
  function fresh(email) {
    const isAdmin = admin(email);
    return {
      applications: isAdmin ? seeds() : [],
      categories: [
        structuredClone(isAdmin ? ADMIN_CATEGORY : GENERAL_CATEGORY),
      ],
      theme: "light",
      documents: [],
      dismissedMessageIds: [],
      createdAt: iso(),
      updatedAt: iso(),
    };
  }
  function normalize(d, email) {
    d = d && typeof d === "object" ? d : fresh(email);
    d.applications = Array.isArray(d.applications) ? d.applications : [];
    d.documents = Array.isArray(d.documents) ? d.documents : [];
    d.dismissedMessageIds = Array.isArray(d.dismissedMessageIds)
      ? d.dismissedMessageIds
      : [];
    const fallback = structuredClone(
      admin(email) ? ADMIN_CATEGORY : GENERAL_CATEGORY,
    );
    d.categories =
      Array.isArray(d.categories) && d.categories.length
        ? d.categories.map((c) => ({
            id: String(c.id || id()),
            name: String(c.name || "Allgemein").trim() || "Allgemein",
          }))
        : [fallback];
    d.theme = d.theme === "dark" ? "dark" : "light";
    const firstCategory = d.categories[0].id;
    d.applications = d.applications.map((a) => {
      const base = tasks();
      TYPES.forEach(
        (t) => (base[t.key] = { ...base[t.key], ...(a.tasks?.[t.key] || {}) }),
      );
      const legacyWebsite = a.website || "",
        legacyYousty = String(legacyWebsite).includes("yousty.ch"),
        rating = Math.max(1, Math.min(5, Number(a.rating) || 3)),
        categoryId = d.categories.some((c) => c.id === a.categoryId)
          ? a.categoryId
          : firstCategory,
        submitted = !!a.submitted,
        accepted = submitted && !!a.accepted;
      return {
        id: a.id || id(),
        company: a.company || "Unbenannte Firma",
        role: a.role || "Lehrstelle",
        categoryId,
        rating,
        companyImage: /^data:image\/(?:png|jpeg|webp);base64,/i.test(
          a.companyImage || "",
        )
          ? a.companyImage
          : "",
        cardColor: safeCardColor(a.cardColor),
        availableFrom: a.availableFrom || a.applicationDate || "",
        deadline: a.deadline || "",
        website: legacyYousty ? "" : legacyWebsite,
        youstyUrl: a.youstyUrl || (legacyYousty ? legacyWebsite : ""),
        location: a.location || "",
        notes: a.notes || "",
        responsibleName: a.responsibleName || a.contactName || "",
        responsibleRole: a.responsibleRole || a.contactRole || "",
        responsibleEmail: a.responsibleEmail || a.contactEmail || "",
        responsiblePhone: a.responsiblePhone || a.contactPhone || "",
        trialPossible: a.trialPossible ?? null,
        trialCompleted: !!a.trialCompleted,
        trialCompletedAt: a.trialCompleted
          ? a.trialCompletedAt || a.updatedAt || iso()
          : "",
        trialDate: a.trialDate || "",
        trialConfirmationFile:
          a.trialConfirmationFile && typeof a.trialConfirmationFile === "object"
            ? a.trialConfirmationFile
            : null,
        submitted,
        submittedAt: submitted ? a.submittedAt || a.updatedAt || iso() : "",
        responseEmail: a.responseEmail || "",
        accepted,
        acceptedAt: accepted ? a.acceptedAt || a.updatedAt || iso() : "",
        createdAt: a.createdAt || iso(),
        updatedAt: a.updatedAt || iso(),
        tasks: base,
      };
    });
    return d;
  }
  function db() {
    try {
      const p = JSON.parse(localStorage.getItem(LOCAL_KEY)) || {};
      return {
        accounts: p.accounts || {},
        profiles: p.profiles || {},
        states: p.states || {},
        messages: p.messages || [],
      };
    } catch {
      return { accounts: {}, profiles: {}, states: {}, messages: [] };
    }
  }
  function putDb(v) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(v));
  }
  function purgeRetiredAccount() {
    const d = db();
    let changed = false;
    Object.entries(d.accounts).forEach(([email, account]) => {
      if (account?.id === RETIRED_ACCOUNT_ID) {
        delete d.accounts[email];
        changed = true;
      }
    });
    if (d.profiles[RETIRED_ACCOUNT_ID]) {
      delete d.profiles[RETIRED_ACCOUNT_ID];
      changed = true;
    }
    if (d.states[RETIRED_ACCOUNT_ID]) {
      delete d.states[RETIRED_ACCOUNT_ID];
      changed = true;
    }
    const messages = d.messages.filter(
      (message) =>
        message.senderId !== RETIRED_ACCOUNT_ID &&
        message.recipientId !== RETIRED_ACCOUNT_ID,
    );
    if (messages.length !== d.messages.length) {
      d.messages = messages;
      changed = true;
    }
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY));
      if (session?.id === RETIRED_ACCOUNT_ID) localStorage.removeItem(SESSION_KEY);
    } catch {
      localStorage.removeItem(SESSION_KEY);
    }
    if (changed) putDb(d);
  }
  async function hash(p, s) {
    if (!crypto.subtle) return btoa(`${s}:${p}`);
    const enc = new TextEncoder(),
      key = await crypto.subtle.importKey(
        "raw",
        enc.encode(p),
        "PBKDF2",
        false,
        ["deriveBits"],
      ),
      saltBytes = new Uint8Array(s.match(/.{2}/g).map((x) => parseInt(x, 16))),
      d = await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: saltBytes,
          iterations: 120000,
          hash: "SHA-256",
        },
        key,
        256,
      );
    return [...new Uint8Array(d)]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("");
  }
  function salt() {
    const b = new Uint8Array(16);
    crypto.getRandomValues(b);
    return [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  function fileDb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(FILE_DB, 1);
      r.onupgradeneeded = () => {
        if (!r.result.objectStoreNames.contains("files"))
          r.result.createObjectStore("files");
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function filePut(k, f) {
    const d = await fileDb();
    return new Promise((res, rej) => {
      const t = d.transaction("files", "readwrite");
      t.objectStore("files").put(f, k);
      t.oncomplete = () => {
        d.close();
        res();
      };
      t.onerror = () => {
        d.close();
        rej(t.error);
      };
    });
  }
  async function fileGet(k) {
    const d = await fileDb();
    return new Promise((res, rej) => {
      const r = d.transaction("files").objectStore("files").get(k);
      r.onsuccess = () => {
        d.close();
        res(r.result);
      };
      r.onerror = () => {
        d.close();
        rej(r.error);
      };
    });
  }
  const local = {
    mode: "local",
    ensure(s, name) {
      const d = db();
      d.profiles[s.id] ??= {
        id: s.id,
        email: s.email,
        name: name || (admin(s.email) ? "Jeremy Leung" : s.email.split("@")[0]),
        avatar: "",
        accent: "#f97316",
        banned: false,
        isAdmin: admin(s.email),
        createdAt: iso(),
      };
      d.states[s.id] ??= fresh(s.email);
      putDb(d);
    },
    async restore() {
      try {
        const s = JSON.parse(localStorage.getItem(SESSION_KEY));
        if (!s?.id) return null;
        if (!db().profiles[s.id]) return null;
        return s;
      } catch {
        return null;
      }
    },
    async login(e, p) {
      e = e.trim().toLowerCase();
      const d = db(),
        a = d.accounts[e];
      if (!a || (await hash(p, a.salt)) !== a.passwordHash)
        throw Error("E-Mail oder Passwort ist nicht korrekt.");
      if (d.profiles[a.id]?.banned) throw Error("Dieses Konto wurde gesperrt.");
      const s = { id: a.id, email: e };
      localStorage.setItem(SESSION_KEY, JSON.stringify(s));
      return s;
    },
    async register(e, p, n) {
      e = e.trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(e))
        throw Error("Bitte gib eine gültige E-Mail-Adresse ein.");
      if (p.length < 6)
        throw Error("Das Passwort muss mindestens 6 Zeichen haben.");
      if (!n.trim()) throw Error("Bitte gib deinen Namen ein.");
      const d = db();
      if (d.accounts[e])
        throw Error("Für diese E-Mail besteht bereits ein Konto.");
      const user = id(),
        s = salt();
      d.accounts[e] = {
        id: user,
        email: e,
        salt: s,
        passwordHash: await hash(p, s),
        createdAt: iso(),
      };
      d.profiles[user] = {
        id: user,
        email: e,
        name: n.trim(),
        avatar: "",
        accent: "#f97316",
        banned: false,
        isAdmin: admin(e),
        createdAt: iso(),
      };
      d.states[user] = fresh(e);
      putDb(d);
      const session = { id: user, email: e };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return session;
    },
    async profile(s) {
      this.ensure(s);
      return structuredClone(db().profiles[s.id]);
    },
    async saveProfile(p) {
      const d = db();
      d.profiles[p.id] = {
        ...d.profiles[p.id],
        ...structuredClone(p),
        updatedAt: iso(),
      };
      putDb(d);
      return structuredClone(d.profiles[p.id]);
    },
    async state(s) {
      this.ensure(s);
      return structuredClone(db().states[s.id]);
    },
    async saveState(s, data) {
      const d = db();
      d.states[s.id] = structuredClone({ ...data, updatedAt: iso() });
      putDb(d);
    },
    async logout() {
      localStorage.removeItem(SESSION_KEY);
    },
    async users() {
      return Object.values(db().profiles).map((x) => structuredClone(x));
    },
    async editUser(user, v) {
      const d = db();
      if (!d.profiles[user]) throw Error("Nutzer nicht gefunden.");
      d.profiles[user] = { ...d.profiles[user], ...v, updatedAt: iso() };
      putDb(d);
    },
    async send(sender, recipient, body) {
      const d = db();
      d.messages.push({
        id: id(),
        senderId: sender,
        recipientId: recipient === "all" ? null : recipient,
        body,
        createdAt: iso(),
      });
      putDb(d);
    },
    async messages(s) {
      return db()
        .messages.filter((m) => !m.recipientId || m.recipientId === s.id)
        .map((x) => structuredClone(x));
    },
    async upload(f) {
      const k = id();
      await filePut(k, f);
      return {
        id: k,
        name: f.name,
        size: f.size,
        type: f.type,
        local: true,
        createdAt: iso(),
      };
    },
    async open(meta) {
      const f = await fileGet(meta.id);
      if (!f) throw Error("Datei wurde auf diesem Gerät nicht gefunden.");
      const u = URL.createObjectURL(f),
        a = document.createElement("a");
      a.href = u;
      a.download = meta.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(u), 30000);
    },
  };
  let adapter = local,
    supabaseClient = null;
  const cloudReady = () =>
    /^https:\/\//.test(CFG.SUPABASE_URL || "") &&
    String(CFG.SUPABASE_PUBLISHABLE_KEY || "").length > 20 &&
    window.supabase?.createClient;
  function cloud() {
    if (!supabaseClient)
      supabaseClient = window.supabase.createClient(
        CFG.SUPABASE_URL,
        CFG.SUPABASE_PUBLISHABLE_KEY,
        {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
          },
        },
      );
    const c = supabaseClient,
      err = (e) => {
        if (e) throw Error(e.message);
      };
    return {
      mode: "cloud",
      async restore() {
        const { data, error } = await c.auth.getSession();
        err(error);
        const u = data.session?.user;
        return u ? { id: u.id, email: u.email } : null;
      },
      async login(email, password) {
        const { data, error } = await c.auth.signInWithPassword({
          email,
          password,
        });
        err(error);
        return { id: data.user.id, email: data.user.email };
      },
      async register(email, password, name) {
        const { data, error } = await c.auth.signUp({
          email,
          password,
          options: { data: { name } },
        });
        err(error);
        if (!data.session)
          throw Error(
            "Konto erstellt. Bestätige zuerst die E-Mail und melde dich danach an.",
          );
        return { id: data.user.id, email: data.user.email };
      },
      async profile(s) {
        let { data, error } = await c
          .from("profiles")
          .select("*")
          .eq("id", s.id)
          .maybeSingle();
        err(error);
        if (!data) {
          const u = (await c.auth.getUser()).data.user;
          ({ data, error } = await c
            .from("profiles")
            .upsert({
              id: s.id,
              email: s.email,
              name: u?.user_metadata?.name || s.email.split("@")[0],
              accent: "#f97316",
            })
            .select()
            .single());
          err(error);
        }
        return {
          id: data.id,
          email: data.email,
          name: data.name,
          avatar: data.avatar_data || "",
          accent: data.accent || "#f97316",
          banned: data.is_banned,
          isAdmin: data.is_admin || admin(data.email),
          createdAt: data.created_at,
        };
      },
      async saveProfile(p) {
        const { data, error } = await c
          .from("profiles")
          .update({
            name: p.name,
            avatar_data: p.avatar,
            accent: p.accent,
            updated_at: iso(),
          })
          .eq("id", p.id)
          .select()
          .single();
        err(error);
        return {
          id: data.id,
          email: data.email,
          name: data.name,
          avatar: data.avatar_data || "",
          accent: data.accent,
          banned: data.is_banned,
          isAdmin: data.is_admin || admin(data.email),
          createdAt: data.created_at,
        };
      },
      async state(s) {
        const { data, error } = await c
          .from("user_state")
          .select("data")
          .eq("user_id", s.id)
          .maybeSingle();
        err(error);
        if (data) return data.data;
        const first = fresh(s.email),
          r = await c.from("user_state").insert({ user_id: s.id, data: first });
        err(r.error);
        return first;
      },
      async saveState(s, data) {
        const r = await c
          .from("user_state")
          .upsert({ user_id: s.id, data, updated_at: iso() });
        err(r.error);
      },
      async logout() {
        err((await c.auth.signOut()).error);
      },
      async users() {
        const { data, error } = await c
          .from("profiles")
          .select("*")
          .order("created_at", { ascending: false });
        err(error);
        return data.map((x) => ({
          id: x.id,
          email: x.email,
          name: x.name,
          avatar: x.avatar_data || "",
          accent: x.accent,
          banned: x.is_banned,
          isAdmin: x.is_admin || admin(x.email),
          createdAt: x.created_at,
        }));
      },
      async editUser(user, v) {
        const r = await c.rpc("admin_update_user", {
          target_user_id: user,
          new_name: v.name ?? null,
          new_banned: v.banned ?? null,
        });
        err(r.error);
      },
      async send(sender, recipient, body) {
        const r = await c.from("messages").insert({
          sender_id: sender,
          recipient_id: recipient === "all" ? null : recipient,
          body,
        });
        err(r.error);
      },
      async messages(s) {
        const { data, error } = await c
          .from("messages")
          .select("*")
          .or(`recipient_id.is.null,recipient_id.eq.${s.id}`)
          .order("created_at", { ascending: false });
        err(error);
        return data.map((x) => ({
          id: x.id,
          senderId: x.sender_id,
          recipientId: x.recipient_id,
          body: x.body,
          createdAt: x.created_at,
        }));
      },
      async upload(f, ctx = {}) {
        const clean = f.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
          path = `${S.session.id}/${ctx.universal ? "universal" : ctx.applicationId || "other"}/${Date.now()}-${clean}`,
          r = await c.storage
            .from("bewerbung-files")
            .upload(path, f, { upsert: false, contentType: f.type });
        err(r.error);
        return {
          id: id(),
          path,
          name: f.name,
          size: f.size,
          type: f.type,
          local: false,
          createdAt: iso(),
        };
      },
      async open(meta) {
        const { data, error } = await c.storage
          .from("bewerbung-files")
          .createSignedUrl(meta.path, 120);
        err(error);
        window.open(data.signedUrl, "_blank", "noopener");
      },
    };
  }
  function progress(a) {
    const done = TYPES.filter((t) => a.tasks[t.key].completed).length;
    return {
      done,
      total: TYPES.length,
      percent: Math.round((done / TYPES.length) * 100),
    };
  }
  function status(p) {
    return p === 100 ? "done" : p >= 67 ? "high" : p >= 34 ? "mid" : "low";
  }
  function categoryName(categoryId) {
    return (
      S.data?.categories.find((c) => c.id === categoryId)?.name || "Allgemein"
    );
  }
  function imageSrc(v) {
    return /^data:image\/(?:png|jpeg|webp);base64,/i.test(v || "") ? v : "";
  }
  function companyVisual(a) {
    const src = imageSrc(a.companyImage);
    return `<span class="company-icon ${src ? "has-image" : ""}">${src ? `<img src="${esc(src)}" alt="${esc(a.company)}">` : esc(companyLetters(a.company))}</span>`;
  }
  function starButtons(value, kind, appId = "") {
    return `<span class="stars" aria-label="${value} von 5 Sternen">${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="star ${n <= value ? "active" : ""}" ${kind === "card" ? `data-card-rating="${n}" data-rating-app="${appId}"` : kind === "detail" ? `data-detail-rating="${n}"` : `data-form-rating="${n}"`} aria-label="${n} ${n === 1 ? "Stern" : "Sterne"}">★</button>`).join("")}</span>`;
  }
  function timeSort(x, y, key, direction) {
    const a = x[key] || "",
      b = y[key] || "";
    if (!!a !== !!b) return a ? -1 : 1;
    return direction * a.localeCompare(b);
  }
  function applyAccent(v) {
    const a =
        ACCENTS.find(
          (x) => x.value.toLowerCase() === String(v).toLowerCase(),
        ) || ACCENTS[0],
      r = document.documentElement.style;
    r.setProperty("--accent", a.value);
    r.setProperty("--accent-rgb", a.rgb);
    r.setProperty("--accent-dark", a.dark);
    $('meta[name="theme-color"]').content =
      S.data?.theme === "dark" ? "#171917" : a.value;
  }
  function applyTheme(v) {
    const theme = v === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    if (S.data) S.data.theme = theme;
    const dark = theme === "dark",
      button = $("#themeToggleTop");
    if (button) {
      button.textContent = dark ? "☀" : "☾";
      button.title = dark
        ? "Hellen Modus einschalten"
        : "Dark Mode einschalten";
      button.setAttribute("aria-label", button.title);
    }
    $$("[data-theme]").forEach((x) =>
      x.classList.toggle("active", x.dataset.theme === theme),
    );
    $('meta[name="theme-color"]').content = dark
      ? "#171917"
      : S.profile?.accent || "#f97316";
  }
  function avatar(el, p) {
    el.innerHTML = p.avatar
      ? `<img src="${esc(p.avatar)}" alt="">`
      : esc(initials(p.name));
  }
  function saving(v) {
    const e = $("#saveState");
    e.classList.toggle("saving", v);
    e.innerHTML = v ? "<i></i>Speichern …" : "<i></i>Gespeichert";
  }
  async function persist() {
    if (!S.session) return;
    saving(true);
    try {
      S.data.updatedAt = iso();
      await adapter.saveState(S.session, S.data);
    } catch (e) {
      toast(e.message, "error");
    } finally {
      saving(false);
    }
  }
  function toast(m, t = "success") {
    const e = document.createElement("div");
    e.className = `toast ${t}`;
    e.innerHTML = `<i>${t === "error" ? "!" : "✓"}</i><span>${esc(m)}</span>`;
    $("#toasts").append(e);
    setTimeout(() => e.remove(), 3300);
  }
  function show(d) {
    if (!d || d.open) return;
    d.showModal();
    document.body.style.overflow = "hidden";
  }
  function close(d) {
    if (!d) return;
    if (d.open) d.close();
    if (d.id === "categoryDialog") S.pendingCategoryApp = null;
    document.body.style.overflow = $$("dialog[open]").length ? "hidden" : "";
  }
  function renderStats() {
    const a = S.data.applications,
      p = a.map(progress),
      ready = p.filter((x) => x.percent === 100).length,
      open = p.reduce((n, x) => n + x.total - x.done, 0),
      avg = a.length
        ? Math.round(p.reduce((n, x) => n + x.percent, 0) / a.length)
        : 0,
      dated = a
        .filter((x) => x.availableFrom)
        .sort((x, y) => x.availableFrom.localeCompare(y.availableFrom)),
      next =
        dated.find(
          (x) => new Date(x.availableFrom + "T23:59:59") >= new Date(),
        ) || dated.at(-1),
      items = [
        [
          "Lehrstellen",
          a.length,
          "insgesamt erfasst",
          "▦",
          "var(--accent-dark)",
          "rgba(var(--accent-rgb),.09)",
        ],
        [
          "Bereit",
          ready,
          "vollständig abgeschlossen",
          "✓",
          "#16794e",
          "#e5f7ef",
        ],
        [
          "Offene Aufgaben",
          open,
          "noch zu erledigen",
          "○",
          "#a66a00",
          "#fff4d7",
        ],
        [
          "Ø Fortschritt",
          avg + "%",
          next ? "Bewerben ab: " + date(next.availableFrom) : "noch kein Datum",
          "↗",
          "#3b66b1",
          "#eaf0fc",
        ],
      ];
    $("#stats").innerHTML = items
      .map(
        (x) =>
          `<article class="stat" style="--color:${x[4]};--tint:${x[5]}"><div class="stat-head"><span>${x[0]}</span><i>${x[3]}</i></div><strong>${x[1]}</strong><small>${x[2]}</small></article>`,
      )
      .join("");
  }
  function visible() {
    const q = S.search.trim().toLowerCase();
    let a = S.data.applications.filter((x) => {
      const p = progress(x).percent,
        f = S.filter === "all" || (S.filter === "done" ? p === 100 : p < 100),
        h =
          `${x.company} ${x.role} ${x.location} ${x.notes} ${categoryName(x.categoryId)} ${x.responseEmail} ${x.responsibleName} ${x.responsibleRole} ${x.responsibleEmail} ${x.responsiblePhone}`.toLowerCase();
      return f && (!q || h.includes(q));
    });
    return a.sort((x, y) => {
      let r = 0;
      if (S.sort === "company") r = x.company.localeCompare(y.company, "de");
      else if (S.sort === "progress")
        r = progress(y).percent - progress(x).percent;
      else if (S.sort === "ratingDesc") r = y.rating - x.rating;
      else if (S.sort === "ratingAsc") r = x.rating - y.rating;
      else if (S.sort === "submittedAsc") r = timeSort(x, y, "submittedAt", 1);
      else if (S.sort === "submittedDesc")
        r = timeSort(x, y, "submittedAt", -1);
      else if (S.sort === "createdAsc") r = timeSort(x, y, "createdAt", 1);
      else if (S.sort === "createdDesc") r = timeSort(x, y, "createdAt", -1);
      else if (S.sort === "availableDesc")
        r = timeSort(x, y, "availableFrom", -1);
      else r = timeSort(x, y, "availableFrom", 1);
      return r || x.company.localeCompare(y.company, "de");
    });
  }
  function companyLetters(n) {
    const p = String(n)
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter(Boolean);
    return (
      p.length > 1 ? p[0][0] + p[1][0] : p[0]?.slice(0, 2) || "AG"
    ).toUpperCase();
  }
  function renderCards() {
    const a = visible();
    $("#resultCount").textContent =
      `${a.length} ${a.length === 1 ? "Lehrstelle" : "Lehrstellen"}`;
    $("#empty").classList.toggle("hidden", !!a.length);
    $("#cards").classList.toggle("hidden", !a.length);
    const card = (x) => {
      const p = progress(x),
        s = status(p.percent),
        cardColor = safeCardColor(x.cardColor),
        tags =
          (x.location ? `<span class="tag">${esc(x.location)}</span>` : "") +
          (x.trialPossible === true
            ? '<span class="tag trial">Schnuppern möglich</span>'
            : "") +
          (x.trialCompleted
            ? '<span class="tag trial-complete">Schnupperlehre absolviert</span>'
            : "") +
          (x.submitted ? '<span class="tag sent">Abgeschickt</span>' : "") +
          (x.accepted ? '<span class="tag accepted">Angenommen</span>' : "");
      const categoryOptions =
        S.data.categories
          .map(
            (c) =>
              `<option value="${esc(c.id)}" ${c.id === x.categoryId ? "selected" : ""}>${esc(c.name)}</option>`,
          )
          .join("") +
        '<option value="__new__">＋ Neuen Bereich erstellen …</option>';
      return `<article class="card ${s}" data-app="${x.id}" tabindex="0" style="--card-color:${cardColor}">${x.accepted ? '<span class="accepted-ribbon">ZUSAGE</span>' : ""}<div class="card-top">${companyVisual(x)}<span class="progress-pill">${p.percent}%</span></div><h3>${esc(x.company)}</h3><p class="role">${esc(x.role)}</p>${starButtons(x.rating, "card", x.id)}<div class="tags">${tags}</div>${x.responsibleName ? `<p class="card-contact">○ Kontakt: <b>${esc(x.responsibleName)}</b></p>` : ""}<div class="progress"><div class="progress-text"><span>${p.done} von ${p.total} erledigt</span><b>${p.percent === 100 ? "Fertig" : p.total - p.done + " offen"}</b></div><div class="track"><div class="bar" style="--value:${p.percent}%"></div></div></div><label class="quick-category"><span>▦ Zu Bereich</span><select data-card-category="${x.id}" aria-label="${esc(x.company)} zu einem Bereich hinzufügen">${categoryOptions}</select></label><div class="card-foot"><span>◷ ${x.availableFrom ? "Bewerben ab: " + date(x.availableFrom) : "Startdatum noch offen"}</span><b>Öffnen →</b></div></article>`;
    };
    $("#cards").innerHTML = S.data.categories
      .map((c) => {
        const items = a.filter((x) => x.categoryId === c.id);
        return items.length
          ? `<section class="category-group" data-category-group="${c.id}"><header class="category-heading"><span><small>BEREICH</small><h3>${esc(c.name)}</h3></span><b>${items.length}</b></header><div class="category-cards">${items.map(card).join("")}</div></section>`
          : "";
      })
      .join("");
  }
  function renderDashboard() {
    renderStats();
    renderCards();
  }
  function renderDocs() {
    const docs = S.data.documents;
    $("#docCount").textContent = docs.length
      ? `${docs.length} ${docs.length === 1 ? "Datei" : "Dateien"}`
      : "Noch keine Dateien";
    $("#docList").innerHTML = docs.length
      ? docs
          .map((d) => {
            const t = TYPES.find((x) => x.key === d.taskType),
              ext = (d.file.name.split(".").pop() || "FILE")
                .slice(0, 4)
                .toUpperCase();
            return `<div class="file-row"><i class="file-icon">${esc(ext)}</i><span class="row-copy"><b>${esc(d.file.name)}</b><small>${esc(t?.label || "Dokument")} · ${bytes(d.file.size)} · ${datetime(d.createdAt)}</small></span><span class="row-actions"><button class="icon-btn" data-open-doc="${d.id}">↓</button><button class="icon-btn" data-delete-doc="${d.id}">×</button></span></div>`;
          })
          .join("")
      : '<div class="empty"><i>▤</i><h3>Noch keine Dokumente</h3><p>Lade deine erste universelle Datei hoch.</p></div>';
  }
  function renderProfile() {
    const p = S.profile;
    $("#profileName").textContent = p.name;
    $("#profileMail").textContent = p.email;
    $("#profileNameInput").value = p.name;
    $("#profileMailInput").value = p.email;
    avatar($("#avatarButton"), p);
    $("#avatarButton").insertAdjacentHTML("beforeend", "<em>✎</em>");
    $("#accents").innerHTML = ACCENTS.map(
      (a) =>
        `<button type="button" class="swatch ${a.value.toLowerCase() === p.accent.toLowerCase() ? "active" : ""}" style="--swatch:${a.value}" data-accent="${a.value}" title="${a.name}"></button>`,
    ).join("");
    $$("[data-theme]").forEach((x) =>
      x.classList.toggle("active", x.dataset.theme === S.data.theme),
    );
    $("#modeTitle").textContent = S.cloud ? "Cloud verbunden" : "Lokaler Modus";
    $("#modeText").textContent = S.cloud
      ? "Deine Daten sind nach der Anmeldung auf mehreren Geräten verfügbar."
      : "Deine Daten bleiben auf diesem Gerät. Mit Supabase werden sie auf mehreren Geräten synchronisiert.";
    $("#modeBadge").textContent = S.cloud
      ? "Geräteübergreifend"
      : "Lokal gespeichert";
    $("#modeIcon").textContent = S.cloud ? "☁" : "◌";
  }
  async function renderAdmin() {
    if (!S.profile.isAdmin) return;
    try {
      S.users = await adapter.users();
    } catch (e) {
      toast(e.message, "error");
      S.users = [];
    }
    const banned = S.users.filter((x) => x.banned).length,
      items = [
        ["Nutzerkonten", S.users.length, "registriert", "○"],
        ["Aktive Konten", S.users.length - banned, "nicht gesperrt", "✓"],
        [
          "Cloud-Modus",
          S.cloud ? "Aktiv" : "Lokal",
          S.cloud ? "geräteübergreifend" : "dieses Gerät",
          "✦",
        ],
      ];
    $("#adminStats").innerHTML = items
      .map(
        (x) =>
          `<article class="stat"><div class="stat-head"><span>${x[0]}</span><i>${x[3]}</i></div><strong>${x[1]}</strong><small>${x[2]}</small></article>`,
      )
      .join("");
    renderUsers();
    $("#recipient").innerHTML =
      '<option value="all">Alle Nutzer</option>' +
      S.users
        .filter((x) => x.id !== S.session.id)
        .map(
          (x) =>
            `<option value="${x.id}">${esc(x.name)} (${esc(x.email)})</option>`,
        )
        .join("");
  }
  function renderUsers() {
    const q = $("#userSearch").value.toLowerCase(),
      u = S.users.filter((x) =>
        (x.name + " " + x.email).toLowerCase().includes(q),
      );
    $("#userCount").textContent =
      `${u.length} ${u.length === 1 ? "Konto" : "Konten"}`;
    $("#userList").innerHTML =
      u
        .map(
          (x) =>
            `<div class="user-row"><span class="avatar">${x.avatar ? `<img src="${esc(x.avatar)}" alt="">` : esc(initials(x.name))}</span><span class="row-copy"><b>${esc(x.name)} ${x.isAdmin ? '<span class="badge admin">Admin</span>' : ""}</b><small>${esc(x.email)} · ${x.banned ? "Gesperrt" : "Aktiv"}</small></span><span class="row-actions"><button class="small-btn" data-edit-user="${x.id}">Name ändern</button><button class="small-btn danger" data-ban="${x.id}" ${x.id === S.session.id ? "disabled" : ""}>${x.banned ? "Entsperren" : "Sperren"}</button></span></div>`,
        )
        .join("") || '<div class="empty"><h3>Keine Nutzer gefunden</h3></div>';
  }
  function shellProfile() {
    const p = S.profile;
    $("#sideName").textContent = p.name;
    $("#sideEmail").textContent = p.email;
    avatar($("#sideAvatar"), p);
    avatar($("#topAvatar"), p);
    $("#welcome").textContent = "Hallo " + (p.name.split(/\s+/)[0] || p.name);
    $("#adminNav").classList.toggle("hidden", !p.isAdmin);
    applyAccent(p.accent);
  }
  function navigate(v) {
    if (v === "admin" && !S.profile.isAdmin) v = "dashboard";
    S.view = v;
    $$(".view").forEach((x) =>
      x.classList.toggle("hidden", x.id !== v + "View"),
    );
    $$("[data-view]").forEach((x) =>
      x.classList.toggle("active", x.dataset.view === v),
    );
    if (v === "dashboard") renderDashboard();
    if (v === "documents") renderDocs();
    if (v === "profile") renderProfile();
    if (v === "admin") renderAdmin();
    scrollTo({ top: 0, behavior: "smooth" });
  }
  function authScreen() {
    $("#auth").classList.remove("hidden");
    $("#shell").classList.add("hidden");
    document.title = "Anmelden · Bewerbungstracking";
  }
  async function openSession(session, a) {
    adapter = a;
    S.cloud = a.mode === "cloud";
    S.session = session;
    S.profile = await a.profile(session);
    if (S.profile.banned) {
      await a.logout();
      throw Error("Dieses Konto wurde gesperrt.");
    }
    S.profile.isAdmin = !!(S.profile.isAdmin || admin(S.profile.email));
    S.data = normalize(await a.state(session), session.email);
    applyTheme(S.data.theme);
    await a.saveState(session, S.data);
    S.messages = await a.messages(session).catch(() => []);
    $("#auth").classList.add("hidden");
    $("#shell").classList.remove("hidden");
    $("#dateLabel").textContent = new Intl.DateTimeFormat("de-CH", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    })
      .format(new Date())
      .toUpperCase();
    shellProfile();
    navigate("dashboard");
    nextMessage();
    document.title = "Übersicht · Bewerbungstracking";
  }
  function taskHtml(a, t) {
    const x = a.tasks[t.key],
      text = x.file ? `${x.file.name} · ${bytes(x.file.size)}` : t.hint,
      extra =
        t.key === "coverLetter"
          ? `<div class="cover-text ${S.textOpen ? "open" : ""}"><textarea id="coverText" placeholder="Bewerbungsschreiben direkt hier einfügen …">${esc(x.text)}</textarea><div class="cover-meta"><span>Wird automatisch gespeichert.</span><span>${x.text.length} Zeichen</span></div></div>`
          : "";
    return `<div class="task ${x.completed ? "complete" : ""}"><div class="task-main"><input type="checkbox" data-task="${t.key}" ${x.completed ? "checked" : ""}><span class="task-copy"><b>${t.label}</b><small>${esc(text)}</small></span><span class="task-actions">${t.key === "coverLetter" ? '<button class="small-btn" data-text>Text</button>' : ""}${x.file ? `<button class="small-btn" data-open-file="${t.key}">Öffnen</button><button class="small-btn" data-remove-file="${t.key}">×</button>` : `<button class="small-btn" data-upload="${t.key}">Datei ＋</button>`}</span></div>${extra}</div>`;
  }
  function contactHtml(a) {
    const hasContact =
      a.responsibleName ||
      a.responsibleRole ||
      a.responsibleEmail ||
      a.responsiblePhone;
    if (!hasContact)
      return `<section class="contact-section empty-contact"><div class="section-label"><i>○</i><span><b>Verantwortliche Person</b><small>Noch keine Kontaktperson hinterlegt.</small></span></div><button class="small-btn" type="button" data-edit-app>Kontakt hinzufügen</button></section>`;
    return `<section class="contact-section"><div class="contact-heading"><span><small class="overline accent">KONTAKT</small><h3>Verantwortliche Person</h3></span><button class="small-btn" type="button" data-edit-app>Bearbeiten</button></div><div class="contact-grid">${a.responsibleName ? `<span><small>Name</small><b>${esc(a.responsibleName)}</b></span>` : ""}${a.responsibleRole ? `<span><small>Funktion / Abteilung</small><b>${esc(a.responsibleRole)}</b></span>` : ""}${a.responsibleEmail ? `<span><small>E-Mail</small><a href="mailto:${esc(a.responsibleEmail)}">${esc(a.responsibleEmail)}</a></span>` : ""}${a.responsiblePhone ? `<span><small>Telefon</small><a href="tel:${esc(a.responsiblePhone)}">${esc(a.responsiblePhone)}</a></span>` : ""}</div></section>`;
  }
  function trialHtml(a) {
    const file = a.trialConfirmationFile,
      fileText = file
        ? `${esc(file.name)} · ${bytes(file.size)}`
        : "PDF, Bild, Word-Datei oder gespeicherte E-Mail";
    return `<section class="trial-section ${a.trialCompleted ? "complete" : ""}"><div class="status-heading"><span><small class="overline accent">SCHNUPPERLEHRE</small><h3>Besuch & Bestätigung</h3></span>${a.trialCompleted ? '<span class="trial-complete-badge">✓ Absolviert</span>' : '<span class="trial-open-badge">Noch offen</span>'}</div><label class="switch-row"><span><b>Schnupperlehre absolviert</b><small>${a.trialCompletedAt ? "Eingetragen am " + datetime(a.trialCompletedAt) : "Aktiviere den Hebel nach deinem Schnuppertag."}</small></span><span class="switch success"><input type="checkbox" data-trial-completed ${a.trialCompleted ? "checked" : ""}><i></i></span></label><div class="trial-info-grid"><label class="field"><span>Datum der Schnupperlehre</span><input type="date" data-trial-date value="${esc(a.trialDate)}"></label><div class="confirmation-file"><span class="file-icon">${file ? esc((file.name.split(".").pop() || "FILE").slice(0, 4).toUpperCase()) : "↑"}</span><span class="row-copy"><b>Bestätigung oder E-Mail</b><small>${fileText}</small></span><span class="row-actions">${file ? '<button class="small-btn" type="button" data-open-trial-confirmation>Öffnen</button><button class="icon-btn" type="button" data-remove-trial-confirmation aria-label="Bestätigung entfernen">×</button>' : '<button class="small-btn" type="button" data-upload-trial-confirmation>Datei hochladen ＋</button>'}</span></div></div></section>`;
  }
  function workflowHtml(a, p) {
    if (p.percent < 100)
      return `<section class="application-status locked-status"><i>○</i><span><b>Versandstatus wird bei 100 % freigeschaltet</b><small>Erledige zuerst alle sechs Punkte der Checkliste.</small></span></section>`;
    return `<section class="application-status"><div class="status-heading"><span><small class="overline accent">NÄCHSTER SCHRITT</small><h3>Bewerbungsstatus</h3></span>${a.accepted ? '<span class="accepted-badge">✓ Angenommen</span>' : a.submitted ? '<span class="sent-badge">✓ Abgeschickt</span>' : ""}</div><label class="switch-row"><span><b>Bewerbung abgeschickt</b><small>${a.submittedAt ? "Abgeschickt am " + datetime(a.submittedAt) : "Beim Einschalten fliegt Konfetti."}</small></span><span class="switch"><input type="checkbox" data-submitted ${a.submitted ? "checked" : ""}><i></i></span></label>${a.submitted ? `<label class="field feedback-field"><span>Rückmeldungs-E-Mail einfügen</span><textarea id="responseEmail" rows="5" placeholder="Füge hier die Antwort oder wichtige Informationen aus der E-Mail ein …">${esc(a.responseEmail)}</textarea><small>Der Text wird automatisch gespeichert.</small></label><label class="switch-row accepted-row"><span><b>Lehrstelle angenommen</b><small>${a.acceptedAt ? "Zusage eingetragen am " + datetime(a.acceptedAt) : "Aktiviere den Hebel nach deiner Zusage."}</small></span><span class="switch success"><input type="checkbox" data-accepted ${a.accepted ? "checked" : ""}><i></i></span></label>${a.accepted ? '<button class="btn reward-btn full" type="button" data-reward>🎁 Deine Belohnung anzeigen</button>' : ""}` : ""}</section>`;
  }
  function confetti() {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.createElement("div"),
      colors = [
        "#f97316",
        "#ffd166",
        "#06d6a0",
        "#118ab2",
        "#ef476f",
        "#8b5cf6",
      ];
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    for (let n = 0; n < 72; n++) {
      const piece = document.createElement("i");
      piece.style.setProperty("--x", `${Math.random() * 100}vw`);
      piece.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
      piece.style.setProperty("--delay", `${Math.random() * 0.45}s`);
      piece.style.setProperty("--duration", `${1.8 + Math.random() * 1.6}s`);
      piece.style.setProperty("--rotation", `${Math.random() * 720 - 360}deg`);
      piece.style.background = colors[n % colors.length];
      layer.append(piece);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 3900);
  }
  function renderCategoryOptions(selected) {
    $("#category").innerHTML = S.data.categories
      .map(
        (c) =>
          `<option value="${c.id}" ${c.id === selected ? "selected" : ""}>${esc(c.name)}</option>`,
      )
      .join("");
  }
  function setRatingInput(value) {
    const rating = Math.max(1, Math.min(5, Number(value) || 3));
    $("#rating").value = rating;
    $("#ratingInput").innerHTML = starButtons(rating, "form");
  }
  function setCardColor(value) {
    const color = safeCardColor(value);
    $("#cardColor").value = color;
    $("#cardColors").innerHTML = CARD_COLORS.map(
      (item) =>
        `<button type="button" class="card-color-swatch ${item.value.toLowerCase() === color ? "active" : ""}" style="--swatch:${item.value}" data-card-color="${item.value}" title="${item.name}" aria-label="${item.name} als Kartenfarbe wählen"></button>`,
    ).join("");
  }
  function renderCompanyImagePreview() {
    const src = imageSrc(S.pendingImage),
      box = $("#companyImagePreview");
    box.innerHTML = src
      ? `<img src="${esc(src)}" alt="Ausgewähltes Firmenbild">`
      : "＋";
    $("#removeCompanyImage").classList.toggle("hidden", !src);
  }
  function renderCategoryManager() {
    const categories = S.data.categories;
    $("#categoryList").innerHTML = categories
      .map((c, index) => {
        const count = S.data.applications.filter(
          (a) => a.categoryId === c.id,
        ).length;
        return `<div class="category-row" data-category-row="${c.id}"><span class="category-grip">⋮⋮</span><span class="row-copy"><b>${esc(c.name)}</b><small>${count} ${count === 1 ? "Lehrstelle" : "Lehrstellen"}</small></span><span class="row-actions"><button class="icon-btn" type="button" data-category-up="${c.id}" title="Nach oben" ${index === 0 ? "disabled" : ""}>↑</button><button class="icon-btn" type="button" data-category-down="${c.id}" title="Nach unten" ${index === categories.length - 1 ? "disabled" : ""}>↓</button><button class="small-btn" type="button" data-category-rename="${c.id}">Umbenennen</button><button class="icon-btn danger" type="button" data-category-delete="${c.id}" title="Löschen" ${categories.length === 1 ? "disabled" : ""}>×</button></span></div>`;
      })
      .join("");
  }
  function openDetail(appId) {
    const a = S.data.applications.find((x) => x.id === appId);
    if (!a) return;
    S.selected = appId;
    S.textOpen = false;
    renderDetail();
    show($("#detailDialog"));
  }
  function renderDetail() {
    const a = S.data.applications.find((x) => x.id === S.selected);
    if (!a) return;
    const p = progress(a),
      s = status(p.percent),
      site = url(a.website),
      yousty = url(a.youstyUrl);
    $("#detail").innerHTML =
      `<div class="detail-hero ${s}" style="--card-color:${safeCardColor(a.cardColor)}"><div class="detail-color-line" aria-hidden="true"></div><div class="detail-head">${companyVisual(a)}<div><h2>${esc(a.company)}</h2><p>${esc(a.role)}</p>${starButtons(a.rating, "detail")}</div><span class="progress-pill">${p.percent}% fertig</span></div><div class="detail-progress"><div class="progress-text"><span>${p.done} von ${p.total} Aufgaben erledigt</span><b>${p.percent === 100 ? "Bewerbung bereit" : p.total - p.done + " noch offen"}</b></div><div class="track"><div class="bar" style="--value:${p.percent}%"></div></div></div><div class="detail-meta"><span>▦ ${esc(categoryName(a.categoryId))}</span>${a.availableFrom ? `<span>◷ Bewerben ab: ${date(a.availableFrom)}</span>` : ""}${a.deadline ? `<span>⌛ Frist: ${date(a.deadline)}</span>` : ""}${a.location ? `<span>⌖ ${esc(a.location)}</span>` : ""}${a.trialPossible === true ? "<span>✓ Schnuppern möglich</span>" : ""}${a.trialCompleted ? "<span>✓ Schnupperlehre absolviert</span>" : ""}${site ? `<a href="${esc(site)}" target="_blank" rel="noopener">↗ Firmenwebsite</a>` : ""}${yousty ? `<a href="${esc(yousty)}" target="_blank" rel="noopener">↗ Yousty</a>` : ""}</div></div><div class="detail-body">${contactHtml(a)}${trialHtml(a)}<h3 class="checklist-title">Checkliste</h3><p class="muted">Hake Aufgaben ab oder füge Dokumente hinzu.</p><div class="tasks">${TYPES.map((t) => taskHtml(a, t)).join("")}</div>${workflowHtml(a, p)}${a.notes ? `<div class="detail-notes"><b>Notizen:</b> ${esc(a.notes)}</div>` : ""}<div class="detail-actions"><button class="btn danger" data-delete-app>Lehrstelle löschen</button><span><button class="btn ghost" type="button" data-close="detailDialog">Schliessen</button><button class="btn secondary" type="button" data-edit-app>Bearbeiten</button></span></div></div>`;
    const ta = $("#coverText");
    if (ta) {
      let timer;
      ta.addEventListener("input", () => {
        clearTimeout(timer);
        a.tasks.coverLetter.text = ta.value;
        a.tasks.coverLetter.updatedAt = iso();
        timer = setTimeout(persist, 450);
      });
    }
    const response = $("#responseEmail");
    if (response) {
      let timer;
      response.addEventListener("input", () => {
        clearTimeout(timer);
        a.responseEmail = response.value;
        a.updatedAt = iso();
        timer = setTimeout(persist, 450);
      });
    }
  }
  function appDialog(a = null) {
    $("#appDialogTitle").textContent = a
      ? "Lehrstelle bearbeiten"
      : "Neue Lehrstelle";
    $("#appId").value = a?.id || "";
    $("#company").value = a?.company || "";
    $("#role").value = a?.role || "Informatiker/in EFZ Plattformentwicklung";
    renderCategoryOptions(a?.categoryId || S.data.categories[0].id);
    setRatingInput(a?.rating || 3);
    setCardColor(a?.cardColor || DEFAULT_CARD_COLOR);
    S.pendingImage = a?.companyImage || "";
    renderCompanyImagePreview();
    $("#companyImage").value = "";
    $("#availableFrom").value = a?.availableFrom || "";
    $("#deadline").value = a?.deadline || "";
    $("#location").value = a?.location || "";
    $("#responsibleName").value = a?.responsibleName || "";
    $("#responsibleRole").value = a?.responsibleRole || "";
    $("#responsibleEmail").value = a?.responsibleEmail || "";
    $("#responsiblePhone").value = a?.responsiblePhone || "";
    $("#website").value = a?.website || "";
    $("#youstyUrl").value = a?.youstyUrl || "";
    $("#notes").value = a?.notes || "";
    $("#trial").checked = a?.trialPossible === true;
    show($("#appDialog"));
    setTimeout(() => $("#company").focus(), 50);
  }
  function choose(accept = ".pdf,.doc,.docx,.jpg,.jpeg,.png") {
    return new Promise((res) => {
      const i = document.createElement("input");
      i.type = "file";
      i.accept = accept;
      i.onchange = () => res(i.files?.[0]);
      i.click();
    });
  }
  async function uploadTask(k) {
    const a = S.data.applications.find((x) => x.id === S.selected),
      f = await choose();
    if (!a || !f) return;
    try {
      const m = await adapter.upload(f, { applicationId: a.id, taskKey: k });
      a.tasks[k].file = m;
      a.tasks[k].completed = true;
      await persist();
      renderDetail();
      renderDashboard();
      toast(f.name + " wurde zugeordnet.");
    } catch (e) {
      toast(e.message, "error");
    }
  }
  async function uploadTrialConfirmation() {
    const a = S.data.applications.find((x) => x.id === S.selected),
      f = await choose(".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,.txt,.eml,.msg");
    if (!a || !f) return;
    try {
      a.trialConfirmationFile = await adapter.upload(f, {
        applicationId: a.id,
        taskKey: "trialConfirmation",
      });
      a.trialCompleted = true;
      a.trialCompletedAt ||= iso();
      a.updatedAt = iso();
      await persist();
      renderDetail();
      renderDashboard();
      toast("Schnupperbestätigung wurde hochgeladen.");
    } catch (e) {
      toast(e.message, "error");
    }
  }
  async function openFile(m) {
    try {
      await adapter.open(m);
    } catch (e) {
      toast(e.message, "error");
    }
  }
  async function avatarData(f) {
    if (!f.type.startsWith("image/")) throw Error("Bitte wähle ein Bild aus.");
    if (f.size > 8388608)
      throw Error("Das Bild darf höchstens 8 MB gross sein.");
    const src = await new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.onerror = rej;
        r.readAsDataURL(f);
      }),
      img = await new Promise((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = src;
      }),
      n = Math.min(img.width, img.height),
      c = document.createElement("canvas");
    c.width = c.height = 320;
    c.getContext("2d").drawImage(
      img,
      (img.width - n) / 2,
      (img.height - n) / 2,
      n,
      n,
      0,
      0,
      320,
      320,
    );
    return c.toDataURL("image/jpeg", 0.84);
  }
  async function companyImageData(f) {
    if (!f.type.startsWith("image/"))
      throw Error("Bitte wähle eine Bilddatei aus.");
    if (f.size > 8388608)
      throw Error("Das Bild darf höchstens 8 MB gross sein.");
    const src = await new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.onerror = rej;
        r.readAsDataURL(f);
      }),
      img = await new Promise((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = src;
      }),
      c = document.createElement("canvas"),
      ctx = c.getContext("2d"),
      w = 560,
      h = 315,
      scale = Math.min(w / img.width, h / img.height);
    c.width = w;
    c.height = h;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(
      img,
      (w - img.width * scale) / 2,
      (h - img.height * scale) / 2,
      img.width * scale,
      img.height * scale,
    );
    return c.toDataURL("image/jpeg", 0.78);
  }
  function nextMessage() {
    const dismissed = new Set(S.data.dismissedMessageIds),
      m = S.messages.find((x) => !dismissed.has(x.id));
    if (!m) return;
    S.activeMessage = m;
    $("#messageText").textContent = m.body;
    $("#messageDate").textContent = datetime(m.createdAt);
    show($("#messageDialog"));
  }
  async function dismissMessage() {
    if (
      S.activeMessage &&
      !S.data.dismissedMessageIds.includes(S.activeMessage.id)
    )
      S.data.dismissedMessageIds.push(S.activeMessage.id);
    await persist();
    S.activeMessage = null;
    close($("#messageDialog"));
    setTimeout(nextMessage, 180);
  }
  function authMode(m) {
    S.mode = m;
    $$("[data-auth-mode]").forEach((x) =>
      x.classList.toggle("active", x.dataset.authMode === m),
    );
    $("#nameField").classList.toggle("hidden", m !== "register");
    $("#signupName").required = m === "register";
    $("#authHeading").textContent =
      m === "login" ? "Anmelden" : "Konto erstellen";
    $("#authText").textContent =
      m === "login"
        ? "Melde dich an, um deine Bewerbungen zu öffnen."
        : "Erstelle dein persönliches Bewerbungstracking.";
    $("#authSubmit").textContent = m === "login" ? "Anmelden" : "Registrieren";
  }
  async function submitAuth(e) {
    e.preventDefault();
    const email = $("#email").value.trim(),
      password = $("#password").value,
      name = $("#signupName").value.trim(),
      btn = $("#authSubmit");
    btn.disabled = true;
    try {
      const a = cloudReady() ? cloud() : local,
        session =
          S.mode === "login"
            ? await a.login(email, password)
            : await a.register(email, password, name);
      await openSession(session, a);
      toast(
        S.mode === "login"
          ? "Erfolgreich angemeldet."
          : "Dein Konto wurde erstellt.",
      );
    } catch (x) {
      toast(x.message || "Anmeldung fehlgeschlagen.", "error");
    } finally {
      btn.disabled = false;
      btn.textContent = S.mode === "login" ? "Anmelden" : "Registrieren";
    }
  }
  async function universal(e) {
    e.preventDefault();
    const f = $("#universalFile").files[0],
      type = $("#universalType").value,
      all = $("#applyAll").checked;
    if (!f) return;
    try {
      const meta = await adapter.upload(f, { universal: true, taskKey: type });
      S.data.documents.unshift({
        id: id(),
        taskType: type,
        file: meta,
        createdAt: iso(),
      });
      if (all)
        S.data.applications.forEach((a) => {
          a.tasks[type].file = structuredClone(meta);
          a.tasks[type].completed = true;
        });
      await persist();
      e.target.reset();
      $("#applyAll").checked = true;
      renderDocs();
      toast(
        f.name +
          (all
            ? " wurde allen Lehrstellen zugeordnet."
            : " wurde hochgeladen."),
      );
    } catch (x) {
      toast(x.message, "error");
    }
  }
  function bind() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest?.("[data-close]");
      if (!b) return;
      e.preventDefault();
      close(document.getElementById(b.dataset.close));
    });
    $$("dialog").forEach((d) =>
      d.addEventListener("click", (e) => {
        if (e.target === d) close(d);
      }),
    );
    $$("[data-auth-mode]").forEach(
      (b) => (b.onclick = () => authMode(b.dataset.authMode)),
    );
    $("#authForm").onsubmit = submitAuth;
    $("#showPassword").onclick = () => {
      const i = $("#password");
      i.type = i.type === "password" ? "text" : "password";
    };
    $("#logout").onclick = async () => {
      await adapter.logout();
      S.session = S.profile = S.data = null;
      document.documentElement.dataset.theme = "light";
      authScreen();
      toast("Du wurdest abgemeldet.");
    };
    $$("[data-view]").forEach(
      (b) =>
        (b.onclick = (e) => {
          e.preventDefault();
          if (S.session) navigate(b.dataset.view);
        }),
    );
    $$("[data-new-app]").forEach((b) => (b.onclick = () => appDialog()));
    $("#themeToggleTop").onclick = async () => {
      applyTheme(S.data.theme === "dark" ? "light" : "dark");
      await persist();
    };
    $("#themes").onclick = async (e) => {
      const b = e.target.closest("[data-theme]");
      if (!b) return;
      applyTheme(b.dataset.theme);
      await persist();
      renderProfile();
    };
    $("#manageCategories").onclick = () => {
      S.pendingCategoryApp = null;
      renderCategoryManager();
      show($("#categoryDialog"));
    };
    $("#categoryForm").onsubmit = async (e) => {
      e.preventDefault();
      const name = $("#categoryName").value.trim();
      if (!name) return;
      if (
        S.data.categories.some(
          (c) => c.name.toLowerCase() === name.toLowerCase(),
        )
      )
        return toast("Dieser Bereich besteht bereits.", "error");
      const created = { id: id(), name };
      S.data.categories.push(created);
      const moveApp = S.pendingCategoryApp
        ? S.data.applications.find((a) => a.id === S.pendingCategoryApp)
        : null;
      if (moveApp) {
        moveApp.categoryId = created.id;
        moveApp.updatedAt = iso();
      }
      $("#categoryName").value = "";
      await persist();
      renderCategoryManager();
      renderDashboard();
      if (moveApp) {
        close($("#categoryDialog"));
        toast(`${moveApp.company} wurde zu „${name}“ hinzugefügt.`);
      } else toast("Bereich erstellt.");
    };
    $("#categoryList").onclick = async (e) => {
      const rename = e.target.closest("[data-category-rename]"),
        remove = e.target.closest("[data-category-delete]"),
        up = e.target.closest("[data-category-up]"),
        down = e.target.closest("[data-category-down]"),
        key =
          rename?.dataset.categoryRename ||
          remove?.dataset.categoryDelete ||
          up?.dataset.categoryUp ||
          down?.dataset.categoryDown;
      if (!key) return;
      const index = S.data.categories.findIndex((c) => c.id === key);
      if (index < 0) return;
      if (rename) {
        const name = prompt(
          "Neuer Name des Bereichs:",
          S.data.categories[index].name,
        )?.trim();
        if (!name) return;
        if (
          S.data.categories.some(
            (c, i) =>
              i !== index && c.name.toLowerCase() === name.toLowerCase(),
          )
        )
          return toast("Dieser Bereich besteht bereits.", "error");
        S.data.categories[index].name = name;
      } else if (remove) {
        if (S.data.categories.length === 1) return;
        if (
          !confirm(
            `Bereich „${S.data.categories[index].name}“ löschen? Die Lehrstellen werden in einen anderen Bereich verschoben.`,
          )
        )
          return;
        const fallback = S.data.categories.find((c) => c.id !== key);
        S.data.applications.forEach((a) => {
          if (a.categoryId === key) a.categoryId = fallback.id;
        });
        S.data.categories.splice(index, 1);
      } else {
        const target = up ? index - 1 : index + 1;
        if (target < 0 || target >= S.data.categories.length) return;
        [S.data.categories[index], S.data.categories[target]] = [
          S.data.categories[target],
          S.data.categories[index],
        ];
      }
      await persist();
      renderCategoryManager();
      renderDashboard();
    };
    $("#search").oninput = (e) => {
      S.search = e.target.value;
      if (S.view !== "dashboard") navigate("dashboard");
      else renderCards();
    };
    $("#filters").onclick = (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      S.filter = b.dataset.filter;
      $$("[data-filter]", $("#filters")).forEach((x) =>
        x.classList.toggle("active", x === b),
      );
      renderCards();
    };
    $("#sort").onchange = (e) => {
      S.sort = e.target.value;
      renderCards();
    };
    $("#cards").onclick = async (e) => {
      const rating = e.target.closest("[data-card-rating]");
      if (rating) {
        e.stopPropagation();
        const a = S.data.applications.find(
          (x) => x.id === rating.dataset.ratingApp,
        );
        if (a) {
          a.rating = Number(rating.dataset.cardRating);
          a.updatedAt = iso();
          await persist();
          renderCards();
        }
        return;
      }
      if (e.target.closest("[data-card-category]")) return;
      const c = e.target.closest("[data-app]");
      if (c) openDetail(c.dataset.app);
    };
    $("#cards").onchange = async (e) => {
      const select = e.target.closest("[data-card-category]");
      if (!select) return;
      e.stopPropagation();
      const a = S.data.applications.find(
        (x) => x.id === select.dataset.cardCategory,
      );
      if (!a) return;
      if (select.value === "__new__") {
        select.value = a.categoryId;
        S.pendingCategoryApp = a.id;
        $("#categoryName").value = "";
        renderCategoryManager();
        show($("#categoryDialog"));
        setTimeout(() => $("#categoryName").focus(), 50);
        return;
      }
      if (!S.data.categories.some((c) => c.id === select.value)) return;
      a.categoryId = select.value;
      a.updatedAt = iso();
      await persist();
      renderCards();
      toast(
        `${a.company} wurde zum Bereich „${categoryName(a.categoryId)}“ hinzugefügt.`,
      );
    };
    $("#cards").onkeydown = (e) => {
      const c = e.target.closest("[data-app]");
      if (
        c &&
        !e.target.closest("button, select, input, textarea, a") &&
        ["Enter", " "].includes(e.key)
      ) {
        e.preventDefault();
        openDetail(c.dataset.app);
      }
    };
    $("#detail").onclick = async (e) => {
      if (e.target.closest("[data-close]")) return;
      const a = S.data.applications.find((x) => x.id === S.selected);
      if (!a) return;
      const check = e.target.closest("[data-task]");
      if (check) {
        const k = check.dataset.task;
        a.tasks[k].completed = check.checked;
        a.updatedAt = iso();
        await persist();
        renderDetail();
        renderDashboard();
        return;
      }
      const trialCompleted = e.target.closest("[data-trial-completed]");
      if (trialCompleted) {
        a.trialCompleted = trialCompleted.checked;
        a.trialCompletedAt = a.trialCompleted
          ? a.trialCompletedAt || iso()
          : "";
        a.updatedAt = iso();
        await persist();
        renderDetail();
        renderDashboard();
        toast(
          a.trialCompleted
            ? "Schnupperlehre als absolviert markiert."
            : "Schnupperlehre wieder als offen markiert.",
        );
        return;
      }
      if (e.target.closest("[data-upload-trial-confirmation]"))
        return uploadTrialConfirmation();
      if (e.target.closest("[data-open-trial-confirmation]")) {
        if (a.trialConfirmationFile) openFile(a.trialConfirmationFile);
        return;
      }
      if (e.target.closest("[data-remove-trial-confirmation]")) {
        a.trialConfirmationFile = null;
        a.updatedAt = iso();
        await persist();
        renderDetail();
        toast("Schnupperbestätigung wurde entfernt.");
        return;
      }
      const rating = e.target.closest("[data-detail-rating]");
      if (rating) {
        a.rating = Number(rating.dataset.detailRating);
        a.updatedAt = iso();
        await persist();
        renderDetail();
        renderCards();
        return;
      }
      const submitted = e.target.closest("[data-submitted]");
      if (submitted) {
        a.submitted = submitted.checked;
        a.submittedAt = a.submitted ? a.submittedAt || iso() : "";
        if (!a.submitted) {
          a.accepted = false;
          a.acceptedAt = "";
        }
        a.updatedAt = iso();
        await persist();
        renderDetail();
        renderDashboard();
        if (a.submitted) {
          confetti();
          toast("Bewerbung als abgeschickt markiert – viel Erfolg!");
        }
        return;
      }
      const accepted = e.target.closest("[data-accepted]");
      if (accepted) {
        a.accepted = accepted.checked;
        a.acceptedAt = a.accepted ? a.acceptedAt || iso() : "";
        a.updatedAt = iso();
        await persist();
        renderDetail();
        renderDashboard();
        if (a.accepted) {
          confetti();
          setTimeout(() => show($("#rewardDialog")), 180);
        }
        return;
      }
      if (e.target.closest("[data-reward]")) {
        show($("#rewardDialog"));
        return;
      }
      const up = e.target.closest("[data-upload]");
      if (up) return uploadTask(up.dataset.upload);
      const op = e.target.closest("[data-open-file]");
      if (op) return openFile(a.tasks[op.dataset.openFile].file);
      const rm = e.target.closest("[data-remove-file]");
      if (rm) {
        a.tasks[rm.dataset.removeFile].file = null;
        await persist();
        renderDetail();
        return;
      }
      if (e.target.closest("[data-text]")) {
        S.textOpen = !S.textOpen;
        renderDetail();
        return;
      }
      if (e.target.closest("[data-edit-app]")) {
        close($("#detailDialog"));
        appDialog(a);
        return;
      }
      if (
        e.target.closest("[data-delete-app]") &&
        confirm(`Soll ${a.company} wirklich gelöscht werden?`)
      ) {
        S.data.applications = S.data.applications.filter((x) => x.id !== a.id);
        await persist();
        close($("#detailDialog"));
        renderDashboard();
        toast("Lehrstelle wurde gelöscht.");
      }
    };
    $("#detail").onchange = async (e) => {
      const trialDate = e.target.closest("[data-trial-date]");
      if (!trialDate) return;
      const a = S.data.applications.find((x) => x.id === S.selected);
      if (!a) return;
      a.trialDate = trialDate.value;
      a.updatedAt = iso();
      await persist();
      renderCards();
      toast("Datum der Schnupperlehre gespeichert.");
    };
    $("#ratingInput").onclick = (e) => {
      const b = e.target.closest("[data-form-rating]");
      if (b) setRatingInput(b.dataset.formRating);
    };
    $("#cardColors").onclick = (e) => {
      const b = e.target.closest("[data-card-color]");
      if (b) setCardColor(b.dataset.cardColor);
    };
    $("#cardColor").oninput = (e) => setCardColor(e.target.value);
    [$("#companyImageButton"), $("#chooseCompanyImage")].forEach(
      (b) => (b.onclick = () => $("#companyImage").click()),
    );
    $("#removeCompanyImage").onclick = () => {
      S.pendingImage = "";
      $("#companyImage").value = "";
      renderCompanyImagePreview();
    };
    $("#companyImage").onchange = async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        S.pendingImage = await companyImageData(f);
        renderCompanyImagePreview();
      } catch (x) {
        toast(x.message, "error");
      }
    };
    $("#appForm").onsubmit = async (e) => {
      e.preventDefault();
      const key = $("#appId").value,
        old = S.data.applications.find((x) => x.id === key),
        v = {
          company: $("#company").value.trim(),
          role: $("#role").value.trim(),
          categoryId: $("#category").value,
          rating: Number($("#rating").value),
          companyImage: S.pendingImage,
          cardColor: safeCardColor($("#cardColor").value),
          availableFrom: $("#availableFrom").value,
          deadline: $("#deadline").value,
          location: $("#location").value.trim(),
          responsibleName: $("#responsibleName").value.trim(),
          responsibleRole: $("#responsibleRole").value.trim(),
          responsibleEmail: $("#responsibleEmail").value.trim(),
          responsiblePhone: $("#responsiblePhone").value.trim(),
          website: $("#website").value.trim(),
          youstyUrl: $("#youstyUrl").value.trim(),
          notes: $("#notes").value.trim(),
          trialPossible: $("#trial").checked,
          updatedAt: iso(),
        };
      if (v.website && !url(v.website))
        return toast("Bitte gib eine gültige Firmenwebsite ein.", "error");
      if (v.youstyUrl && !url(v.youstyUrl))
        return toast("Bitte gib einen gültigen Yousty-Link ein.", "error");
      if (old) Object.assign(old, v);
      else {
        const t = tasks(admin(S.profile.email));
        S.data.documents.forEach((d) => {
          t[d.taskType].file = structuredClone(d.file);
          t[d.taskType].completed = true;
        });
        S.data.applications.unshift({
          id: id(),
          createdAt: iso(),
          submitted: false,
          submittedAt: "",
          responseEmail: "",
          accepted: false,
          acceptedAt: "",
          trialCompleted: false,
          trialCompletedAt: "",
          trialDate: "",
          trialConfirmationFile: null,
          tasks: t,
          ...v,
        });
      }
      await persist();
      close($("#appDialog"));
      S.pendingImage = "";
      renderDashboard();
      toast(old ? "Lehrstelle aktualisiert." : "Neue Lehrstelle erstellt.");
    };
    $$("[data-privacy-modal]").forEach(
      (b) => (b.onclick = () => show($("#privacyDialog"))),
    );
    $("#readPolicy").onclick = () => {
      close($("#privacyDialog"));
      if (S.session) navigate("privacy");
      else
        toast("Die vollständigen Bedingungen findest du nach der Anmeldung.");
    };
    $("#universalType").innerHTML = TYPES.map(
      (t) => `<option value="${t.key}">${t.label}</option>`,
    ).join("");
    $("#universalForm").onsubmit = universal;
    $("#docList").onclick = async (e) => {
      const o = e.target.closest("[data-open-doc]");
      if (o) {
        const d = S.data.documents.find((x) => x.id === o.dataset.openDoc);
        if (d) openFile(d.file);
        return;
      }
      const r = e.target.closest("[data-delete-doc]");
      if (r) {
        const d = S.data.documents.find((x) => x.id === r.dataset.deleteDoc);
        if (d && confirm(`Soll ${d.file.name} gelöscht werden?`)) {
          S.data.documents = S.data.documents.filter((x) => x.id !== d.id);
          S.data.applications.forEach((a) =>
            TYPES.forEach((t) => {
              if (a.tasks[t.key].file?.id === d.file.id)
                a.tasks[t.key].file = null;
            }),
          );
          await persist();
          renderDocs();
          toast("Dokument entfernt.");
        }
      }
    };
    $("#profileForm").onsubmit = async (e) => {
      e.preventDefault();
      S.profile.name = $("#profileNameInput").value.trim();
      S.profile = await adapter.saveProfile(S.profile);
      shellProfile();
      renderProfile();
      toast("Profil gespeichert.");
    };
    $("#accents").onclick = async (e) => {
      const b = e.target.closest("[data-accent]");
      if (!b) return;
      S.profile.accent = b.dataset.accent;
      applyAccent(S.profile.accent);
      S.profile = await adapter.saveProfile(S.profile);
      renderProfile();
    };
    [$("#avatarButton"), $("#avatarLink")].forEach(
      (b) => (b.onclick = () => $("#avatarInput").click()),
    );
    $("#avatarInput").onchange = async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        S.profile.avatar = await avatarData(f);
        S.profile = await adapter.saveProfile(S.profile);
        shellProfile();
        renderProfile();
        toast("Profilbild aktualisiert.");
      } catch (x) {
        toast(x.message, "error");
      }
    };
    $("#userSearch").oninput = renderUsers;
    $("#userList").onclick = async (e) => {
      const eb = e.target.closest("[data-edit-user]");
      if (eb) {
        const u = S.users.find((x) => x.id === eb.dataset.editUser),
          n = prompt("Neuer Anzeigename:", u.name);
        if (n?.trim()) {
          await adapter.editUser(u.id, { name: n.trim() });
          await renderAdmin();
          toast("Nutzername geändert.");
        }
        return;
      }
      const bb = e.target.closest("[data-ban]");
      if (bb) {
        const u = S.users.find((x) => x.id === bb.dataset.ban);
        if (u && u.id !== S.session.id) {
          await adapter.editUser(u.id, { banned: !u.banned });
          await renderAdmin();
          toast(u.banned ? "Konto entsperrt." : "Konto gesperrt.");
        }
      }
    };
    $("#messageBody").oninput = (e) =>
      ($("#messageLength").textContent = e.target.value.length);
    $("#messageForm").onsubmit = async (e) => {
      e.preventDefault();
      const r = $("#recipient").value,
        b = $("#messageBody").value.trim();
      await adapter.send(S.session.id, r, b);
      e.target.reset();
      $("#messageLength").textContent = "0";
      toast(
        r === "all" ? "Nachricht an alle gesendet." : "Nachricht gesendet.",
      );
    };
    [$("#dismissMessage"), $("#messageOk")].forEach(
      (b) => (b.onclick = dismissMessage),
    );
    document.onkeydown = (e) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        S.session
      ) {
        e.preventDefault();
        $("#search").focus();
      }
      if (e.key === "Escape") $$("dialog[open]").forEach(close);
    };
  }
  async function init() {
    purgeRetiredAccount();
    bind();
    authMode("login");
    const ls = await local.restore();
    if (ls) {
      try {
        return await openSession(ls, local);
      } catch (e) {
        toast(e.message, "error");
      }
    }
    if (cloudReady()) {
      try {
        const c = cloud(),
          cs = await c.restore();
        if (cs) return await openSession(cs, c);
      } catch {}
    }
    authScreen();
  }
  init();
})();
