// JAMR waitlist — one backend for the guest page, the host stand and the owner's report.
// Live: Supabase (see ../supabase/waitlist.sql). Demo: a pretend restaurant kept in this browser,
// shared between tabs, so a guest tab and a host tab can talk to each other.
(function () {
  const CFG = window.JAMR_LINE || {};
  const LIVE = !!(CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase);
  const OPEN = ["waiting", "notified"];

  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  // Same rule as public.minutes_per_party() in the SQL.
  function minutesPerParty(rows, now) {
    const seated = rows.filter((r) => r.status === "seated" && r.closed_at && now - new Date(r.closed_at) < 3 * 3600e3).length;
    return seated >= 3 ? Math.min(15, Math.max(4, 180 / seated)) : 7;
  }
  function estimate(ahead, party, pace) {
    return Math.max(5, Math.ceil((ahead * pace + (party >= 5 ? 10 : 0)) / 5) * 5);
  }

  // ---------------- live ----------------
  function live() {
    const guestDb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: false, storageKey: "jamr-guest" } });
    let staffDb = null;
    const staffClient = () => staffDb || (staffDb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, storageKey: "jamr-staff" } }));
    const rpc = async (fn, args) => { const { data, error } = await guestDb.rpc(fn, args); if (error) throw error; return data; };
    const q = async (p) => { const { data, error } = await p; if (error) throw error; return data; };
    const listenLine = (db, cb) => { const c = db.channel("jamr-line").on("broadcast", { event: "moved" }, cb).subscribe(); return () => db.removeChannel(c); };

    return {
      live: true,
      guest: {
        join: (name, party, seat, lang) => rpc("join_line", { p_name: name, p_party: party, p_seating: seat, p_lang: lang }),
        get: (id) => rpc("get_ticket", { p_id: id }),
        onMyWay: (id) => rpc("on_my_way", { p_id: id }),
        arrived: (id) => rpc("i_am_here", { p_id: id }),
        leave: (id) => rpc("leave_line", { p_id: id }),
        waitingCount: async () => null, // private on the live site
        listen(id, cb) {
          const c = guestDb.channel("ticket-" + id).on("broadcast", { event: "changed" }, cb).subscribe();
          const stop = listenLine(guestDb, cb);
          return () => { guestDb.removeChannel(c); stop(); };
        }
      },
      staff: {
        async session() {
          const { data } = await staffClient().auth.getSession();
          if (!data.session) return null;
          const ok = await q(staffClient().rpc("is_staff"));
          return ok ? { email: data.session.user.email } : { email: data.session.user.email, notStaff: true };
        },
        async signIn(email, password) {
          const { error } = await staffClient().auth.signInWithPassword({ email, password });
          if (error) throw error;
          return this.session();
        },
        signOut: () => staffClient().auth.signOut(),
        async line() {
          const since = new Date(Date.now() - 12 * 3600e3).toISOString();
          const rows = await q(staffClient().from("waitlist").select("*").gte("created_at", since).order("created_at"));
          const pace = minutesPerParty(rows, Date.now());
          return { rows, pace };
        },
        setStatus: (id, status) => q(staffClient().from("waitlist").update({ status }).eq("id", id)),
        addWalkIn: (name, party, seating) => q(staffClient().from("waitlist").insert({ name, party_size: party, seating, source: "walk-in" })),
        async day(dateStr) {
          // dateStr = YYYY-MM-DD in Dubai time (UTC+4)
          const start = new Date(dateStr + "T00:00:00+04:00"), end = new Date(start.getTime() + 86400e3);
          return q(staffClient().from("waitlist").select("created_at,closed_at,notified_at,status,party_size,source")
            .gte("created_at", start.toISOString()).lt("created_at", end.toISOString()).order("created_at"));
        },
        listen: (cb) => listenLine(staffClient(), cb)
      }
    };
  }

  // ---------------- demo ----------------
  function demo() {
    const KEY = "jamr-demo-db";
    const NAMES = ["Fatima", "Omar", "Lena", "Rashid", "Sara", "Yousef", "Mariam", "Hamad", "Noor", "Karim", "Aisha", "Tariq", "Huda", "Zayed", "Layla", "Sami", "Rana", "Imran", "Dana", "Faisal"];
    const SEATS = ["any", "inside", "terrace", "grill"];
    const rnd = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const id = () => "d" + Math.random().toString(36).slice(2) + Date.now().toString(36);

    // A believable evening: busy 7–10pm, bigger groups wait longer and sometimes walk away.
    function history(dayStart, until, seed) {
      const r = rnd(seed), rows = [];
      for (let h = 12; h < 24; h++) {
        const busy = h >= 19 && h <= 21 ? 7 : h >= 13 && h <= 14 ? 4 : h >= 17 ? 3 : 1;
        const n = Math.round(busy + r() * busy);
        for (let i = 0; i < n; i++) {
          const created = dayStart + (h * 60 + r() * 60) * 60e3;
          if (created > until) continue;
          const party = r() < .2 ? 5 + Math.floor(r() * 4) : 1 + Math.floor(r() * 4);
          const wait = (h >= 19 && h <= 21 ? 18 : 8) + r() * (party >= 5 ? 35 : 20);
          const closed = created + wait * 60e3;
          if (closed > until) continue;
          const lost = r() < (party >= 5 && h >= 19 && h <= 21 ? .35 : .08);
          rows.push({ id: id(), ticket_no: 0, name: NAMES[Math.floor(r() * NAMES.length)], party_size: party, seating: SEATS[Math.floor(r() * 4)],
            status: lost ? (r() < .5 ? "left" : "no_show") : "seated", on_my_way: false, source: r() < .25 ? "walk-in" : "phone",
            created_at: new Date(created).toISOString(), notified_at: lost && r() < .5 ? null : new Date(closed - 4 * 60e3).toISOString(), closed_at: new Date(closed).toISOString() });
        }
      }
      return rows;
    }

    function load() {
      let db = null;
      try { db = JSON.parse(ls.get(KEY) || "null"); } catch (e) {}
      const today = new Date().toDateString();
      if (!db || db.day !== today) {
        const now = Date.now(), dayStart = new Date(new Date().setHours(0, 0, 0, 0)).getTime();
        const rows = history(dayStart, now - 30 * 60e3, 7);
        [["Fatima", 2, 27], ["Omar", 4, 21], ["Lena", 2, 14], ["Rashid", 6, 9], ["Sara", 3, 4]].forEach(([name, party, ago], i) =>
          rows.push({ id: id(), ticket_no: 0, name, party_size: party, seating: SEATS[i % 4], status: "waiting", on_my_way: false,
            source: i === 2 ? "walk-in" : "phone", created_at: new Date(now - ago * 60e3).toISOString(), notified_at: null, closed_at: null }));
        rows.sort((a, b) => a.created_at.localeCompare(b.created_at)).forEach((r, i) => { r.ticket_no = i + 1; });
        db = { day: today, seq: rows.length, rows };
        save(db);
      }
      return db;
    }
    function save(db) { ls.set(KEY, JSON.stringify(db)); ping(); }
    let chan = null;
    try { chan = new BroadcastChannel("jamr-demo"); } catch (e) {}
    const listeners = new Set();
    function ping() { try { chan && chan.postMessage("moved"); } catch (e) {} }
    if (chan) chan.onmessage = () => listeners.forEach((f) => f());
    window.addEventListener("storage", (e) => { if (e.key === KEY) listeners.forEach((f) => f()); });
    const onChange = (cb) => { listeners.add(cb); return () => listeners.delete(cb); };

    function update(rowId, patch) {
      const db = load(), r = db.rows.find((x) => x.id === rowId);
      if (!r) return null;
      const before = r.status;
      Object.assign(r, patch);
      if (patch.status === "notified" && before !== "notified") { r.notified_at = new Date().toISOString(); r.on_my_way = false; }
      if (["seated", "no_show", "left"].includes(r.status) && OPEN.includes(before)) r.closed_at = new Date().toISOString();
      if (OPEN.includes(r.status)) r.closed_at = null;
      save(db);
      return r;
    }
    function view(r) {
      if (!r) return null;
      const db = load(), now = Date.now();
      const ahead = db.rows.filter((x) => x.status === "waiting" && x.created_at < r.created_at).length;
      return { id: r.id, ticket: r.ticket_no, name: r.name, party: r.party_size, seating: r.seating, status: r.status,
        on_my_way: r.on_my_way, notified_at: r.notified_at, ahead, minutes: estimate(ahead, r.party_size, minutesPerParty(db.rows, now)), now: new Date().toISOString() };
    }
    function add(name, party, seating, extra) {
      const db = load();
      const r = Object.assign({ id: id(), ticket_no: ++db.seq, name, party_size: party, seating: seating || "any", status: "waiting",
        on_my_way: false, source: "phone", created_at: new Date().toISOString(), notified_at: null, closed_at: null }, extra || {});
      db.rows.push(r); save(db); return r;
    }

    return {
      live: false,
      guest: {
        async join(name, party, seat, lang) { return view(add(name, party, seat, { lang })); },
        async get(rowId) { return view(load().rows.find((x) => x.id === rowId)); },
        async onMyWay(rowId) { const r = load().rows.find((x) => x.id === rowId); return view(r && r.status === "notified" ? update(rowId, { on_my_way: true }) : r); },
        async arrived(rowId) { const r = load().rows.find((x) => x.id === rowId); return view(r && r.status === "notified" ? update(rowId, { status: "seated" }) : r); },
        async leave(rowId) { return view(update(rowId, { status: "left" })); },
        async call(rowId) { return view(update(rowId, { status: "notified" })); },
        async waitingCount() { return load().rows.filter((x) => x.status === "waiting").length; },
        listen(rowId, cb) { return onChange(cb); }
      },
      staff: {
        async session() { const e = ls.get("jamr-demo-staff"); return e ? { email: e } : null; },
        async signIn(email, password) {
          if (password !== "jamr") throw new Error("Invalid login credentials");
          ls.set("jamr-demo-staff", email || "host@jamr.ae"); return { email: email || "host@jamr.ae" };
        },
        async signOut() { ls.del("jamr-demo-staff"); },
        async line() {
          const db = load(), since = new Date(Date.now() - 12 * 3600e3).toISOString();
          return { rows: db.rows.filter((r) => r.created_at >= since), pace: minutesPerParty(db.rows, Date.now()) };
        },
        async setStatus(rowId, status) { update(rowId, { status }); },
        async addWalkIn(name, party, seating) { add(name, party, seating, { source: "walk-in" }); },
        async day(dateStr) {
          const start = new Date(dateStr + "T00:00:00").getTime();
          const today = new Date(new Date().setHours(0, 0, 0, 0)).getTime();
          if (start === today) return load().rows.slice();
          if (start > today) return [];
          return history(start, start + 86400e3, Math.floor(start / 86400e3) % 997 + 11);
        },
        listen: (cb) => onChange(cb)
      }
    };
  }

  window.JamrBackend = LIVE ? live() : demo();
  window.JamrStore = ls;
})();
