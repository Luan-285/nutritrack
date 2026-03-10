import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "nutritrack_v1";

const FOODS_DB = [
  { name: "Pomme", calories: 52, protein: 0.3, carbs: 14, fat: 0.2, emoji: "🍎", category: "Fruits" },
  { name: "Banane", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, emoji: "🍌", category: "Fruits" },
  { name: "Orange", calories: 47, protein: 0.9, carbs: 12, fat: 0.1, emoji: "🍊", category: "Fruits" },
  { name: "Fraises (100g)", calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, emoji: "🍓", category: "Fruits" },
  { name: "Poulet grillé (100g)", calories: 165, protein: 31, carbs: 0, fat: 3.6, emoji: "🍗", category: "Protéines" },
  { name: "Steak bœuf (100g)", calories: 250, protein: 26, carbs: 0, fat: 17, emoji: "🥩", category: "Protéines" },
  { name: "Saumon (100g)", calories: 208, protein: 20, carbs: 0, fat: 13, emoji: "🐟", category: "Protéines" },
  { name: "Thon en boîte (100g)", calories: 116, protein: 26, carbs: 0, fat: 1, emoji: "🐠", category: "Protéines" },
  { name: "Œuf entier", calories: 78, protein: 6, carbs: 0.6, fat: 5, emoji: "🥚", category: "Protéines" },
  { name: "Crevettes (100g)", calories: 99, protein: 21, carbs: 0.9, fat: 1.1, emoji: "🦐", category: "Protéines" },
  { name: "Riz blanc cuit (100g)", calories: 130, protein: 2.7, carbs: 28, fat: 0.3, emoji: "🍚", category: "Céréales" },
  { name: "Pasta cuite (100g)", calories: 158, protein: 5.8, carbs: 31, fat: 0.9, emoji: "🍝", category: "Céréales" },
  { name: "Pain complet (tranche)", calories: 69, protein: 3.6, carbs: 12, fat: 1, emoji: "🍞", category: "Céréales" },
  { name: "Flocons d'avoine (50g)", calories: 185, protein: 6.5, carbs: 32, fat: 3.5, emoji: "🌾", category: "Céréales" },
  { name: "Quinoa cuit (100g)", calories: 120, protein: 4.4, carbs: 21, fat: 1.9, emoji: "🟡", category: "Céréales" },
  { name: "Brocoli (100g)", calories: 34, protein: 2.8, carbs: 7, fat: 0.4, emoji: "🥦", category: "Légumes" },
  { name: "Épinards (100g)", calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, emoji: "🥬", category: "Légumes" },
  { name: "Tomate", calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, emoji: "🍅", category: "Légumes" },
  { name: "Carotte (100g)", calories: 41, protein: 0.9, carbs: 10, fat: 0.2, emoji: "🥕", category: "Légumes" },
  { name: "Courgette (100g)", calories: 17, protein: 1.2, carbs: 3.1, fat: 0.3, emoji: "🥒", category: "Légumes" },
  { name: "Avocat (100g)", calories: 160, protein: 2, carbs: 9, fat: 15, emoji: "🥑", category: "Graisses" },
  { name: "Amandes (30g)", calories: 174, protein: 6, carbs: 6, fat: 15, emoji: "🌰", category: "Graisses" },
  { name: "Huile d'olive (1 cs)", calories: 119, protein: 0, carbs: 0, fat: 14, emoji: "🫒", category: "Graisses" },
  { name: "Noix (30g)", calories: 196, protein: 4.6, carbs: 4, fat: 19.6, emoji: "🥜", category: "Graisses" },
  { name: "Lentilles cuites (100g)", calories: 116, protein: 9, carbs: 20, fat: 0.4, emoji: "🫘", category: "Légumineuses" },
  { name: "Pois chiches cuits (100g)", calories: 164, protein: 8.9, carbs: 27, fat: 2.6, emoji: "🟡", category: "Légumineuses" },
  { name: "Haricots noirs (100g)", calories: 132, protein: 8.9, carbs: 24, fat: 0.5, emoji: "⚫", category: "Légumineuses" },
  { name: "Yaourt grec (100g)", calories: 97, protein: 9, carbs: 3.6, fat: 5, emoji: "🥣", category: "Laitiers" },
  { name: "Fromage (30g)", calories: 120, protein: 7, carbs: 0.4, fat: 10, emoji: "🧀", category: "Laitiers" },
  { name: "Lait demi-écrémé (200ml)", calories: 92, protein: 6.4, carbs: 9.4, fat: 3.2, emoji: "🥛", category: "Laitiers" },
  { name: "Fromage blanc (100g)", calories: 80, protein: 8, carbs: 4, fat: 3, emoji: "🍶", category: "Laitiers" },
  { name: "Café noir", calories: 2, protein: 0.3, carbs: 0, fat: 0, emoji: "☕", category: "Boissons" },
  { name: "Jus d'orange (200ml)", calories: 88, protein: 1.4, carbs: 20, fat: 0.4, emoji: "🧃", category: "Boissons" },
  { name: "Eau", calories: 0, protein: 0, carbs: 0, fat: 0, emoji: "💧", category: "Boissons" },
];

const MEALS = [
  { id: "breakfast", label: "Petit-déjeuner", emoji: "🌅" },
  { id: "lunch", label: "Déjeuner", emoji: "☀️" },
  { id: "dinner", label: "Dîner", emoji: "🌙" },
  { id: "snack", label: "Collation", emoji: "🍎" },
];

const DEFAULT_GOALS = { calories: 2000, protein: 150, carbs: 250, fat: 65 };

function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { entries: [], goals: DEFAULT_GOALS, customFoods: [], apiKey: "" };
  } catch { return { entries: [], goals: DEFAULT_GOALS, customFoods: [], apiKey: "" }; }
}

function saveData(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

const MacroChip = ({ label, value, max, color }) => {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div style={{ flex: 1, background: "#0a0a15", borderRadius: "12px", padding: "10px 8px", border: `1px solid ${color}22` }}>
      <div style={{ fontSize: "9px", color: "#444", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px", fontFamily: "'IBM Plex Mono', monospace" }}>{label}</div>
      <div style={{ fontSize: "17px", fontWeight: "700", color, fontFamily: "'IBM Plex Mono', monospace", lineHeight: 1 }}>{Math.round(value)}<span style={{ fontSize: "9px", color: "#333", marginLeft: "1px" }}>g</span></div>
      <div style={{ height: "3px", background: "#1a1a2e", borderRadius: "99px", marginTop: "6px", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: "99px", transition: "width 0.8s cubic-bezier(0.34,1.56,0.64,1)" }} />
      </div>
      <div style={{ fontSize: "9px", color: "#2a2a3e", marginTop: "3px", fontFamily: "'IBM Plex Mono'" }}>
        {(max - value) >= 0 ? `−${Math.round(max - value)}g` : `+${Math.round(value - max)}g`}
      </div>
    </div>
  );
};

export default function NutriTrack() {
  const [data, setData] = useState(loadData);
  const [view, setView] = useState("today");
  const [search, setSearch] = useState("");
  const [selectedMeal, setSelectedMeal] = useState("lunch");
  const [qty, setQty] = useState(1);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([]);
  const [addedNotif, setAddedNotif] = useState(null);
  const [showGoals, setShowGoals] = useState(false);
  const [goalDraft, setGoalDraft] = useState(data.goals);
  const [customName, setCustomName] = useState("");
  const [customMacros, setCustomMacros] = useState({ calories: "", protein: "", carbs: "", fat: "" });
  const [showApiSetup, setShowApiSetup] = useState(false);
  const [apiKeyDraft, setApiKeyDraft] = useState(data.apiKey || "");
  const chatEndRef = useRef(null);

  const today = getTodayStr();
  const allFoods = [...FOODS_DB, ...data.customFoods];
  const todayEntries = data.entries.filter(e => e.date === today);
  const filtered = allFoods.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));

  const totals = todayEntries.reduce((a, e) => ({
    calories: a.calories + e.calories * e.qty,
    protein: a.protein + e.protein * e.qty,
    carbs: a.carbs + e.carbs * e.qty,
    fat: a.fat + e.fat * e.qty,
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const calPct = Math.min((totals.calories / data.goals.calories) * 100, 100);
  const remaining = data.goals.calories - totals.calories;

  useEffect(() => { saveData(data); }, [data]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [aiMessages]);

  const addEntry = (food) => {
    const entry = { ...food, qty, meal: selectedMeal, date: today, id: Date.now() };
    setData(d => ({ ...d, entries: [entry, ...d.entries] }));
    setAddedNotif(food.name);
    setSearch("");
    setQty(1);
    setTimeout(() => setAddedNotif(null), 2200);
  };

  const removeEntry = (id) => setData(d => ({ ...d, entries: d.entries.filter(e => e.id !== id) }));

  const saveGoals = () => {
    setData(d => ({ ...d, goals: goalDraft }));
    setShowGoals(false);
  };

  const saveApiKey = () => {
    setData(d => ({ ...d, apiKey: apiKeyDraft }));
    setShowApiSetup(false);
  };

  const addCustomFood = () => {
    if (!customName || !customMacros.calories) return;
    const food = {
      name: customName, emoji: "🍽️", category: "Personnalisé",
      calories: +customMacros.calories || 0,
      protein: +customMacros.protein || 0,
      carbs: +customMacros.carbs || 0,
      fat: +customMacros.fat || 0,
    };
    setData(d => ({ ...d, customFoods: [...d.customFoods, food] }));
    setCustomName("");
    setCustomMacros({ calories: "", protein: "", carbs: "", fat: "" });
  };

  const askAI = async () => {
    if (!aiInput.trim() || aiLoading) return;
    if (!data.apiKey) { setShowApiSetup(true); return; }

    const userMsg = aiInput.trim();
    setAiInput("");
    const newMessages = [...aiMessages, { role: "user", content: userMsg }];
    setAiMessages(newMessages);
    setAiLoading(true);

    const todaySummary = MEALS.map(m => {
      const items = todayEntries.filter(e => e.meal === m.id);
      if (!items.length) return null;
      return `${m.label}: ${items.map(i => `${i.name} ×${i.qty}`).join(", ")}`;
    }).filter(Boolean).join("\n");

    const systemPrompt = `Tu es un nutritionniste expert, bienveillant et pratique.
Données d'aujourd'hui (${today}):
${todaySummary || "Rien mangé encore."}
Totaux: ${Math.round(totals.calories)} kcal, ${Math.round(totals.protein)}g protéines, ${Math.round(totals.carbs)}g glucides, ${Math.round(totals.fat)}g lipides.
Objectifs: ${data.goals.calories} kcal, ${data.goals.protein}g protéines, ${data.goals.carbs}g glucides, ${data.goals.fat}g lipides.
Réponds de façon concise (3-5 phrases max), bienveillante et très pratique. Donne des suggestions d'aliments concrètes si pertinent.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": data.apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-opus-4-5",
          max_tokens: 600,
          system: systemPrompt,
          messages: newMessages,
        }),
      });
      const d = await res.json();
      const reply = d.content?.[0]?.text || "Désolé, je n'ai pas pu répondre.";
      setAiMessages(m => [...m, { role: "assistant", content: reply }]);
    } catch {
      setAiMessages(m => [...m, { role: "assistant", content: "Erreur de connexion. Vérifie ta clé API." }]);
    }
    setAiLoading(false);
  };

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - i);
    const str = d.toISOString().split("T")[0];
    const kcal = data.entries.filter(e => e.date === str).reduce((a, e) => a + e.calories * e.qty, 0);
    return { str, label: i === 0 ? "Auj." : d.toLocaleDateString("fr-FR", { weekday: "short" }), kcal: Math.round(kcal) };
  }).reverse();

  const maxKcal = Math.max(...last7Days.map(d => d.kcal), data.goals.calories);

  const btnBase = { border: "none", cursor: "pointer", borderRadius: "10px", fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: "600", transition: "all 0.15s" };

  return (
    <div style={{ minHeight: "100vh", minHeight: "100dvh", background: "#080810", color: "#e0e0f0", fontFamily: "'IBM Plex Sans', sans-serif", overflowX: "hidden", paddingBottom: "80px" }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes pulse { 0%,100%{opacity:.2;transform:scale(1)} 50%{opacity:1;transform:scale(1.4)} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        * { -webkit-tap-highlight-color: transparent; }
        input, button { -webkit-appearance: none; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Header */}
      <div style={{ padding: "env(safe-area-inset-top, 20px) 20px 0", paddingTop: "max(env(safe-area-inset-top), 20px)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "26px", fontWeight: "700", letterSpacing: "-1px", background: "linear-gradient(135deg, #00d4aa, #00a8ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              NutriTrack
            </h1>
            <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#333", fontFamily: "'IBM Plex Mono'" }}>
              {new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
            </p>
          </div>
          <button onClick={() => setShowGoals(true)} style={{ ...btnBase, background: "#0f1117", border: "1px solid #1e1e30", padding: "8px 12px", fontSize: "11px", color: "#555" }}>⚙ Objectifs</button>
        </div>

        {/* Calorie summary card */}
        <div style={{ background: "linear-gradient(135deg, #0f1117, #0a0a18)", borderRadius: "20px", padding: "20px", marginBottom: "16px", border: "1px solid #1a1a2a", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-30px", right: "-30px", width: "140px", height: "140px", background: "radial-gradient(circle, #00d4aa0d, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <svg width="96" height="96" viewBox="0 0 96 96">
                <circle cx="48" cy="48" r="40" fill="none" stroke="#1a1a2a" strokeWidth="9" />
                <circle cx="48" cy="48" r="40" fill="none" stroke="url(#mainGrad)" strokeWidth="9"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - calPct / 100)}`}
                  strokeLinecap="round" transform="rotate(-90 48 48)"
                  style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.34,1.56,0.64,1)", filter: "drop-shadow(0 0 6px #00d4aa66)" }}
                />
                <defs>
                  <linearGradient id="mainGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00d4aa" />
                    <stop offset="100%" stopColor="#00a8ff" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "19px", fontWeight: "700", fontFamily: "'IBM Plex Mono'", color: "#e0e0f0", lineHeight: 1 }}>{Math.round(totals.calories)}</span>
                <span style={{ fontSize: "8px", color: "#333", textTransform: "uppercase", letterSpacing: "1px" }}>kcal</span>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "12px", marginBottom: "10px" }}>
                {remaining > 0
                  ? <span style={{ color: "#00d4aa" }}>▾ <strong>{Math.round(remaining)}</strong> kcal restantes</span>
                  : <span style={{ color: "#ff6b6b" }}>▴ <strong>{Math.round(-remaining)}</strong> kcal dépassées</span>}
              </div>
              <div style={{ display: "flex", gap: "5px" }}>
                <MacroChip label="Prot." value={totals.protein} max={data.goals.protein} color="#00d4aa" />
                <MacroChip label="Gluc." value={totals.carbs} max={data.goals.carbs} color="#00a8ff" />
                <MacroChip label="Lip." value={totals.fat} max={data.goals.fat} color="#ff6b6b" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ padding: "0 16px" }}>

        {/* TODAY */}
        {view === "today" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            {MEALS.map(({ id, label, emoji: me }) => {
              const items = todayEntries.filter(e => e.meal === id);
              const mTotal = items.reduce((a, e) => a + e.calories * e.qty, 0);
              return (
                <div key={id} style={{ marginBottom: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "7px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", color: "#2a2a4a", textTransform: "uppercase", letterSpacing: "1.5px", fontFamily: "'IBM Plex Mono'" }}>{me} {label}</span>
                    {items.length > 0 && <span style={{ fontFamily: "'IBM Plex Mono'", fontSize: "11px", color: "#00d4aa" }}>{Math.round(mTotal)} kcal</span>}
                  </div>
                  {items.length === 0
                    ? <div style={{ border: "1px dashed #1a1a2a", borderRadius: "12px", padding: "12px", textAlign: "center", fontSize: "11px", color: "#1e1e2e" }}>Vide — appuie sur ➕ pour ajouter</div>
                    : items.map(entry => (
                      <div key={entry.id} style={{ background: "#0f1117", border: "1px solid #1a1a2a", borderRadius: "12px", padding: "10px 12px", display: "flex", alignItems: "center", gap: "10px", marginBottom: "5px" }}>
                        <span style={{ fontSize: "22px" }}>{entry.emoji}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: "13px", fontWeight: "500", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{entry.name} {entry.qty !== 1 && <span style={{ color: "#333" }}>×{entry.qty}</span>}</div>
                          <div style={{ fontSize: "10px", color: "#2a2a4a", fontFamily: "'IBM Plex Mono'" }}>
                            P:{Math.round(entry.protein * entry.qty)}g · G:{Math.round(entry.carbs * entry.qty)}g · L:{Math.round(entry.fat * entry.qty)}g
                          </div>
                        </div>
                        <span style={{ fontFamily: "'IBM Plex Mono'", fontSize: "13px", color: "#00d4aa", flexShrink: 0 }}>{Math.round(entry.calories * entry.qty)}</span>
                        <button onClick={() => removeEntry(entry.id)} style={{ ...btnBase, background: "#1a1a2a", padding: "5px 9px", color: "#333", fontSize: "13px", flexShrink: 0 }}>✕</button>
                      </div>
                    ))
                  }
                </div>
              );
            })}
            {todayEntries.length === 0 && (
              <div style={{ textAlign: "center", padding: "40px 0", color: "#1e1e2e" }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>🍽️</div>
                <p style={{ fontSize: "14px", lineHeight: 1.6 }}>Rien enregistré aujourd'hui.<br />Appuie sur <strong style={{ color: "#00d4aa" }}>➕ Ajouter</strong> en bas !</p>
              </div>
            )}
          </div>
        )}

        {/* ADD */}
        {view === "add" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            {addedNotif && (
              <div style={{ background: "#00d4aa11", border: "1px solid #00d4aa33", borderRadius: "12px", padding: "10px 16px", marginBottom: "12px", color: "#00d4aa", fontSize: "13px", textAlign: "center" }}>
                ✓ {addedNotif} ajouté !
              </div>
            )}
            <div style={{ display: "flex", gap: "5px", marginBottom: "12px" }}>
              {MEALS.map(({ id, label, emoji: me }) => (
                <button key={id} onClick={() => setSelectedMeal(id)} style={{
                  ...btnBase, flex: 1, padding: "8px 3px", fontSize: "9px",
                  background: selectedMeal === id ? "#00d4aa22" : "#0f1117",
                  color: selectedMeal === id ? "#00d4aa" : "#333",
                  border: `1px solid ${selectedMeal === id ? "#00d4aa44" : "#1a1a2a"}`,
                  lineHeight: 1.4,
                }}>{me}<br />{label.split("-")[0].substring(0, 6)}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Rechercher un aliment..."
                style={{ flex: 1, background: "#0f1117", border: "1px solid #1e1e30", borderRadius: "12px", padding: "12px 14px", color: "#e0e0f0", fontSize: "14px", outline: "none", fontFamily: "'IBM Plex Sans'", WebkitAppearance: "none" }} />
              <div style={{ display: "flex", alignItems: "center", background: "#0f1117", border: "1px solid #1e1e30", borderRadius: "12px", padding: "0 10px", gap: "6px" }}>
                <button onClick={() => setQty(q => Math.max(0.5, +(q - 0.5).toFixed(1)))} style={{ ...btnBase, background: "none", padding: "4px 6px", color: "#00d4aa", fontSize: "22px", lineHeight: 1 }}>−</button>
                <span style={{ fontFamily: "'IBM Plex Mono'", fontSize: "14px", minWidth: "26px", textAlign: "center" }}>{qty}</span>
                <button onClick={() => setQty(q => +(q + 0.5).toFixed(1))} style={{ ...btnBase, background: "none", padding: "4px 6px", color: "#00d4aa", fontSize: "22px", lineHeight: 1 }}>+</button>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", marginBottom: "20px" }}>
              {(search ? filtered : allFoods).slice(0, 12).map((food, i) => (
                <div key={i} onClick={() => addEntry(food)}
                  style={{ background: "#0f1117", border: "1px solid #1a1a2a", borderRadius: "12px", padding: "11px 12px", display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", WebkitTapHighlightColor: "transparent", active: { background: "#00d4aa11" } }}>
                  <span style={{ fontSize: "22px" }}>{food.emoji}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "13px", fontWeight: "500", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{food.name}</div>
                    <div style={{ fontSize: "10px", color: "#2a2a4a", fontFamily: "'IBM Plex Mono'" }}>P:{food.protein}g · G:{food.carbs}g · L:{food.fat}g</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontFamily: "'IBM Plex Mono'", fontSize: "15px", color: "#00d4aa", fontWeight: "600" }}>{Math.round(food.calories * qty)}</div>
                    <div style={{ fontSize: "9px", color: "#2a2a4a" }}>kcal</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "#0f1117", border: "1px solid #1a1a2a", borderRadius: "16px", padding: "16px", marginBottom: "12px" }}>
              <div style={{ fontSize: "10px", color: "#2a2a4a", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "10px", fontFamily: "'IBM Plex Mono'" }}>+ Aliment personnalisé</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <input placeholder="Nom de l'aliment" value={customName} onChange={e => setCustomName(e.target.value)}
                  style={{ background: "#080810", border: "1px solid #1e1e30", borderRadius: "10px", padding: "10px 12px", color: "#e0e0f0", fontSize: "13px", outline: "none", fontFamily: "'IBM Plex Sans'", WebkitAppearance: "none" }} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  {[["Calories", "calories"], ["Protéines (g)", "protein"], ["Glucides (g)", "carbs"], ["Lipides (g)", "fat"]].map(([ph, k]) => (
                    <input key={k} placeholder={ph} value={customMacros[k]} type="number" inputMode="decimal"
                      onChange={e => setCustomMacros(m => ({ ...m, [k]: e.target.value }))}
                      style={{ background: "#080810", border: "1px solid #1e1e30", borderRadius: "8px", padding: "9px 10px", color: "#e0e0f0", fontSize: "12px", outline: "none", fontFamily: "'IBM Plex Mono'", WebkitAppearance: "none" }} />
                  ))}
                </div>
                <button onClick={addCustomFood} style={{ ...btnBase, background: "linear-gradient(135deg, #00d4aa, #00a8ff)", color: "#000", padding: "12px", fontSize: "13px" }}>Ajouter l'aliment</button>
              </div>
            </div>
          </div>
        )}

        {/* HISTORY */}
        {view === "history" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <div style={{ background: "#0f1117", borderRadius: "16px", padding: "18px", border: "1px solid #1a1a2a", marginBottom: "14px" }}>
              <div style={{ fontSize: "10px", color: "#2a2a4a", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "14px", fontFamily: "'IBM Plex Mono'" }}>7 derniers jours</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "100px" }}>
                {last7Days.map(({ str, label, kcal }) => {
                  const h = maxKcal > 0 ? (kcal / maxKcal) * 100 : 0;
                  const isToday = str === today;
                  return (
                    <div key={str} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                      <div style={{ fontSize: "9px", color: isToday ? "#00d4aa" : "#1e1e2e", fontFamily: "'IBM Plex Mono'" }}>{kcal || ""}</div>
                      <div style={{ width: "100%", height: `${Math.max(h, 4)}%`, background: isToday ? "linear-gradient(180deg, #00d4aa, #00a8ff)" : "#1a1a2a", borderRadius: "4px 4px 2px 2px", minHeight: "4px", transition: "height 0.6s ease", boxShadow: isToday ? "0 0 8px #00d4aa44" : "none" }} />
                      <div style={{ fontSize: "9px", color: isToday ? "#00d4aa" : "#2a2a4a", fontFamily: "'IBM Plex Mono'" }}>{label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            {last7Days.slice().reverse().map(({ str, kcal }) => {
              if (!kcal) return null;
              const dayEntries = data.entries.filter(e => e.date === str);
              const dp = dayEntries.reduce((a, e) => ({ p: a.p + e.protein * e.qty, c: a.c + e.carbs * e.qty, f: a.f + e.fat * e.qty }), { p: 0, c: 0, f: 0 });
              return (
                <div key={str} style={{ background: "#0f1117", borderRadius: "14px", padding: "12px 14px", border: "1px solid #1a1a2a", marginBottom: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                    <span style={{ fontSize: "13px", fontWeight: "500" }}>{str === today ? "Aujourd'hui" : new Date(str + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "short" })}</span>
                    <span style={{ fontFamily: "'IBM Plex Mono'", color: "#00d4aa", fontSize: "13px" }}>{kcal} kcal</span>
                  </div>
                  <div style={{ fontSize: "10px", color: "#2a2a4a", fontFamily: "'IBM Plex Mono'" }}>
                    P:{Math.round(dp.p)}g · G:{Math.round(dp.c)}g · L:{Math.round(dp.f)}g · {dayEntries.length} aliment{dayEntries.length > 1 ? "s" : ""}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* AI CHAT */}
        {view === "ai" && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            {!data.apiKey && (
              <div style={{ background: "#ff6b6b11", border: "1px solid #ff6b6b33", borderRadius: "14px", padding: "14px 16px", marginBottom: "12px" }}>
                <div style={{ fontSize: "13px", color: "#ff6b6b", fontWeight: "600", marginBottom: "6px" }}>🔑 Clé API requise</div>
                <p style={{ fontSize: "12px", color: "#666", lineHeight: 1.5, margin: "0 0 10px" }}>
                  Pour utiliser le nutritionniste IA, tu as besoin d'une clé API Anthropic (gratuite pour commencer).
                </p>
                <button onClick={() => setShowApiSetup(true)} style={{ ...btnBase, background: "linear-gradient(135deg, #00d4aa, #00a8ff)", color: "#000", padding: "10px 16px", fontSize: "12px", width: "100%" }}>
                  Configurer ma clé API →
                </button>
              </div>
            )}
            <div style={{ background: "#0f1117", borderRadius: "16px", border: "1px solid #1a1a2a", overflow: "hidden", marginBottom: "10px" }}>
              <div style={{ padding: "10px 14px", borderBottom: "1px solid #1a1a2a", background: "#00d4aa08", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "10px", color: "#00d4aa", fontFamily: "'IBM Plex Mono'", textTransform: "uppercase", letterSpacing: "1.5px" }}>🤖 Nutritionniste IA</span>
                {data.apiKey && <button onClick={() => setShowApiSetup(true)} style={{ ...btnBase, background: "none", padding: "2px 6px", fontSize: "10px", color: "#333" }}>🔑 Modifier</button>}
              </div>
              <div style={{ height: "320px", overflowY: "auto", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {aiMessages.length === 0 && (
                  <div style={{ textAlign: "center", color: "#1e1e2e", padding: "20px 10px" }}>
                    <div style={{ fontSize: "32px", marginBottom: "10px" }}>🥗</div>
                    <p style={{ fontSize: "12px", lineHeight: 1.6, marginBottom: "12px", color: "#333" }}>Ton nutritionniste IA connaît ce que tu as mangé aujourd'hui. Pose-lui une question !</p>
                    {["Analyse mon alimentation d'aujourd'hui", "Que me manque-t-il pour mes objectifs ?", "Suggère-moi un dîner équilibré"].map((s, i) => (
                      <div key={i} onClick={() => setAiInput(s)} style={{ marginTop: "6px", background: "#0a0a15", border: "1px solid #1a1a2a", borderRadius: "10px", padding: "8px 12px", fontSize: "11px", cursor: "pointer", color: "#444", textAlign: "left" }}>
                        {s}
                      </div>
                    ))}
                  </div>
                )}
                {aiMessages.map((msg, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                    <div style={{
                      maxWidth: "85%", padding: "10px 13px", borderRadius: msg.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                      background: msg.role === "user" ? "linear-gradient(135deg, #00d4aa22, #00a8ff22)" : "#0a0a15",
                      border: `1px solid ${msg.role === "user" ? "#00d4aa33" : "#1a1a2a"}`,
                      fontSize: "13px", lineHeight: "1.6", color: "#bbb", whiteSpace: "pre-wrap",
                    }}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div style={{ display: "flex", gap: "5px", padding: "8px 12px" }}>
                    {[0, 1, 2].map(i => (
                      <div key={i} style={{ width: "6px", height: "6px", background: "#00d4aa", borderRadius: "50%", animation: `pulse 1.2s ${i * 0.2}s infinite` }} />
                    ))}
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <input value={aiInput} onChange={e => setAiInput(e.target.value)} onKeyDown={e => e.key === "Enter" && askAI()}
                placeholder="Pose une question..."
                style={{ flex: 1, background: "#0f1117", border: "1px solid #1e1e30", borderRadius: "12px", padding: "13px 14px", color: "#e0e0f0", fontSize: "13px", outline: "none", fontFamily: "'IBM Plex Sans'", WebkitAppearance: "none" }} />
              <button onClick={askAI} disabled={aiLoading} style={{ ...btnBase, background: "linear-gradient(135deg, #00d4aa, #00a8ff)", color: "#000", padding: "13px 18px", fontSize: "16px", opacity: aiLoading ? 0.5 : 1, flexShrink: 0 }}>↑</button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "#0a0a15", borderTop: "1px solid #1a1a2a",
        display: "flex", padding: "10px 0", paddingBottom: "max(env(safe-area-inset-bottom), 10px)",
        zIndex: 50,
      }}>
        {[["today", "📋", "Aujourd'hui"], ["add", "➕", "Ajouter"], ["history", "📈", "Historique"], ["ai", "🤖", "IA"]].map(([v, ico, lbl]) => (
          <button key={v} onClick={() => setView(v)} style={{
            ...btnBase, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "3px",
            background: "none", padding: "4px 0",
            color: view === v ? "#00d4aa" : "#2a2a4a",
          }}>
            <span style={{ fontSize: "20px", lineHeight: 1 }}>{ico}</span>
            <span style={{ fontSize: "9px", fontWeight: view === v ? "700" : "400", letterSpacing: "0.5px" }}>{lbl}</span>
          </button>
        ))}
      </div>

      {/* Goals Modal */}
      {showGoals && (
        <div style={{ position: "fixed", inset: 0, background: "#000000dd", display: "flex", alignItems: "flex-end", zIndex: 100 }} onClick={() => setShowGoals(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#0f1117", borderRadius: "20px 20px 0 0", padding: "24px 20px", width: "100%", border: "1px solid #1e1e30", paddingBottom: "max(env(safe-area-inset-bottom), 24px)" }}>
            <div style={{ width: "36px", height: "3px", background: "#1e1e30", borderRadius: "99px", margin: "0 auto 20px" }} />
            <h3 style={{ margin: "0 0 16px", fontSize: "16px" }}>⚙ Objectifs journaliers</h3>
            {[["Calories (kcal)", "calories"], ["Protéines (g)", "protein"], ["Glucides (g)", "carbs"], ["Lipides (g)", "fat"]].map(([label, key]) => (
              <div key={key} style={{ marginBottom: "10px" }}>
                <label style={{ fontSize: "10px", color: "#333", display: "block", marginBottom: "4px", fontFamily: "'IBM Plex Mono'" }}>{label}</label>
                <input type="number" inputMode="numeric" value={goalDraft[key]} onChange={e => setGoalDraft(g => ({ ...g, [key]: +e.target.value }))}
                  style={{ width: "100%", background: "#080810", border: "1px solid #1e1e30", borderRadius: "10px", padding: "11px 14px", color: "#e0e0f0", fontSize: "15px", outline: "none", fontFamily: "'IBM Plex Mono'", boxSizing: "border-box", WebkitAppearance: "none" }} />
              </div>
            ))}
            <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
              <button onClick={() => setShowGoals(false)} style={{ ...btnBase, flex: 1, padding: "13px", background: "#1a1a2a", color: "#555", fontSize: "14px" }}>Annuler</button>
              <button onClick={saveGoals} style={{ ...btnBase, flex: 1, padding: "13px", background: "linear-gradient(135deg, #00d4aa, #00a8ff)", color: "#000", fontSize: "14px" }}>Sauvegarder</button>
            </div>
          </div>
        </div>
      )}

      {/* API Key Modal */}
      {showApiSetup && (
        <div style={{ position: "fixed", inset: 0, background: "#000000dd", display: "flex", alignItems: "flex-end", zIndex: 100 }} onClick={() => setShowApiSetup(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#0f1117", borderRadius: "20px 20px 0 0", padding: "24px 20px", width: "100%", border: "1px solid #1e1e30", paddingBottom: "max(env(safe-area-inset-bottom), 24px)" }}>
            <div style={{ width: "36px", height: "3px", background: "#1e1e30", borderRadius: "99px", margin: "0 auto 20px" }} />
            <h3 style={{ margin: "0 0 6px", fontSize: "16px" }}>🔑 Clé API Anthropic</h3>
            <p style={{ fontSize: "12px", color: "#444", marginBottom: "16px", lineHeight: 1.6 }}>
              1. Va sur <strong style={{ color: "#00d4aa" }}>console.anthropic.com</strong><br />
              2. Crée un compte gratuit<br />
              3. Dans "API Keys", génère une clé<br />
              4. Colle-la ci-dessous
            </p>
            <input
              type="password"
              placeholder="sk-ant-api03-..."
              value={apiKeyDraft}
              onChange={e => setApiKeyDraft(e.target.value)}
              style={{ width: "100%", background: "#080810", border: "1px solid #1e1e30", borderRadius: "10px", padding: "12px 14px", color: "#e0e0f0", fontSize: "13px", outline: "none", fontFamily: "'IBM Plex Mono'", boxSizing: "border-box", WebkitAppearance: "none", marginBottom: "12px" }}
            />
            <p style={{ fontSize: "11px", color: "#2a2a4a", marginBottom: "16px" }}>🔒 Ta clé est stockée uniquement sur ton téléphone, jamais partagée.</p>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setShowApiSetup(false)} style={{ ...btnBase, flex: 1, padding: "13px", background: "#1a1a2a", color: "#555", fontSize: "14px" }}>Annuler</button>
              <button onClick={saveApiKey} style={{ ...btnBase, flex: 1, padding: "13px", background: "linear-gradient(135deg, #00d4aa, #00a8ff)", color: "#000", fontSize: "14px" }}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
