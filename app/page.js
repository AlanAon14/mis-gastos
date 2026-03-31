"use client";

import { useState, useReducer } from "react";

const DEFAULT_CATEGORIES = [
  { id: "food", label: "Comida", emoji: "🍜" },
  { id: "transport", label: "Transporte", emoji: "🚌" },
  { id: "health", label: "Salud", emoji: "💊" },
  { id: "entertainment", label: "Ocio", emoji: "🎮" },
  { id: "shopping", label: "Compras", emoji: "🛍️" },
  { id: "home", label: "Hogar", emoji: "🏠" },
  { id: "education", label: "Educación", emoji: "📚" },
  { id: "other", label: "Otro", emoji: "✨" },
];

const EMOJI_OPTIONS = [
  "🍜","🍕","🍔","☕","🍺","🛒","🚌","🚗","✈️","⛽",
  "💊","🏥","💪","🧘","🎮","🎬","🎵","🏖️","🛍️","👗",
  "🏠","💡","🔧","📱","💻","📚","🎓","✏️","💰","💳",
  "🐶","🌿","🎁","🔑","📦","✨","⭐","🌙","🔥","💎",
];

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

const initialState = {
  expenses: [],
  categories: DEFAULT_CATEGORIES,
  view: "home",
  filter: "all",
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_EXPENSE":
      return { ...state, expenses: [action.payload, ...state.expenses], view: "home" };
    case "DELETE_EXPENSE":
      return { ...state, expenses: state.expenses.filter((e) => e.id !== action.payload) };
    case "SET_VIEW":
      return { ...state, view: action.payload };
    case "SET_FILTER":
      return { ...state, filter: action.payload };
    case "ADD_CATEGORY":
      return { ...state, categories: [...state.categories, action.payload] };
    case "UPDATE_CATEGORY":
      return { ...state, categories: state.categories.map((c) => c.id === action.payload.id ? { ...c, ...action.payload } : c) };
    case "DELETE_CATEGORY":
      return { ...state, categories: state.categories.filter((c) => c.id !== action.payload), expenses: state.expenses.filter((e) => e.category !== action.payload) };
    default:
      return state;
  }
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 2 }).format(amount);
}
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("es-MX", { day: "numeric", month: "short" });
}

const S = {
  app: { minHeight: "100vh", background: "#fafaf8", fontFamily: "'Georgia', serif", color: "#1a1a1a", display: "flex", flexDirection: "column", alignItems: "center", paddingBottom: 80 },
  header: { width: "100%", maxWidth: 420, padding: "32px 24px 0" },
  title: { fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", color: "#888", margin: 0, fontWeight: 400 },
  totalAmount: { fontSize: 42, fontWeight: 400, letterSpacing: "-0.02em", color: "#1a1a1a", margin: "8px 0 4px" },
  totalLabel: { fontSize: 12, color: "#aaa", letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 },
  divider: { width: "100%", maxWidth: 420, height: 1, background: "#e8e8e4", margin: "24px 0" },
  section: { width: "100%", maxWidth: 420, padding: "0 24px" },
  sectionLabel: { fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#bbb", marginBottom: 12, display: "block" },
  input: { width: "100%", border: "none", borderBottom: "1.5px solid #e8e8e4", background: "transparent", fontSize: 16, fontFamily: "'Georgia', serif", color: "#1a1a1a", padding: "10px 0", outline: "none", marginBottom: 16, boxSizing: "border-box" },
  btn: (v = "primary") => ({ width: "100%", padding: "14px", borderRadius: 14, border: "none", background: v === "primary" ? "#1a1a1a" : "#f0f0ec", color: v === "primary" ? "#fff" : "#555", fontSize: 14, fontFamily: "'Georgia', serif", letterSpacing: "0.05em", cursor: "pointer", marginBottom: 8 }),
  smallBtn: (active) => ({ padding: "6px 14px", borderRadius: 99, border: active ? "1.5px solid #1a1a1a" : "1.5px solid #e8e8e4", background: active ? "#1a1a1a" : "#fff", color: active ? "#fff" : "#888", fontSize: 12, cursor: "pointer", fontFamily: "'Georgia', serif" }),
  catChip: (active) => ({ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", borderRadius: 12, border: active ? "1.5px solid #1a1a1a" : "1.5px solid #e8e8e4", background: active ? "#1a1a1a" : "#fff", color: active ? "#fff" : "#555", cursor: "pointer", fontSize: 13, fontFamily: "'Georgia', serif" }),
  expItem: { display: "flex", alignItems: "center", gap: 12, padding: "14px 0", borderBottom: "1px solid #f0f0ec" },
  iconBtn: { background: "none", border: "none", cursor: "pointer", fontSize: 15, padding: "4px", lineHeight: 1, color: "#ccc" },
  emptyState: { textAlign: "center", color: "#ccc", padding: "40px 0", fontSize: 13 },
  modal: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.25)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 100 },
  modalBox: { background: "#fafaf8", borderRadius: "20px 20px 0 0", padding: "28px 24px 40px", width: "100%", maxWidth: 420, maxHeight: "90vh", overflowY: "auto" },
  emojiGrid: { display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 6, marginBottom: 16 },
  emojiBtn: (sel) => ({ fontSize: 20, background: sel ? "#1a1a1a" : "#f0f0ec", border: "none", borderRadius: 10, cursor: "pointer", padding: "6px", lineHeight: 1 }),
  nav: { position: "fixed", bottom: 0, left: 0, right: 0, background: "#fafaf8", borderTop: "1px solid #e8e8e4", display: "flex", justifyContent: "center" },
  navBtn: (active) => ({ flex: 1, maxWidth: 105, padding: "12px 0", background: "none", border: "none", cursor: "pointer", fontSize: 18, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }),
  navLabel: (active) => ({ fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: active ? "#1a1a1a" : "#ccc" }),
};

function CategoryModal({ initial, onSave, onClose }) {
  const [label, setLabel] = useState(initial?.label || "");
  const [emoji, setEmoji] = useState(initial?.emoji || "✨");
  const [err, setErr] = useState("");
  function handleSave() {
    if (!label.trim()) return setErr("Escribe un nombre.");
    onSave({ label: label.trim(), emoji });
  }
  return (
    <div style={S.modal} onClick={onClose}>
      <div style={S.modalBox} onClick={(e) => e.stopPropagation()}>
        <span style={S.sectionLabel}>{initial ? "Editar categoría" : "Nueva categoría"}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 36 }}>{emoji}</span>
          <input style={{ ...S.input, marginBottom: 0, flex: 1 }} placeholder="Nombre..." value={label}
            onChange={(e) => setLabel(e.target.value)} autoFocus />
        </div>
        <span style={{ ...S.sectionLabel, marginBottom: 8 }}>Elige un emoji</span>
        <div style={S.emojiGrid}>
          {EMOJI_OPTIONS.map((e) => (
            <button key={e} style={S.emojiBtn(e === emoji)} onClick={() => setEmoji(e)}>{e}</button>
          ))}
        </div>
        {err && <p style={{ fontSize: 12, color: "#e05a5a", marginBottom: 8 }}>{err}</p>}
        <button style={S.btn("primary")} onClick={handleSave}>{initial ? "Guardar cambios" : "Agregar categoría"}</button>
        <button style={S.btn("secondary")} onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [form, setForm] = useState({ description: "", amount: "", category: "" });
  const [formError, setFormError] = useState("");
  const [catModal, setCatModal] = useState(null);

  const activeCat = form.category || state.categories[0]?.id || "";
  const filtered = state.filter === "all" ? state.expenses : state.expenses.filter((e) => e.category === state.filter);
  const total = state.expenses.reduce((s, e) => s + e.amount, 0);
  const byCat = state.categories.map((c) => ({ ...c, total: state.expenses.filter((e) => e.category === c.id).reduce((s, e) => s + e.amount, 0) })).filter((c) => c.total > 0);
  const maxCat = Math.max(...byCat.map((c) => c.total), 1);
  const getCat = (id) => state.categories.find((c) => c.id === id);

  function handleAdd() {
    if (!form.description.trim()) return setFormError("Agrega una descripción.");
    const amt = parseFloat(form.amount);
    if (!amt || amt <= 0) return setFormError("Ingresa un monto válido.");
    setFormError("");
    dispatch({ type: "ADD_EXPENSE", payload: { id: Date.now(), description: form.description.trim(), amount: amt, category: activeCat, date: new Date().toISOString() } });
    setForm({ description: "", amount: "", category: "" });
  }

  function handleSaveCat(data) {
    if (catModal === "new") dispatch({ type: "ADD_CATEGORY", payload: { id: generateId(), ...data } });
    else dispatch({ type: "UPDATE_CATEGORY", payload: { id: catModal.id, ...data } });
    setCatModal(null);
  }

  const NAV = [
    { view: "home", emoji: "🏠", label: "Inicio" },
    { view: "add", emoji: "➕", label: "Agregar" },
    { view: "history", emoji: "📋", label: "Historial" },
    { view: "categories", emoji: "⚙️", label: "Categ." },
  ];

  return (
    <div style={S.app}>
      <div style={S.header}>
        <p style={S.title}>Mis gastos</p>
        <p style={S.totalAmount}>{formatCurrency(total)}</p>
        <p style={S.totalLabel}>total registrado</p>
      </div>

      <div style={S.divider} />

      {/* HOME */}
      {state.view === "home" && (
        <>
          {byCat.length > 0 && (
            <div style={S.section}>
              <span style={S.sectionLabel}>Por categoría</span>
              {byCat.map((cat) => (
                <div key={cat.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 18, minWidth: 24 }}>{cat.emoji}</span>
                  <div style={{ flex: 1, height: 4, background: "#f0f0ec", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(cat.total / maxCat) * 100}%`, background: "#1a1a1a", borderRadius: 4 }} />
                  </div>
                  <span style={{ fontSize: 12, color: "#aaa", minWidth: 60, textAlign: "right" }}>{formatCurrency(cat.total)}</span>
                </div>
              ))}
            </div>
          )}
          {byCat.length > 0 && <div style={S.divider} />}
          <div style={S.section}>
            <span style={S.sectionLabel}>Recientes</span>
            {state.expenses.length === 0 ? (
              <p style={S.emptyState}>aún no hay gastos<br /><span style={{ fontSize: 28 }}>🌿</span></p>
            ) : state.expenses.slice(0, 5).map((exp) => {
              const cat = getCat(exp.category);
              return (
                <div key={exp.id} style={S.expItem}>
                  <span style={{ fontSize: 22, width: 32, textAlign: "center" }}>{cat?.emoji || "✨"}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, margin: 0 }}>{exp.description}</p>
                    <p style={{ fontSize: 11, color: "#bbb", marginTop: 2 }}>{cat?.label} · {formatDate(exp.date)}</p>
                  </div>
                  <span style={{ fontSize: 15 }}>{formatCurrency(exp.amount)}</span>
                  <button style={S.iconBtn} onClick={() => dispatch({ type: "DELETE_EXPENSE", payload: exp.id })}>✕</button>
                </div>
              );
            })}
            {state.expenses.length > 5 && (
              <p style={{ fontSize: 12, color: "#bbb", textAlign: "center", marginTop: 8, cursor: "pointer" }}
                onClick={() => dispatch({ type: "SET_VIEW", payload: "history" })}>ver todos ({state.expenses.length}) →</p>
            )}
          </div>
        </>
      )}

      {/* ADD */}
      {state.view === "add" && (
        <div style={S.section}>
          <span style={S.sectionLabel}>Nuevo gasto</span>
          <input style={S.input} placeholder="Descripción..." value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()} />
          <input style={S.input} placeholder="Monto..." type="number" min="0" value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()} />
          <span style={{ ...S.sectionLabel, marginTop: 4 }}>Categoría</span>
          {state.categories.length === 0 ? (
            <p style={{ fontSize: 13, color: "#bbb", marginBottom: 16 }}>Primero crea una categoría en ⚙️</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
              {state.categories.map((cat) => (
                <button key={cat.id} style={S.catChip(activeCat === cat.id)} onClick={() => setForm({ ...form, category: cat.id })}>
                  <span style={{ fontSize: 16 }}>{cat.emoji}</span>{cat.label}
                </button>
              ))}
            </div>
          )}
          {formError && <p style={{ fontSize: 12, color: "#e05a5a", marginBottom: 12 }}>{formError}</p>}
          <button style={S.btn("primary")} onClick={handleAdd}>Registrar gasto</button>
          <button style={S.btn("secondary")} onClick={() => dispatch({ type: "SET_VIEW", payload: "home" })}>Cancelar</button>
        </div>
      )}

      {/* HISTORY */}
      {state.view === "history" && (
        <div style={S.section}>
          <span style={S.sectionLabel}>Historial</span>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
            <button style={S.smallBtn(state.filter === "all")} onClick={() => dispatch({ type: "SET_FILTER", payload: "all" })}>Todos</button>
            {state.categories.filter((c) => state.expenses.some((e) => e.category === c.id)).map((cat) => (
              <button key={cat.id} style={S.smallBtn(state.filter === cat.id)} onClick={() => dispatch({ type: "SET_FILTER", payload: cat.id })}>
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
          {filtered.length === 0 ? <p style={S.emptyState}>sin resultados 🌿</p> : filtered.map((exp) => {
            const cat = getCat(exp.category);
            return (
              <div key={exp.id} style={S.expItem}>
                <span style={{ fontSize: 22, width: 32, textAlign: "center" }}>{cat?.emoji || "✨"}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, margin: 0 }}>{exp.description}</p>
                  <p style={{ fontSize: 11, color: "#bbb", marginTop: 2 }}>{cat?.label} · {formatDate(exp.date)}</p>
                </div>
                <span style={{ fontSize: 15 }}>{formatCurrency(exp.amount)}</span>
                <button style={S.iconBtn} onClick={() => dispatch({ type: "DELETE_EXPENSE", payload: exp.id })}>✕</button>
              </div>
            );
          })}
        </div>
      )}

      {/* CATEGORIES */}
      {state.view === "categories" && (
        <div style={S.section}>
          <span style={S.sectionLabel}>Categorías</span>
          <p style={{ fontSize: 12, color: "#bbb", marginTop: -8, marginBottom: 16 }}>
            Toca ✏️ para editar · 🗑️ para eliminar.<br />Eliminar borra también los gastos de esa categoría.
          </p>
          {state.categories.map((cat) => {
            const count = state.expenses.filter((e) => e.category === cat.id).length;
            const catTotal = state.expenses.filter((e) => e.category === cat.id).reduce((s, e) => s + e.amount, 0);
            return (
              <div key={cat.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #f0f0ec" }}>
                <span style={{ fontSize: 24, width: 32, textAlign: "center" }}>{cat.emoji}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, margin: 0 }}>{cat.label}</p>
                  <p style={{ fontSize: 11, color: "#bbb", marginTop: 2 }}>{count} gasto{count !== 1 ? "s" : ""} · {formatCurrency(catTotal)}</p>
                </div>
                <button style={{ ...S.iconBtn, color: "#aaa" }} onClick={() => setCatModal(cat)}>✏️</button>
                <button style={{ ...S.iconBtn, color: "#aaa" }}
                  onClick={() => { if (window.confirm(`¿Eliminar "${cat.label}"?`)) dispatch({ type: "DELETE_CATEGORY", payload: cat.id }); }}>
                  🗑️
                </button>
              </div>
            );
          })}
          <button style={{ ...S.btn("primary"), marginTop: 20 }} onClick={() => setCatModal("new")}>+ Nueva categoría</button>
        </div>
      )}

      {catModal !== null && (
        <CategoryModal initial={catModal === "new" ? null : catModal} onSave={handleSaveCat} onClose={() => setCatModal(null)} />
      )}

      <nav style={S.nav}>
        {NAV.map(({ view, emoji, label }) => (
          <button key={view} style={S.navBtn(state.view === view)} onClick={() => dispatch({ type: "SET_VIEW", payload: view })}>
            <span style={{ fontSize: 20, opacity: state.view === view ? 1 : 0.3 }}>{emoji}</span>
            <span style={S.navLabel(state.view === view)}>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
