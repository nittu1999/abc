const { useState, useEffect, useMemo, useCallback } = React;

// ---------------------------------------------------------------------------
// Minimal inline icon set (no external icon library needed offline)
// ---------------------------------------------------------------------------

function Icon({ size = 17, color, children, viewBox = "0 0 24 24" }) {
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="none"
      stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}
function LayoutDashboard(props) {
  return <Icon {...props}><rect x="3" y="3" width="7" height="9" rx="1.5"></rect><rect x="14" y="3" width="7" height="5" rx="1.5"></rect><rect x="14" y="12" width="7" height="9" rx="1.5"></rect><rect x="3" y="16" width="7" height="5" rx="1.5"></rect></Icon>;
}
function Package(props) {
  return <Icon {...props}><path d="M21 8l-9-5-9 5 9 5 9-5z"></path><path d="M3 8v8l9 5 9-5V8"></path><path d="M12 13v8"></path></Icon>;
}
function ShoppingBag(props) {
  return <Icon {...props}><path d="M6 8h12l-1 12H7L6 8z"></path><path d="M9 8V6a3 3 0 0 1 6 0v2"></path></Icon>;
}
function ChefHat(props) {
  return <Icon {...props}><path d="M7 21h10v-6H7v6z"></path><path d="M6 15a4 4 0 1 1 1-7.9A3.5 3.5 0 0 1 12 4a3.5 3.5 0 0 1 5 3.1A4 4 0 1 1 18 15H6z"></path></Icon>;
}
function Receipt(props) {
  return <Icon {...props}><path d="M5 3h14v18l-2.5-1.5L14 21l-2.5-1.5L9 21l-2.5-1.5L4 21V3"></path><path d="M8 8h8"></path><path d="M8 12h8"></path><path d="M8 16h5"></path></Icon>;
}
function AlertTriangle(props) {
  return <Icon {...props}><path d="M12 3l10 18H2L12 3z"></path><path d="M12 10v4"></path><path d="M12 17.5v.01"></path></Icon>;
}
function Plus(props) {
  return <Icon {...props}><path d="M12 5v14"></path><path d="M5 12h14"></path></Icon>;
}
function Trash2(props) {
  return <Icon {...props}><path d="M4 7h16"></path><path d="M9 7V4h6v3"></path><path d="M6 7l1 13h10l1-13"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></Icon>;
}
function ChevronDown(props) {
  return <Icon {...props}><path d="M6 9l6 6 6-6"></path></Icon>;
}
function ChevronUp(props) {
  return <Icon {...props}><path d="M18 15l-6-6-6 6"></path></Icon>;
}
function Wheat(props) {
  return <Icon {...props}><path d="M12 22V3"></path><path d="M12 8l-3-3M12 8l3-3"></path><path d="M12 13l-3-3M12 13l3-3"></path><path d="M12 18l-3-3M12 18l3-3"></path><path d="M9 22h6"></path></Icon>;
}

// ---------------------------------------------------------------------------
// Minimal dependency-free bar chart (replaces recharts for the offline build)
// ---------------------------------------------------------------------------

function SimpleBarChart({ data }) {
  const W = 640, H = 260, padL = 44, padB = 34, padT = 12, padR = 12;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const values = data.map((d) => d.profit);
  const maxAbs = Math.max(1, ...values.map((v) => Math.abs(v)));
  const zeroY = padT + innerH / 2;
  const barW = Math.min(56, innerW / Math.max(1, data.length) - 16);

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 260, minWidth: 360 }}>
        <line x1={padL} y1={zeroY} x2={W - padR} y2={zeroY} stroke="#E8DFD1" strokeWidth="1" />
        {data.map((d, i) => {
          const slot = innerW / data.length;
          const cx = padL + slot * i + slot / 2;
          const barH = (Math.abs(d.profit) / maxAbs) * (innerH / 2 - 6);
          const y = d.profit >= 0 ? zeroY - barH : zeroY;
          return (
            <g key={i}>
              <rect x={cx - barW / 2} y={y} width={barW} height={Math.max(1, barH)}
                fill={d.profit >= 0 ? "#C68A2E" : "#A63446"} rx="4" />
              <text x={cx} y={H - 10} textAnchor="middle" fontSize="11" fill="#8B7863">{d.name}</text>
              <text x={cx} y={d.profit >= 0 ? y - 6 : y + barH + 14} textAnchor="middle" fontSize="11" fill="#2E2118" fontWeight="600">
                {"\u20B9" + Math.round(d.profit)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}


// ---------------------------------------------------------------------------
// Constants & helpers
// ---------------------------------------------------------------------------

const STORAGE_KEYS = {
  ingredients: "proof:ingredients",
  purchases: "proof:purchases",
  products: "proof:products",
  recipeLines: "proof:recipeLines",
  sales: "proof:sales",
};

const LOGO_ICON_DATA_URI = "data:image/png;base64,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";

const UNIT_OPTIONS = ["kg", "g", "litre", "ml", "dozen", "piece"];

function conversionFactor(unit) {
  if (unit === "kg" || unit === "litre") return 1000;
  if (unit === "dozen") return 12;
  return 1;
}

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

function formatCurrency(n) {
  const v = Number.isFinite(n) ? n : 0;
  const sign = v < 0 ? "-" : "";
  return `${sign}\u20B9${Math.abs(v).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatNum(n, decimals = 1) {
  const v = Number.isFinite(n) ? n : 0;
  return v.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: decimals });
}

function formatPct(n) {
  const v = Number.isFinite(n) ? n : 0;
  return `${(v * 100).toFixed(1)}%`;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

// ---------------------------------------------------------------------------
// Seed data (carried over from the person's existing bakery records)
// ---------------------------------------------------------------------------

function buildSeedIngredients() {
  const rows = [
    ["All-purpose Flour", "g"], ["Granulated Sugar", "g"], ["Butter (unsalted)", "g"],
    ["Eggs", "piece"], ["Cocoa Powder", "g"], ["Baking Powder", "g"], ["Vanilla Extract", "ml"],
    ["Milk", "ml"], ["Chocolate Chips", "g"], ["Salt", "g"], ["Cream Cheese", "g"],
    ["Icing Sugar", "g"], ["Dark Compound Chips", "g"], ["Milk Compound Chips", "g"],
    ["Caster Sugar", "g"], ["Greek Yogurt", "ml"], ["Baking Soda", "g"], ["Couverture Dark", "g"],
    ["Couverture Milk", "g"], ["Ice", "g"], ["White Sugar", "g"], ["Brown Sugar", "g"],
    ["Cardamom Powder", "g"], ["Milk Powder", "g"], ["Banana", "piece"], ["Curd", "ml"],
    ["Pista", "g"], ["Kesar", "g"], ["Double Cream", "ml"], ["Coffee Powder (Davidoff)", "g"],
  ];
  return rows.map(([name, baseUnit]) => ({
    id: uid(), name, baseUnit,
    openingStock: 0,
    reorderLevel: baseUnit === "piece" ? 6 : 100,
  }));
}

function buildSeedPurchases(ingredients) {
  const byName = Object.fromEntries(ingredients.map((i) => [i.name, i.id]));
  const rows = [
    ["All-purpose Flour", "kg", 0.5, 37, "Local wholesale price"],
    ["Granulated Sugar", "kg", 5, 230, ""],
    ["Butter (unsalted)", "kg", 0.5, 320, ""],
    ["Eggs", "dozen", 0.5, 49, "1 dozen = 12 eggs"],
    ["Cocoa Powder", "kg", 1, 650, ""],
    ["Baking Powder", "g", 100, 36, ""],
    ["Vanilla Extract", "ml", 50, 499, ""],
    ["Milk", "litre", 1, 66, ""],
    ["Chocolate Chips", "kg", 1, 720, ""],
    ["Salt", "kg", 1, 30, ""],
    ["Cream Cheese", "kg", 1, 640, ""],
    ["Icing Sugar", "kg", 1, 180, ""],
    ["Dark Compound Chips", "kg", 0.5, 229, ""],
    ["Milk Compound Chips", "kg", 0.5, 305, ""],
    ["Caster Sugar", "kg", 0.5, 60, ""],
    ["Greek Yogurt", "ml", 100, 53, ""],
    ["Baking Soda", "g", 100, 36, ""],
    ["Couverture Dark", "g", 500, 363, ""],
    ["Couverture Milk", "g", 500, 392, ""],
    ["Ice", "kg", 1, 55, ""],
    ["White Sugar", "kg", 1, 63, ""],
    ["Brown Sugar", "g", 800, 194, ""],
    ["Cardamom Powder", "g", 25, 145, ""],
    ["Milk Powder", "g", 400, 255, ""],
    ["Banana", "dozen", 1, 80, ""],
    ["Curd", "litre", 1, 115, ""],
    ["Pista", "g", 250, 750, ""],
    ["Double Cream", "litre", 1, 182, ""],
    ["Coffee Powder (Davidoff)", "g", 100, 713, ""],
  ];
  return rows.map(([name, purchaseUnit, purchaseQty, purchasePrice, notes]) => ({
    id: uid(),
    date: "2026-08-20",
    ingredientId: byName[name],
    purchaseUnit, purchaseQty, purchasePrice,
    notes: notes || "Initial stock/price on setup",
  }));
}

function buildSeedProducts() {
  return [
    { id: uid(), name: "Banana Bread", unitsPerBatch: 1, packagingCost: 5.6, laborHours: 0.5, laborRate: 150, overheadCost: 18, sellingPrice: 480 },
    { id: uid(), name: "Butter Chocochip Bread", unitsPerBatch: 1, packagingCost: 5.6, laborHours: 0.2, laborRate: 150, overheadCost: 18, sellingPrice: 480 },
    { id: uid(), name: "Kesar Loaf Cake", unitsPerBatch: 1, packagingCost: 5.6, laborHours: 0.2, laborRate: 150, overheadCost: 15, sellingPrice: 480 },
    { id: uid(), name: "Frozen Hot Chocolate", unitsPerBatch: 2.2, packagingCost: 4.6, laborHours: 0.2, laborRate: 150, overheadCost: 15, sellingPrice: 150 },
  ];
}

function buildSeedRecipeLines(products, ingredients) {
  const pid = Object.fromEntries(products.map((p) => [p.name, p.id]));
  const iid = Object.fromEntries(ingredients.map((i) => [i.name, i.id]));
  const rows = [
    ["Banana Bread", "All-purpose Flour", 190],
    ["Banana Bread", "White Sugar", 50],
    ["Banana Bread", "Butter (unsalted)", 115],
    ["Banana Bread", "Brown Sugar", 75],
    ["Banana Bread", "Salt", 2.5],
    ["Banana Bread", "Baking Powder", 2.5],
    ["Banana Bread", "Milk Powder", 30],
    ["Banana Bread", "Vanilla Extract", 5],
    ["Banana Bread", "Greek Yogurt", 80],
    ["Banana Bread", "Banana", 3],
    ["Banana Bread", "Milk Compound Chips", 70],
    ["Banana Bread", "Dark Compound Chips", 70],
    ["Butter Chocochip Bread", "All-purpose Flour", 175],
    ["Butter Chocochip Bread", "Milk", 70],
    ["Butter Chocochip Bread", "Butter (unsalted)", 120],
    ["Butter Chocochip Bread", "Greek Yogurt", 120],
    ["Butter Chocochip Bread", "Caster Sugar", 135],
    ["Butter Chocochip Bread", "Baking Soda", 1.25],
    ["Butter Chocochip Bread", "Salt", 2.5],
    ["Butter Chocochip Bread", "Baking Powder", 3.75],
    ["Butter Chocochip Bread", "Milk Compound Chips", 40],
    ["Butter Chocochip Bread", "Dark Compound Chips", 80],
    ["Kesar Loaf Cake", "Butter (unsalted)", 100],
    ["Kesar Loaf Cake", "White Sugar", 90],
    ["Kesar Loaf Cake", "All-purpose Flour", 180],
    ["Kesar Loaf Cake", "Baking Powder", 5],
    ["Kesar Loaf Cake", "Baking Soda", 2.5],
    ["Kesar Loaf Cake", "Milk", 45],
    ["Kesar Loaf Cake", "Pista", 10],
    ["Kesar Loaf Cake", "Curd", 240],
    ["Kesar Loaf Cake", "Cardamom Powder", 3],
    ["Frozen Hot Chocolate", "Couverture Dark", 113],
    ["Frozen Hot Chocolate", "Couverture Milk", 113],
    ["Frozen Hot Chocolate", "Double Cream", 240],
    ["Frozen Hot Chocolate", "White Sugar", 30],
    ["Frozen Hot Chocolate", "Coffee Powder (Davidoff)", 2.5],
    ["Frozen Hot Chocolate", "Vanilla Extract", 2.5],
    ["Frozen Hot Chocolate", "Salt", 5],
    ["Frozen Hot Chocolate", "Ice", 100],
  ];
  return rows.map(([prod, ing, qty]) => ({
    id: uid(), productId: pid[prod], ingredientId: iid[ing], qty,
  }));
}

function buildSeedSales(products) {
  const pid = Object.fromEntries(products.map((p) => [p.name, p.id]));
  const rows = [
    ["Banana Bread", 6, 5],
    ["Butter Chocochip Bread", 2, 2],
    ["Kesar Loaf Cake", 6, 3],
    ["Frozen Hot Chocolate", 6, 6],
  ];
  return rows.map(([prod, made, sold]) => ({
    id: uid(), date: "2026-08-20", productId: pid[prod],
    batchesMade: made, batchesSold: sold, notes: "",
  }));
}

// ---------------------------------------------------------------------------
// Persistence hook
// ---------------------------------------------------------------------------

function useStoredList(key, seedFactory, deps, ready) {
  const [list, setList] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!ready) return;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        setList(JSON.parse(raw));
      } else {
        setList(seedFactory());
      }
    } catch (e) {
      setList(seedFactory());
    }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(list));
    } catch (e) {}
  }, [list, loaded, key]);

  return [list, setList, loaded];
}

// ---------------------------------------------------------------------------
// Small UI atoms
// ---------------------------------------------------------------------------

function TextInput({ value, onChange, type = "text", placeholder, style, ...rest }) {
  return (
    <input
      className="pf-input"
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => {
        if (type !== "number") { onChange(e.target.value); return; }
        const raw = e.target.value;
        onChange(raw === "" ? "" : (Number.isNaN(e.target.valueAsNumber) ? raw : e.target.valueAsNumber));
      }}
      style={style}
      {...rest}
    />
  );
}

function Select({ value, onChange, options, placeholder, style }) {
  return (
    <select className="pf-input" value={value || ""} onChange={(e) => onChange(e.target.value)} style={style}>
      {placeholder && <option value="" disabled>{placeholder}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

function IconBtn({ onClick, title, danger, children }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={"pf-icon-btn" + (danger ? " pf-icon-btn-danger" : "")}
      type="button"
    >
      {children}
    </button>
  );
}

function StatusPill({ status }) {
  return (
    <span className={"pf-pill " + (status === "REORDER" ? "pf-pill-warn" : "pf-pill-ok")}>
      {status === "REORDER" ? "Reorder" : "OK"}
    </span>
  );
}

function RiseMeter({ pct }) {
  // A dough-rise-styled bar: fills left to right, capped 0-100 visually but allows overflow label
  const clamped = Math.max(0, Math.min(1, pct));
  const negative = pct < 0;
  return (
    <div className="pf-rise-track" title={formatPct(pct)}>
      <div
        className={"pf-rise-fill" + (negative ? " pf-rise-fill-neg" : "")}
        style={{ width: `${negative ? 100 : clamped * 100}%` }}
      />
    </div>
  );
}

function KpiCard({ label, value, sub, tone }) {
  return (
    <div className={"pf-kpi" + (tone ? ` pf-kpi-${tone}` : "")}>
      <div className="pf-kpi-label">{label}</div>
      <div className="pf-kpi-value">{value}</div>
      {sub && <div className="pf-kpi-sub">{sub}</div>}
    </div>
  );
}

function EmptyState({ icon, title, body }) {
  return (
    <div className="pf-empty">
      <div className="pf-empty-icon">{icon}</div>
      <div className="pf-empty-title">{title}</div>
      <div className="pf-empty-body">{body}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main App
// ---------------------------------------------------------------------------

function App() {
  const [storageReady, setStorageReady] = useState(false);
  useEffect(() => {
    setStorageReady(typeof window !== "undefined" && !!window.localStorage);
  }, []);

  const [ingredients, setIngredients, ingLoaded] = useStoredList(
    STORAGE_KEYS.ingredients, buildSeedIngredients, [], storageReady
  );
  const [products, setProducts, prodLoaded] = useStoredList(
    STORAGE_KEYS.products, buildSeedProducts, [], storageReady
  );
  const [purchases, setPurchases, purLoaded] = useStoredList(
    STORAGE_KEYS.purchases, () => buildSeedPurchases(ingredients), [], storageReady && ingLoaded
  );
  const [recipeLines, setRecipeLines, recLoaded] = useStoredList(
    STORAGE_KEYS.recipeLines, () => buildSeedRecipeLines(products, ingredients), [],
    storageReady && ingLoaded && prodLoaded
  );
  const [sales, setSales, salesLoaded] = useStoredList(
    STORAGE_KEYS.sales, () => buildSeedSales(products), [], storageReady && prodLoaded
  );

  const allLoaded = ingLoaded && prodLoaded && purLoaded && recLoaded && salesLoaded;

  const [tab, setTab] = useState("dashboard");

  // -------------------------------------------------------------------
  // Derived computations
  // -------------------------------------------------------------------

  const ingredientById = useMemo(
    () => Object.fromEntries(ingredients.map((i) => [i.id, i])),
    [ingredients]
  );
  const productById = useMemo(
    () => Object.fromEntries(products.map((p) => [p.id, p])),
    [products]
  );

  // batches made per product (all-time, from sales log)
  const batchesMadeByProduct = useMemo(() => {
    const m = {};
    for (const s of sales) {
      m[s.productId] = (m[s.productId] || 0) + (Number(s.batchesMade) || 0);
    }
    return m;
  }, [sales]);

  const batchesSoldByProduct = useMemo(() => {
    const m = {};
    for (const s of sales) {
      m[s.productId] = (m[s.productId] || 0) + (Number(s.batchesSold) || 0);
    }
    return m;
  }, [sales]);

  // purchases enriched
  const purchasesEnriched = useMemo(() => {
    return purchases.map((p) => {
      const factor = conversionFactor(p.purchaseUnit);
      const qtyBase = (Number(p.purchaseQty) || 0) * factor;
      const costPerBase = qtyBase > 0 ? (Number(p.purchasePrice) || 0) / qtyBase : 0;
      return { ...p, qtyBase, costPerBase };
    });
  }, [purchases]);

  // total purchased & latest cost per ingredient
  const purchaseAggByIngredient = useMemo(() => {
    const agg = {};
    for (const p of purchasesEnriched) {
      if (!p.ingredientId) continue;
      if (!agg[p.ingredientId]) agg[p.ingredientId] = { totalQty: 0, latestCost: 0, latestDate: null, count: 0 };
      const a = agg[p.ingredientId];
      a.totalQty += p.qtyBase;
      a.count += 1;
      // "latest" = most recent by date string, ties broken by log order (array order)
      if (!a.latestDate || p.date >= a.latestDate) {
        a.latestDate = p.date;
        a.latestCost = p.costPerBase;
      }
    }
    return agg;
  }, [purchasesEnriched]);

  // recipe lines enriched with live cost
  const recipeLinesEnriched = useMemo(() => {
    return recipeLines.map((r) => {
      const ing = ingredientById[r.ingredientId];
      const costPerUnit = ing ? (purchaseAggByIngredient[r.ingredientId]?.latestCost || 0) : 0;
      const lineCost = (Number(r.qty) || 0) * costPerUnit;
      return { ...r, ingredient: ing, costPerUnit, lineCost };
    });
  }, [recipeLines, ingredientById, purchaseAggByIngredient]);

  // total qty used per ingredient, all-time (qty per batch * total batches made of that product)
  const usedByIngredient = useMemo(() => {
    const agg = {};
    for (const r of recipeLinesEnriched) {
      const madeQty = batchesMadeByProduct[r.productId] || 0;
      const used = (Number(r.qty) || 0) * madeQty;
      agg[r.ingredientId] = (agg[r.ingredientId] || 0) + used;
    }
    return agg;
  }, [recipeLinesEnriched, batchesMadeByProduct]);

  // full inventory rows
  const inventoryRows = useMemo(() => {
    return ingredients.map((ing) => {
      const purchased = purchaseAggByIngredient[ing.id]?.totalQty || 0;
      const cost = purchaseAggByIngredient[ing.id]?.latestCost || 0;
      const used = usedByIngredient[ing.id] || 0;
      const currentStock = (Number(ing.openingStock) || 0) + purchased - used;
      const stockValue = currentStock * cost;
      const status = currentStock <= (Number(ing.reorderLevel) || 0) ? "REORDER" : "OK";
      return { ...ing, purchased, cost, used, currentStock, stockValue, status };
    });
  }, [ingredients, purchaseAggByIngredient, usedByIngredient]);

  const totalInventoryValue = useMemo(
    () => inventoryRows.reduce((s, r) => s + r.stockValue, 0),
    [inventoryRows]
  );
  const reorderCount = useMemo(
    () => inventoryRows.filter((r) => r.status === "REORDER").length,
    [inventoryRows]
  );

  // product economics
  const productRows = useMemo(() => {
    return products.map((p) => {
      const lines = recipeLinesEnriched.filter((r) => r.productId === p.id);
      const ingredientCost = lines.reduce((s, l) => s + l.lineCost, 0);
      const laborCost = (Number(p.laborHours) || 0) * (Number(p.laborRate) || 0);
      const totalCostPerBatch = ingredientCost + (Number(p.packagingCost) || 0) + laborCost + (Number(p.overheadCost) || 0);
      const unitsPerBatch = Number(p.unitsPerBatch) || 1;
      const costPerUnit = totalCostPerBatch / unitsPerBatch;
      const sellingPrice = Number(p.sellingPrice) || 0;
      const profitPerUnit = sellingPrice - costPerUnit;
      const marginPct = sellingPrice > 0 ? profitPerUnit / sellingPrice : 0;
      const batchesMade = batchesMadeByProduct[p.id] || 0;
      const batchesSold = batchesSoldByProduct[p.id] || 0;
      const unitsSold = batchesSold * unitsPerBatch;
      const unitsMade = batchesMade * unitsPerBatch;
      const revenueCollected = unitsSold * sellingPrice;
      const profitCollected = unitsSold * profitPerUnit;
      return {
        ...p, lines, ingredientCost, laborCost, totalCostPerBatch, costPerUnit,
        profitPerUnit, marginPct, batchesMade, batchesSold, unitsMade, unitsSold,
        revenueCollected, profitCollected,
      };
    });
  }, [products, recipeLinesEnriched, batchesMadeByProduct, batchesSoldByProduct]);

  const totals = useMemo(() => {
    const totalCost = productRows.reduce((s, p) => s + p.totalCostPerBatch, 0);
    const totalIngredientCost = productRows.reduce((s, p) => s + p.ingredientCost, 0);
    const totalRevenue = productRows.reduce((s, p) => s + p.revenueCollected, 0);
    const totalProfitCollected = productRows.reduce((s, p) => s + p.profitCollected, 0);
    const pricedProducts = productRows.filter((p) => p.sellingPrice > 0);
    const avgMargin = pricedProducts.length
      ? pricedProducts.reduce((s, p) => s + p.marginPct, 0) / pricedProducts.length
      : 0;
    const mostProfitable = productRows.length
      ? productRows.reduce((a, b) => (b.profitPerUnit > a.profitPerUnit ? b : a))
      : null;
    const leastProfitable = productRows.length
      ? productRows.reduce((a, b) => (b.profitPerUnit < a.profitPerUnit ? b : a))
      : null;
    return { totalCost, totalIngredientCost, totalRevenue, totalProfitCollected, avgMargin, mostProfitable, leastProfitable };
  }, [productRows]);

  // -------------------------------------------------------------------
  // Mutators
  // -------------------------------------------------------------------

  const addIngredient = useCallback((name) => {
    if (!name || !name.trim()) return;
    setIngredients((prev) => [...prev, { id: uid(), name: name.trim(), baseUnit: "g", openingStock: 0, reorderLevel: 100 }]);
  }, [setIngredients]);

  const updateIngredient = useCallback((id, patch) => {
    setIngredients((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }, [setIngredients]);

  const deleteIngredient = useCallback((id) => {
    setIngredients((prev) => prev.filter((i) => i.id !== id));
    setPurchases((prev) => prev.filter((p) => p.ingredientId !== id));
    setRecipeLines((prev) => prev.filter((r) => r.ingredientId !== id));
  }, [setIngredients, setPurchases, setRecipeLines]);

  const addPurchase = useCallback((purchase) => {
    setPurchases((prev) => [...prev, { id: uid(), ...purchase }]);
  }, [setPurchases]);

  const deletePurchase = useCallback((id) => {
    setPurchases((prev) => prev.filter((p) => p.id !== id));
  }, [setPurchases]);

  const addProduct = useCallback((name) => {
    if (!name || !name.trim()) return;
    setProducts((prev) => [...prev, {
      id: uid(), name: name.trim(), unitsPerBatch: 1, packagingCost: 0,
      laborHours: 0, laborRate: 150, overheadCost: 0, sellingPrice: 0,
    }]);
  }, [setProducts]);

  const updateProduct = useCallback((id, patch) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, [setProducts]);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setRecipeLines((prev) => prev.filter((r) => r.productId !== id));
    setSales((prev) => prev.filter((s) => s.productId !== id));
  }, [setProducts, setRecipeLines, setSales]);

  const addRecipeLine = useCallback((productId, ingredientId, qty) => {
    if (!productId || !ingredientId) return;
    setRecipeLines((prev) => [...prev, { id: uid(), productId, ingredientId, qty: Number(qty) || 0 }]);
  }, [setRecipeLines]);

  const updateRecipeLine = useCallback((id, patch) => {
    setRecipeLines((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }, [setRecipeLines]);

  const deleteRecipeLine = useCallback((id) => {
    setRecipeLines((prev) => prev.filter((r) => r.id !== id));
  }, [setRecipeLines]);

  const addSale = useCallback((sale) => {
    setSales((prev) => [...prev, { id: uid(), ...sale }]);
  }, [setSales]);

  const deleteSale = useCallback((id) => {
    setSales((prev) => prev.filter((s) => s.id !== id));
  }, [setSales]);

  const clearAllData = useCallback(() => {
    const newIngredients = buildSeedIngredients();
    const newProducts = buildSeedProducts();
    setIngredients(newIngredients);
    setProducts(newProducts);
    setPurchases(buildSeedPurchases(newIngredients));
    setRecipeLines(buildSeedRecipeLines(newProducts, newIngredients));
    setSales(buildSeedSales(newProducts));
  }, [setIngredients, setProducts, setPurchases, setRecipeLines, setSales]);

  // -------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------

  const NAV = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={17} /> },
    { id: "inventory", label: "Inventory", icon: <Package size={17} /> },
    { id: "purchases", label: "Purchases", icon: <ShoppingBag size={17} /> },
    { id: "products", label: "Recipes & Pricing", icon: <ChefHat size={17} /> },
    { id: "sales", label: "Sales", icon: <Receipt size={17} /> },
  ];

  return (
    <div className="pf-root">
      <style>{CSS}</style>

      <header className="pf-header">
        <div className="pf-brand">
          <div className="pf-brand-mark"><img src={LOGO_ICON_DATA_URI} alt="" className="pf-brand-mark-img" /></div>
          <div>
            <div className="pf-brand-name">THS Oven</div>
            <div className="pf-brand-tag">The Hearth Studio — bakery ops</div>
          </div>
        </div>
        <nav className="pf-nav">
          {NAV.map((n) => (
            <button
              key={n.id}
              className={"pf-nav-btn" + (tab === n.id ? " pf-nav-btn-active" : "")}
              onClick={() => setTab(n.id)}
              type="button"
            >
              {n.icon}
              <span>{n.label}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="pf-main">
        {!allLoaded ? (
          <div className="pf-loading">Loading your bakery data…</div>
        ) : (
          <>
            {tab === "dashboard" && (
              <DashboardTab
                totals={totals}
                productRows={productRows}
                inventoryRows={inventoryRows}
                totalInventoryValue={totalInventoryValue}
                reorderCount={reorderCount}
                setTab={setTab}
              />
            )}
            {tab === "inventory" && (
              <InventoryTab
                rows={inventoryRows}
                onAdd={addIngredient}
                onUpdate={updateIngredient}
                onDelete={deleteIngredient}
              />
            )}
            {tab === "purchases" && (
              <PurchasesTab
                purchases={purchasesEnriched}
                ingredients={ingredients}
                onAdd={addPurchase}
                onDelete={deletePurchase}
              />
            )}
            {tab === "products" && (
              <ProductsTab
                productRows={productRows}
                ingredients={ingredients}
                onAddProduct={addProduct}
                onUpdateProduct={updateProduct}
                onDeleteProduct={deleteProduct}
                onAddLine={addRecipeLine}
                onUpdateLine={updateRecipeLine}
                onDeleteLine={deleteRecipeLine}
              />
            )}
            {tab === "sales" && (
              <SalesTab
                sales={sales}
                products={products}
                productRows={productRows}
                onAdd={addSale}
                onDelete={deleteSale}
              />
            )}
          </>
        )}
      </main>

      <footer className="pf-footer">
        <span>All amounts in ₹. Data is saved automatically on this device.</span>
        <button className="pf-link-btn" type="button" onClick={() => {
          if (window.confirm("Reset all data back to the starting sample? This cannot be undone.")) {
            clearAllData();
          }
        }}>Reset to sample data</button>
      </footer>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------

function DashboardTab({ totals, productRows, inventoryRows, totalInventoryValue, reorderCount, setTab }) {
  const chartData = productRows.map((p) => ({
    name: p.name.length > 14 ? p.name.slice(0, 13) + "…" : p.name,
    profit: Number(p.profitPerUnit.toFixed(2)),
  }));
  const reorderList = inventoryRows.filter((r) => r.status === "REORDER").slice(0, 6);

  return (
    <div className="pf-stack">
      <section className="pf-grid-kpi">
        <KpiCard label="Products" value={productRows.length} />
        <KpiCard label="Total cost / batch (all)" value={formatCurrency(totals.totalCost)} />
        <KpiCard label="Profit collected" value={formatCurrency(totals.totalProfitCollected)} tone="green" />
        <KpiCard label="Average margin" value={formatPct(totals.avgMargin)} />
        <KpiCard label="Inventory value" value={formatCurrency(totalInventoryValue)} />
        <KpiCard
          label="Items to reorder"
          value={reorderCount}
          tone={reorderCount > 0 ? "warn" : "green"}
        />
      </section>

      <section className="pf-grid-2">
        <div className="pf-card">
          <div className="pf-card-title">Profit per unit by product</div>
          {chartData.length ? (
            <SimpleBarChart data={chartData} />
          ) : (
            <EmptyState icon={<ChefHat size={28} />} title="No products yet" body="Add a product in Recipes & Pricing to see profit here." />
          )}
        </div>

        <div className="pf-card">
          <div className="pf-card-title">Needs reordering</div>
          {reorderList.length ? (
            <ul className="pf-reorder-list">
              {reorderList.map((r) => (
                <li key={r.id}>
                  <AlertTriangle size={15} color="#A63446" />
                  <span className="pf-reorder-name">{r.name}</span>
                  <span className="pf-reorder-stock">{formatNum(r.currentStock)} {r.baseUnit} left</span>
                </li>
              ))}
              {inventoryRows.filter((r) => r.status === "REORDER").length > 6 && (
                <li className="pf-reorder-more" onClick={() => setTab("inventory")}>
                  +{inventoryRows.filter((r) => r.status === "REORDER").length - 6} more — view Inventory
                </li>
              )}
            </ul>
          ) : (
            <EmptyState icon={<Package size={28} />} title="Stock looks healthy" body="No ingredients are below their reorder level right now." />
          )}
        </div>
      </section>

      <section className="pf-card">
        <div className="pf-card-title">Product summary</div>
        <div className="pf-table-wrap">
          <table className="pf-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Cost / unit</th>
                <th>Selling price</th>
                <th>Profit / unit</th>
                <th>Margin</th>
                <th>Batches made</th>
                <th>Batches sold</th>
                <th>Profit collected</th>
              </tr>
            </thead>
            <tbody>
              {productRows.map((p) => (
                <tr key={p.id}>
                  <td className="pf-td-strong">{p.name}</td>
                  <td>{formatCurrency(p.costPerUnit)}</td>
                  <td>{formatCurrency(p.sellingPrice)}</td>
                  <td className={p.profitPerUnit >= 0 ? "pf-text-pos" : "pf-text-neg"}>{formatCurrency(p.profitPerUnit)}</td>
                  <td>
                    <div className="pf-margin-cell">
                      <RiseMeter pct={p.marginPct} />
                      <span>{formatPct(p.marginPct)}</span>
                    </div>
                  </td>
                  <td>{formatNum(p.batchesMade, 0)}</td>
                  <td>{formatNum(p.batchesSold, 0)}</td>
                  <td className={p.profitCollected >= 0 ? "pf-text-pos" : "pf-text-neg"}>{formatCurrency(p.profitCollected)}</td>
                </tr>
              ))}
              {!productRows.length && (
                <tr><td colSpan={8}><EmptyState icon={<ChefHat size={24} />} title="No products yet" body="Head to Recipes & Pricing to add your first one." /></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Inventory
// ---------------------------------------------------------------------------

function InventoryTab({ rows, onAdd, onUpdate, onDelete }) {
  const [newName, setNewName] = useState("");
  return (
    <div className="pf-stack">
      <div className="pf-card">
        <div className="pf-card-title-row">
          <div>
            <div className="pf-card-title">Ingredient inventory</div>
            <div className="pf-card-sub">Set your current stock and reorder level once — everything else updates automatically as you log purchases and batches made.</div>
          </div>
        </div>
        <div className="pf-table-wrap">
          <table className="pf-table">
            <thead>
              <tr>
                <th>Ingredient</th>
                <th>Base unit</th>
                <th>Opening stock</th>
                <th>Purchased</th>
                <th>Used</th>
                <th>Current stock</th>
                <th>Current cost / unit</th>
                <th>Stock value</th>
                <th>Reorder level</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="pf-td-strong">{r.name}</td>
                  <td>
                    <Select
                      value={r.baseUnit}
                      onChange={(v) => onUpdate(r.id, { baseUnit: v })}
                      options={[{ value: "g", label: "g" }, { value: "ml", label: "ml" }, { value: "piece", label: "piece" }]}
                      style={{ width: 72 }}
                    />
                  </td>
                  <td>
                    <TextInput
                      type="number" value={r.openingStock}
                      onChange={(v) => onUpdate(r.id, { openingStock: v })}
                      style={{ width: 80 }}
                    />
                  </td>
                  <td className="pf-td-muted">{formatNum(r.purchased)}</td>
                  <td className="pf-td-muted">{formatNum(r.used)}</td>
                  <td className="pf-td-strong">{formatNum(r.currentStock)}</td>
                  <td className="pf-td-muted">{formatCurrency(r.cost)}</td>
                  <td className="pf-td-muted">{formatCurrency(r.stockValue)}</td>
                  <td>
                    <TextInput
                      type="number" value={r.reorderLevel}
                      onChange={(v) => onUpdate(r.id, { reorderLevel: v })}
                      style={{ width: 80 }}
                    />
                  </td>
                  <td><StatusPill status={r.status} /></td>
                  <td><IconBtn danger title="Delete ingredient" onClick={() => onDelete(r.id)}><Trash2 size={15} /></IconBtn></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pf-add-row">
          <TextInput placeholder="New ingredient name…" value={newName} onChange={setNewName} style={{ width: 240 }} />
          <button
            className="pf-btn"
            type="button"
            onClick={() => { onAdd(newName); setNewName(""); }}
          >
            <Plus size={15} /> Add ingredient
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Purchases
// ---------------------------------------------------------------------------

function PurchasesTab({ purchases, ingredients, onAdd, onDelete }) {
  const [form, setForm] = useState({
    date: todayISO(), ingredientId: "", purchaseUnit: "kg", purchaseQty: "", purchasePrice: "", notes: "",
  });
  const ingredientById = Object.fromEntries(ingredients.map((i) => [i.id, i]));

  const sorted = [...purchases].sort((a, b) => (a.date < b.date ? 1 : -1));

  const submit = () => {
    if (!form.ingredientId || !form.purchaseQty || !form.purchasePrice) return;
    onAdd({
      date: form.date, ingredientId: form.ingredientId, purchaseUnit: form.purchaseUnit,
      purchaseQty: Number(form.purchaseQty), purchasePrice: Number(form.purchasePrice), notes: form.notes,
    });
    setForm({ date: todayISO(), ingredientId: "", purchaseUnit: "kg", purchaseQty: "", purchasePrice: "", notes: "" });
  };

  return (
    <div className="pf-stack">
      <div className="pf-card">
        <div className="pf-card-title">Log a new purchase</div>
        <div className="pf-card-sub">Every restock you add here updates that ingredient's price and stock everywhere in the app.</div>
        <div className="pf-purchase-form">
          <TextInput type="date" value={form.date} onChange={(v) => setForm((f) => ({ ...f, date: v }))} />
          <Select
            placeholder="Ingredient…"
            value={form.ingredientId}
            onChange={(v) => setForm((f) => ({ ...f, ingredientId: v }))}
            options={ingredients.map((i) => ({ value: i.id, label: i.name }))}
            style={{ width: 200 }}
          />
          <Select
            value={form.purchaseUnit}
            onChange={(v) => setForm((f) => ({ ...f, purchaseUnit: v }))}
            options={UNIT_OPTIONS.map((u) => ({ value: u, label: u }))}
            style={{ width: 92 }}
          />
          <TextInput type="number" placeholder="Qty" value={form.purchaseQty} onChange={(v) => setForm((f) => ({ ...f, purchaseQty: v }))} style={{ width: 90 }} />
          <TextInput type="number" placeholder="Price ₹" value={form.purchasePrice} onChange={(v) => setForm((f) => ({ ...f, purchasePrice: v }))} style={{ width: 100 }} />
          <TextInput placeholder="Notes / supplier" value={form.notes} onChange={(v) => setForm((f) => ({ ...f, notes: v }))} style={{ width: 180 }} />
          <button className="pf-btn" type="button" onClick={submit}><Plus size={15} /> Add purchase</button>
        </div>
      </div>

      <div className="pf-card">
        <div className="pf-card-title">Purchase history</div>
        <div className="pf-table-wrap">
          <table className="pf-table">
            <thead>
              <tr>
                <th>Date</th><th>Ingredient</th><th>Qty</th><th>Price</th>
                <th>Cost / base unit</th><th>Notes</th><th></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((p) => (
                <tr key={p.id}>
                  <td className="pf-td-muted">{p.date}</td>
                  <td className="pf-td-strong">{ingredientById[p.ingredientId]?.name || "—"}</td>
                  <td>{p.purchaseQty} {p.purchaseUnit}</td>
                  <td>{formatCurrency(p.purchasePrice)}</td>
                  <td className="pf-td-muted">{formatCurrency(p.costPerBase)}</td>
                  <td className="pf-td-muted">{p.notes}</td>
                  <td><IconBtn danger title="Delete purchase" onClick={() => onDelete(p.id)}><Trash2 size={15} /></IconBtn></td>
                </tr>
              ))}
              {!sorted.length && (
                <tr><td colSpan={7}><EmptyState icon={<ShoppingBag size={24} />} title="No purchases logged yet" body="Add your first restock above." /></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Products (recipes + pricing)
// ---------------------------------------------------------------------------

function ProductsTab({ productRows, ingredients, onAddProduct, onUpdateProduct, onDeleteProduct, onAddLine, onUpdateLine, onDeleteLine }) {
  const [newProductName, setNewProductName] = useState("");
  const [expanded, setExpanded] = useState(() => new Set());

  const toggle = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return (
    <div className="pf-stack">
      {productRows.map((p) => (
        <ProductCard
          key={p.id}
          p={p}
          ingredients={ingredients}
          isOpen={expanded.has(p.id)}
          onToggle={() => toggle(p.id)}
          onUpdateProduct={onUpdateProduct}
          onDeleteProduct={onDeleteProduct}
          onAddLine={onAddLine}
          onUpdateLine={onUpdateLine}
          onDeleteLine={onDeleteLine}
        />
      ))}

      <div className="pf-card">
        <div className="pf-add-row">
          <TextInput placeholder="New product name…" value={newProductName} onChange={setNewProductName} style={{ width: 260 }} />
          <button
            className="pf-btn"
            type="button"
            onClick={() => { onAddProduct(newProductName); setNewProductName(""); }}
          >
            <Plus size={15} /> Add product
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ p, ingredients, isOpen, onToggle, onUpdateProduct, onDeleteProduct, onAddLine, onUpdateLine, onDeleteLine }) {
  const [lineForm, setLineForm] = useState({ ingredientId: "", qty: "" });
  const ingredientById = Object.fromEntries(ingredients.map((i) => [i.id, i]));

  const submitLine = () => {
    if (!lineForm.ingredientId || !lineForm.qty) return;
    onAddLine(p.id, lineForm.ingredientId, Number(lineForm.qty));
    setLineForm({ ingredientId: "", qty: "" });
  };

  return (
    <div className="pf-card">
      <div className="pf-product-head">
        <button className="pf-expand-btn" type="button" onClick={onToggle}>
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          <span className="pf-product-name">{p.name}</span>
        </button>
        <div className="pf-product-stats">
          <div><span className="pf-stat-label">Cost / unit</span><span>{formatCurrency(p.costPerUnit)}</span></div>
          <div><span className="pf-stat-label">Selling price</span><span>{formatCurrency(p.sellingPrice)}</span></div>
          <div><span className="pf-stat-label">Profit / unit</span><span className={p.profitPerUnit >= 0 ? "pf-text-pos" : "pf-text-neg"}>{formatCurrency(p.profitPerUnit)}</span></div>
          <div className="pf-product-margin"><RiseMeter pct={p.marginPct} /><span>{formatPct(p.marginPct)}</span></div>
        </div>
        <IconBtn danger title="Delete product" onClick={() => onDeleteProduct(p.id)}><Trash2 size={15} /></IconBtn>
      </div>

      {isOpen && (
        <div className="pf-product-body">
          <div className="pf-field-grid">
            <label>Units per batch
              <TextInput type="number" value={p.unitsPerBatch} onChange={(v) => onUpdateProduct(p.id, { unitsPerBatch: v })} />
            </label>
            <label>Packaging cost / batch (₹)
              <TextInput type="number" value={p.packagingCost} onChange={(v) => onUpdateProduct(p.id, { packagingCost: v })} />
            </label>
            <label>Labour hours / batch
              <TextInput type="number" value={p.laborHours} onChange={(v) => onUpdateProduct(p.id, { laborHours: v })} />
            </label>
            <label>Labour rate (₹/hr)
              <TextInput type="number" value={p.laborRate} onChange={(v) => onUpdateProduct(p.id, { laborRate: v })} />
            </label>
            <label>Overhead / batch (₹)
              <TextInput type="number" value={p.overheadCost} onChange={(v) => onUpdateProduct(p.id, { overheadCost: v })} />
            </label>
            <label>Selling price / unit (₹)
              <TextInput type="number" value={p.sellingPrice} onChange={(v) => onUpdateProduct(p.id, { sellingPrice: v })} />
            </label>
          </div>

          <div className="pf-recipe-summary">
            <span>Ingredient cost / batch: <strong>{formatCurrency(p.ingredientCost)}</strong></span>
            <span>Labour cost / batch: <strong>{formatCurrency(p.laborCost)}</strong></span>
            <span>Total cost / batch: <strong>{formatCurrency(p.totalCostPerBatch)}</strong></span>
          </div>

          <div className="pf-card-title" style={{ marginTop: 6 }}>Recipe</div>
          <div className="pf-table-wrap">
            <table className="pf-table">
              <thead>
                <tr><th>Ingredient</th><th>Qty / batch</th><th>Unit</th><th>Cost / unit</th><th>Line cost</th><th></th></tr>
              </thead>
              <tbody>
                {p.lines.map((l) => (
                  <tr key={l.id}>
                    <td className="pf-td-strong">{l.ingredient?.name || "—"}</td>
                    <td>
                      <TextInput type="number" value={l.qty} onChange={(v) => onUpdateLine(l.id, { qty: v })} style={{ width: 80 }} />
                    </td>
                    <td className="pf-td-muted">{l.ingredient?.baseUnit || "—"}</td>
                    <td className="pf-td-muted">{formatCurrency(l.costPerUnit)}</td>
                    <td className="pf-td-muted">{formatCurrency(l.lineCost)}</td>
                    <td><IconBtn danger title="Remove ingredient" onClick={() => onDeleteLine(l.id)}><Trash2 size={15} /></IconBtn></td>
                  </tr>
                ))}
                {!p.lines.length && (
                  <tr><td colSpan={6}><EmptyState icon={<Wheat size={22} />} title="No ingredients added" body="Add the ingredients used in this recipe below." /></td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="pf-add-row">
            <Select
              placeholder="Ingredient…"
              value={lineForm.ingredientId}
              onChange={(v) => setLineForm((f) => ({ ...f, ingredientId: v }))}
              options={ingredients.map((i) => ({ value: i.id, label: `${i.name} (${i.baseUnit})` }))}
              style={{ width: 240 }}
            />
            <TextInput type="number" placeholder="Qty" value={lineForm.qty} onChange={(v) => setLineForm((f) => ({ ...f, qty: v }))} style={{ width: 90 }} />
            <button className="pf-btn" type="button" onClick={submitLine}><Plus size={15} /> Add ingredient</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sales
// ---------------------------------------------------------------------------

function SalesTab({ sales, products, productRows, onAdd, onDelete }) {
  const [form, setForm] = useState({ date: todayISO(), productId: "", batchesMade: "", batchesSold: "", notes: "" });
  const productById = Object.fromEntries(products.map((p) => [p.id, p]));
  const rowByProduct = Object.fromEntries(productRows.map((p) => [p.id, p]));

  const submit = () => {
    if (!form.productId) return;
    onAdd({
      date: form.date, productId: form.productId,
      batchesMade: Number(form.batchesMade) || 0, batchesSold: Number(form.batchesSold) || 0,
      notes: form.notes,
    });
    setForm({ date: todayISO(), productId: "", batchesMade: "", batchesSold: "", notes: "" });
  };

  const sorted = [...sales].sort((a, b) => (a.date < b.date ? 1 : -1));
  const combined = sales.reduce((acc, s) => {
    const p = rowByProduct[s.productId];
    acc.made += Number(s.batchesMade) || 0;
    acc.sold += Number(s.batchesSold) || 0;
    if (p) {
      const unitsPerBatch = Number(p.unitsPerBatch) || 1;
      acc.revenue += (Number(s.batchesSold) || 0) * unitsPerBatch * p.sellingPrice;
      acc.profit += (Number(s.batchesSold) || 0) * unitsPerBatch * p.profitPerUnit;
    }
    return acc;
  }, { made: 0, sold: 0, revenue: 0, profit: 0 });

  return (
    <div className="pf-stack">
      <div className="pf-card">
        <div className="pf-card-title">Log batches made &amp; sold</div>
        <div className="pf-card-sub">Add an entry every time you bake or sell — for an event, a market stall, or a regular day.</div>
        <div className="pf-purchase-form">
          <TextInput type="date" value={form.date} onChange={(v) => setForm((f) => ({ ...f, date: v }))} />
          <Select
            placeholder="Product…"
            value={form.productId}
            onChange={(v) => setForm((f) => ({ ...f, productId: v }))}
            options={products.map((p) => ({ value: p.id, label: p.name }))}
            style={{ width: 200 }}
          />
          <TextInput type="number" placeholder="Batches made" value={form.batchesMade} onChange={(v) => setForm((f) => ({ ...f, batchesMade: v }))} style={{ width: 110 }} />
          <TextInput type="number" placeholder="Batches sold" value={form.batchesSold} onChange={(v) => setForm((f) => ({ ...f, batchesSold: v }))} style={{ width: 110 }} />
          <TextInput placeholder="Notes / event" value={form.notes} onChange={(v) => setForm((f) => ({ ...f, notes: v }))} style={{ width: 180 }} />
          <button className="pf-btn" type="button" onClick={submit}><Plus size={15} /> Add entry</button>
        </div>
      </div>

      <section className="pf-grid-kpi">
        <KpiCard label="Batches made (all)" value={formatNum(combined.made, 0)} />
        <KpiCard label="Batches sold (all)" value={formatNum(combined.sold, 0)} />
        <KpiCard label="Revenue collected" value={formatCurrency(combined.revenue)} />
        <KpiCard label="Profit collected" value={formatCurrency(combined.profit)} tone="green" />
      </section>

      <div className="pf-card">
        <div className="pf-card-title">Sales log</div>
        <div className="pf-table-wrap">
          <table className="pf-table">
            <thead>
              <tr>
                <th>Date</th><th>Product</th><th>Batches made</th><th>Batches sold</th>
                <th>Revenue</th><th>Profit</th><th>Notes</th><th></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((s) => {
                const p = rowByProduct[s.productId];
                const unitsPerBatch = p ? (Number(p.unitsPerBatch) || 1) : 1;
                const revenue = p ? (Number(s.batchesSold) || 0) * unitsPerBatch * p.sellingPrice : 0;
                const profit = p ? (Number(s.batchesSold) || 0) * unitsPerBatch * p.profitPerUnit : 0;
                return (
                  <tr key={s.id}>
                    <td className="pf-td-muted">{s.date}</td>
                    <td className="pf-td-strong">{productById[s.productId]?.name || "—"}</td>
                    <td>{s.batchesMade}</td>
                    <td>{s.batchesSold}</td>
                    <td>{formatCurrency(revenue)}</td>
                    <td className={profit >= 0 ? "pf-text-pos" : "pf-text-neg"}>{formatCurrency(profit)}</td>
                    <td className="pf-td-muted">{s.notes}</td>
                    <td><IconBtn danger title="Delete entry" onClick={() => onDelete(s.id)}><Trash2 size={15} /></IconBtn></td>
                  </tr>
                );
              })}
              {!sorted.length && (
                <tr><td colSpan={8}><EmptyState icon={<Receipt size={24} />} title="No sales logged yet" body="Add your first batch above to start tracking revenue and profit." /></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');
:root {
  --pf-bg: #F8F4EE;
  --pf-surface: #FFFFFF;
  --pf-ink: #632535;
  --pf-muted: #97765A;
  --pf-border: #E8DFC9;
  --pf-gold: #836048;
  --pf-gold-soft: #EFE4D8;
  --pf-berry: #A63446;
  --pf-berry-soft: #F5D9DC;
  --pf-sage: #4C7A5D;
  --pf-sage-soft: #DCEAE1;
}
.pf-root {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif;
  background: var(--pf-bg);
  color: #2E2118;
  min-height: 100%;
  display: flex;
  flex-direction: column;
}
.pf-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  padding: 18px 22px;
  border-bottom: 1px solid var(--pf-border);
  background: var(--pf-surface);
}
.pf-brand { display: flex; align-items: center; gap: 10px; }
.pf-brand-mark {
  width: 42px; height: 42px; border-radius: 11px;
  background: var(--pf-ink);
  display: flex; align-items: center; justify-content: center;
  overflow: hidden; flex-shrink: 0;
}
.pf-brand-mark-img { width: 30px; height: 30px; object-fit: contain; }
.pf-brand-name {
  font-family: "Playfair Display", Georgia, "Times New Roman", serif;
  font-size: 21px; font-weight: 700; line-height: 1.1; letter-spacing: 0.2px;
  color: var(--pf-ink);
}
.pf-brand-tag { font-size: 11.5px; color: var(--pf-muted); margin-top: 1px; }
.pf-nav { display: flex; gap: 4px; flex-wrap: wrap; }
.pf-nav-btn {
  display: flex; align-items: center; gap: 6px;
  padding: 8px 12px; border-radius: 8px; border: 1px solid transparent;
  background: transparent; color: var(--pf-muted); font-size: 13px; font-weight: 600;
  cursor: pointer; transition: background 0.15s, color 0.15s;
}
.pf-nav-btn:hover { background: var(--pf-bg); color: var(--pf-ink); }
.pf-nav-btn-active { background: var(--pf-ink); color: #FFF8EC; }
.pf-nav-btn-active:hover { background: var(--pf-ink); color: #FFF8EC; }

.pf-main { flex: 1; padding: 22px; max-width: 1180px; width: 100%; margin: 0 auto; box-sizing: border-box; }
.pf-loading { padding: 60px; text-align: center; color: var(--pf-muted); }
.pf-stack { display: flex; flex-direction: column; gap: 18px; }

.pf-grid-kpi { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }
.pf-kpi { background: var(--pf-surface); border: 1px solid var(--pf-border); border-radius: 12px; padding: 14px 16px; }
.pf-kpi-label { font-size: 11.5px; color: var(--pf-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.4px; }
.pf-kpi-value { font-size: 22px; font-weight: 700; margin-top: 4px; font-family: "Playfair Display", Georgia, serif; }
.pf-kpi-sub { font-size: 11px; color: var(--pf-muted); margin-top: 2px; }
.pf-kpi-green .pf-kpi-value { color: var(--pf-sage); }
.pf-kpi-warn .pf-kpi-value { color: var(--pf-berry); }

.pf-grid-2 { display: grid; grid-template-columns: 1.4fr 1fr; gap: 16px; }
@media (max-width: 860px) { .pf-grid-2 { grid-template-columns: 1fr; } }

.pf-card { background: var(--pf-surface); border: 1px solid var(--pf-border); border-radius: 14px; padding: 18px; }
.pf-card-title { font-weight: 700; font-size: 15px; font-family: "Playfair Display", Georgia, serif; }
.pf-card-sub { font-size: 12.5px; color: var(--pf-muted); margin-top: 3px; margin-bottom: 10px; }
.pf-card-title-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }

.pf-table-wrap { overflow-x: auto; }
.pf-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.pf-table th {
  text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.3px;
  color: var(--pf-muted); font-weight: 700; padding: 8px 10px; border-bottom: 1px solid var(--pf-border);
  white-space: nowrap;
}
.pf-table td { padding: 7px 10px; border-bottom: 1px solid #F1EAE0; vertical-align: middle; white-space: nowrap; }
.pf-table tr:last-child td { border-bottom: none; }
.pf-td-strong { font-weight: 600; }
.pf-td-muted { color: var(--pf-muted); }
.pf-text-pos { color: var(--pf-sage); font-weight: 600; }
.pf-text-neg { color: var(--pf-berry); font-weight: 600; }

.pf-input {
  font-family: inherit; font-size: 13px; padding: 6px 8px; border-radius: 7px;
  border: 1px solid var(--pf-border); background: #FFFDF9; color: var(--pf-ink);
  outline: none; width: 100%; box-sizing: border-box;
}
.pf-input:focus { border-color: var(--pf-gold); box-shadow: 0 0 0 3px var(--pf-gold-soft); }

.pf-icon-btn {
  border: none; background: transparent; color: var(--pf-muted); cursor: pointer;
  padding: 5px; border-radius: 6px; display: inline-flex;
}
.pf-icon-btn:hover { background: var(--pf-bg); }
.pf-icon-btn-danger:hover { background: var(--pf-berry-soft); color: var(--pf-berry); }

.pf-pill { font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
.pf-pill-ok { background: var(--pf-sage-soft); color: var(--pf-sage); }
.pf-pill-warn { background: var(--pf-berry-soft); color: var(--pf-berry); }

.pf-rise-track { width: 70px; height: 7px; border-radius: 999px; background: #F1EAE0; overflow: hidden; }
.pf-rise-fill { height: 100%; background: linear-gradient(90deg, var(--pf-gold), #DDA53F); border-radius: 999px; transition: width 0.3s; }
.pf-rise-fill-neg { background: var(--pf-berry); }
.pf-margin-cell { display: flex; align-items: center; gap: 8px; }
.pf-margin-cell span:last-child { font-size: 12px; color: var(--pf-muted); min-width: 40px; }

.pf-add-row { display: flex; gap: 8px; align-items: center; margin-top: 12px; flex-wrap: wrap; }
.pf-purchase-form { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.pf-btn {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--pf-ink); color: #FFF8EC; border: none; border-radius: 8px;
  padding: 8px 14px; font-size: 13px; font-weight: 700; cursor: pointer;
}
.pf-btn:hover { background: #40301F; }

.pf-empty { text-align: center; padding: 26px 10px; color: var(--pf-muted); white-space: normal; }
.pf-empty-icon { display: flex; justify-content: center; margin-bottom: 8px; opacity: 0.6; }
.pf-empty-title { font-weight: 700; color: var(--pf-ink); font-size: 13.5px; }
.pf-empty-body { font-size: 12.5px; margin-top: 3px; }

.pf-reorder-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 9px; }
.pf-reorder-list li { display: flex; align-items: center; gap: 8px; font-size: 13px; }
.pf-reorder-name { font-weight: 600; flex: 1; }
.pf-reorder-stock { font-size: 12px; color: var(--pf-muted); }
.pf-reorder-more { color: var(--pf-gold); font-weight: 600; cursor: pointer; font-size: 12.5px; }

.pf-product-head { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.pf-expand-btn {
  display: flex; align-items: center; gap: 8px; background: none; border: none; cursor: pointer;
  color: var(--pf-ink); flex: 1; min-width: 160px;
}
.pf-product-name { font-family: "Playfair Display", Georgia, serif; font-weight: 700; font-size: 16px; }
.pf-product-stats { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; }
.pf-stat-label { display: block; font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.3px; color: var(--pf-muted); }
.pf-product-margin { display: flex; align-items: center; gap: 8px; font-size: 13px; }

.pf-product-body { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--pf-border); }
.pf-field-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom: 14px; }
.pf-field-grid label { display: flex; flex-direction: column; gap: 4px; font-size: 11.5px; color: var(--pf-muted); font-weight: 600; }
.pf-recipe-summary { display: flex; gap: 20px; flex-wrap: wrap; font-size: 12.5px; color: var(--pf-muted); margin-bottom: 4px; }
.pf-recipe-summary strong { color: var(--pf-ink); }

.pf-footer {
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
  padding: 14px 22px; font-size: 11.5px; color: var(--pf-muted); border-top: 1px solid var(--pf-border);
}
.pf-link-btn { background: none; border: none; color: var(--pf-muted); text-decoration: underline; cursor: pointer; font-size: 11.5px; }
.pf-link-btn:hover { color: var(--pf-ink); }
`;


// ---------------------------------------------------------------------------
// Mount
// ---------------------------------------------------------------------------
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
