import { useMemo, useState } from 'react';
import { Check, Minus, Plus, RefreshCw, Trash2, Wifi, WifiOff } from 'lucide-react';
import { STORE_PRESETS, type PresetId } from '../data/catalog';

interface CartEntry {
  itemId: string;
  quantity: number;
}

interface CompletedSale {
  id: string;
  storeName: string;
  timestamp: string;
  subtotal: number;
  tax: number;
  tip: number;
  total: number;
  itemCount: number;
  status: 'paid' | 'queued';
  lines: { name: string; quantity: number; lineTotal: number }[];
}

const TIP_OPTIONS = [0, 10, 15, 20];

function formatMoney(value: number) {
  return `$${value.toFixed(2)}`;
}

export function InteractiveDemo() {
  const [presetId, setPresetId] = useState<PresetId>('cafe');
  const [cart, setCart] = useState<CartEntry[]>([
    { itemId: 'c1', quantity: 2 },
    { itemId: 'c5', quantity: 1 },
  ]);
  const [tipPct, setTipPct] = useState<number>(10);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [stockOverrides, setStockOverrides] = useState<Record<string, number>>({});
  const [stage, setStage] = useState<'register' | 'tapping' | 'receipt'>('register');
  const [lastReceipt, setLastReceipt] = useState<CompletedSale | null>(null);
  const [queuedSales, setQueuedSales] = useState<CompletedSale[]>([]);
  const [syncedCount, setSyncedCount] = useState<number>(0);

  const preset = STORE_PRESETS[presetId];

  const handlePresetChange = (nextId: PresetId) => {
    setPresetId(nextId);
    const nextPreset = STORE_PRESETS[nextId];
    setCart([{ itemId: nextPreset.items[0].id, quantity: 1 }]);
    setStage('register');
    setLastReceipt(null);
  };

  const getAvailableStock = (itemId: string, baseStock: number) => {
    return stockOverrides[itemId] ?? baseStock;
  };

  const addItem = (itemId: string) => {
    if (stage !== 'register') return;
    const item = preset.items.find((entry) => entry.id === itemId);
    if (!item) return;
    const currentInCart = cart.find((entry) => entry.itemId === itemId)?.quantity ?? 0;
    const stock = getAvailableStock(itemId, item.stock);
    if (currentInCart >= stock) return;

    setCart((prev) => {
      const existing = prev.find((entry) => entry.itemId === itemId);
      if (existing) {
        return prev.map((entry) =>
          entry.itemId === itemId ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { itemId, quantity: 1 }];
    });
  };

  const updateQty = (itemId: string, delta: number) => {
    const item = preset.items.find((entry) => entry.id === itemId);
    if (!item) return;
    const stock = getAvailableStock(itemId, item.stock);

    setCart((prev) =>
      prev
        .map((entry) => {
          if (entry.itemId !== itemId) return entry;
          const next = entry.quantity + delta;
          return { ...entry, quantity: Math.min(next, stock) };
        })
        .filter((entry) => entry.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
    setStage('register');
  };

  const summary = useMemo(() => {
    const lines = cart
      .map((entry) => {
        const item = preset.items.find((i) => i.id === entry.itemId);
        if (!item) return null;
        return {
          item,
          quantity: entry.quantity,
          lineTotal: item.price * entry.quantity,
        };
      })
      .filter((line): line is { item: typeof preset.items[number]; quantity: number; lineTotal: number } => line !== null);

    const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const tax = subtotal * preset.taxRate;
    const tip = (subtotal * tipPct) / 100;
    const total = subtotal + tax + tip;
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);

    return { lines, subtotal, tax, tip, total, itemCount };
  }, [cart, preset, tipPct]);

  const handleCharge = () => {
    if (summary.lines.length === 0 || stage !== 'register') return;
    setStage('tapping');

    window.setTimeout(() => {
      const receiptId = `ST-${String(Math.floor(1040 + Math.random() * 8900))}`;
      const timeLabel = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());

      const sale: CompletedSale = {
        id: receiptId,
        storeName: preset.storeName,
        timestamp: timeLabel,
        subtotal: summary.subtotal,
        tax: summary.tax,
        tip: summary.tip,
        total: summary.total,
        itemCount: summary.itemCount,
        status: isOffline ? 'queued' : 'paid',
        lines: summary.lines.map((line) => ({
          name: line.item.name,
          quantity: line.quantity,
          lineTotal: line.lineTotal,
        })),
      };

      setStockOverrides((prev) => {
        const next = { ...prev };
        for (const line of summary.lines) {
          const current = next[line.item.id] ?? line.item.stock;
          next[line.item.id] = Math.max(0, current - line.quantity);
        }
        return next;
      });

      if (isOffline) {
        setQueuedSales((prev) => [sale, ...prev]);
      }

      setLastReceipt(sale);
      setCart([]);
      setStage('receipt');
    }, 650);
  };

  const handleSyncQueue = () => {
    if (queuedSales.length === 0) return;
    const count = queuedSales.length;
    setQueuedSales([]);
    setIsOffline(false);
    setSyncedCount((prev) => prev + count);
    setLastReceipt((prev) =>
      prev && prev.status === 'queued' ? { ...prev, status: 'paid' } : prev
    );
  };

  return (
    <section id="demo" className="py-16 md:py-24 border-b border-line bg-surface">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-ink-soft mb-2">
              Interactive preview
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink text-balance">
              Test the register right here.
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Tap items to build an order, toggle offline mode to test local queuing, and ring up a contactless receipt—exactly how staff work on the floor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Choose business preset"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-subtle border border-line"
            >
              {(Object.keys(STORE_PRESETS) as PresetId[]).map((id) => {
                const active = presetId === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => handlePresetChange(id)}
                    className={`h-9 px-3.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-surface text-ink border border-line'
                        : 'text-ink-muted hover:text-ink border border-transparent'
                    }`}
                  >
                    {STORE_PRESETS[id].label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsOffline((prev) => !prev)}
              className={`inline-flex items-center gap-2 h-11 px-4 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                isOffline
                  ? 'bg-ink text-white border-ink'
                  : 'bg-surface text-ink border-line hover:bg-subtle'
              }`}
            >
              {isOffline ? (
                <>
                  <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
                  Offline mode on
                </>
              ) : (
                <>
                  <Wifi className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  Simulate offline
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Product Quick-Tap Catalog */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-canvas border border-line rounded-xl p-6">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
                <div>
                  <h3 className="text-base font-semibold text-ink">{preset.storeName}</h3>
                  <p className="text-xs text-ink-soft">
                    {preset.location} · Tax {(preset.taxRate * 100).toFixed(0)}% · Tap any item to add
                  </p>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {isOffline ? 'Local queue active' : 'Live sync'}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {preset.items.map((item) => {
                  const inCart = cart.find((entry) => entry.itemId === item.id)?.quantity ?? 0;
                  const available = getAvailableStock(item.id, item.stock);
                  const soldOut = available === 0;
                  const maxed = inCart >= available;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={soldOut || maxed || stage !== 'register'}
                      onClick={() => addItem(item.id)}
                      className={`text-left p-4 rounded-lg border transition-colors flex flex-col justify-between min-h-[104px] ${
                        soldOut
                          ? 'bg-subtle/60 border-line text-ink-soft cursor-not-allowed'
                          : inCart > 0
                          ? 'bg-surface border-accent hover:bg-accent-soft/40'
                          : 'bg-surface border-line hover:border-line-strong'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 w-full">
                        <span className="text-xs text-ink-soft">{item.category}</span>
                        <span className="font-mono text-xs text-ink-soft tabular-nums">
                          {soldOut ? 'Out' : `${available - inCart} left`}
                        </span>
                      </div>
                      <div className="mt-4 flex items-baseline justify-between gap-3 w-full">
                        <span className="text-sm font-semibold text-ink">{item.name}</span>
                        <span className="font-mono text-sm font-medium text-ink tabular-nums">
                          {formatMoney(item.price)}
                        </span>
                      </div>
                      {inCart > 0 && (
                        <span className="mt-2 text-xs font-medium text-accent tabular-nums">
                          {inCart} in order
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {(queuedSales.length > 0 || syncedCount > 0) && (
              <div className="mt-6 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-ink-muted">
                  {queuedSales.length > 0 ? (
                    <span className="font-medium text-ink tabular-nums">
                      {queuedSales.length} offline {queuedSales.length === 1 ? 'sale' : 'sales'} queued locally ({formatMoney(queuedSales.reduce((s, x) => s + x.total, 0))})
                    </span>
                  ) : (
                    <span className="text-accent font-medium tabular-nums">
                      All queued sales synced ({syncedCount} reconciled)
                    </span>
                  )}
                </div>
                {queuedSales.length > 0 && (
                  <button
                    type="button"
                    onClick={handleSyncQueue}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-medium text-white bg-ink hover:bg-ink/90 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reconnect and sync
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: Mobile Phone Checkout Frame */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-xl border border-line-strong bg-surface p-6 flex flex-col justify-between min-h-[470px]">
              {stage === 'receipt' && lastReceipt ? (
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-line">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center shrink-0">
                          <Check className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            {lastReceipt.status === 'queued'
                              ? 'Saved offline to queue'
                              : 'Payment approved'}
                          </p>
                          <p className="font-mono text-xs text-ink-soft tabular-nums">
                            {lastReceipt.id} · {lastReceipt.timestamp}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-ink-muted">
                        {lastReceipt.status === 'queued' ? 'Pending sync' : 'Settled'}
                      </span>
                    </div>

                    <div className="py-5 space-y-2.5 border-b border-dashed border-line-strong">
                      {lastReceipt.lines.map((line) => (
                        <div
                          key={line.name}
                          className="flex items-center justify-between text-sm text-ink"
                        >
                          <span>
                            <span className="font-mono text-xs text-ink-soft mr-2 tabular-nums">
                              {line.quantity}x
                            </span>
                            {line.name}
                          </span>
                          <span className="font-mono tabular-nums">
                            {formatMoney(line.lineTotal)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="py-4 space-y-1.5 text-sm">
                      <div className="flex justify-between text-ink-muted">
                        <span>Subtotal</span>
                        <span className="font-mono tabular-nums">
                          {formatMoney(lastReceipt.subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-ink-muted">
                        <span>Tax</span>
                        <span className="font-mono tabular-nums">
                          {formatMoney(lastReceipt.tax)}
                        </span>
                      </div>
                      <div className="flex justify-between text-ink-muted">
                        <span>Tip</span>
                        <span className="font-mono tabular-nums">
                          {formatMoney(lastReceipt.tip)}
                        </span>
                      </div>
                      <div className="pt-2.5 mt-2 border-t border-line flex justify-between text-base font-semibold text-ink">
                        <span>Total</span>
                        <span className="font-mono tabular-nums">
                          {formatMoney(lastReceipt.total)}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-ink-soft leading-relaxed">
                      {lastReceipt.status === 'queued'
                        ? 'Stored with AES-256 encryption on this device. Click "Reconnect and sync" to settle once signal returns.'
                        : 'SMS and email receipt ready. Inventory counts updated automatically.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStage('register')}
                    className="mt-6 w-full h-11 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors"
                  >
                    Start new order
                  </button>
                </div>
              ) : stage === 'tapping' ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-12">
                  <div className="w-16 h-16 rounded-full border-2 border-accent flex items-center justify-center mb-5">
                    <span className="w-10 h-10 rounded-full bg-accent-soft flex items-center justify-center font-mono text-xs font-semibold text-accent">
                      NFC
                    </span>
                  </div>
                  <p className="font-display text-xl font-bold text-ink">
                    {isOffline ? 'Encrypting sale locally' : 'Reading contactless card'}
                  </p>
                  <p className="mt-2 font-mono text-lg font-medium text-ink-muted tabular-nums">
                    {formatMoney(summary.total)}
                  </p>
                  <p className="mt-3 text-xs text-ink-soft max-w-xs">
                    Hold card or wallet near the top edge of the phone.
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
                      <div>
                        <p className="text-sm font-semibold text-ink">Current order</p>
                        <p className="text-xs text-ink-soft tabular-nums">
                          {summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'}
                        </p>
                      </div>
                      {cart.length > 0 && (
                        <button
                          type="button"
                          onClick={clearCart}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft hover:text-ink transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Clear
                        </button>
                      )}
                    </div>

                    {summary.lines.length === 0 ? (
                      <div className="py-12 text-center">
                        <p className="text-sm font-medium text-ink-muted">Order is empty</p>
                        <p className="mt-1 text-xs text-ink-soft">
                          Select any item on the left to build a sample sale.
                        </p>
                      </div>
                    ) : (
                      <ul className="divide-y divide-line max-h-[210px] overflow-y-auto pr-1">
                        {summary.lines.map(({ item, quantity, lineTotal }) => (
                          <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-ink truncate">{item.name}</p>
                              <p className="font-mono text-xs text-ink-soft tabular-nums">
                                {formatMoney(item.price)} each
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-8 h-8 rounded-md border border-line flex items-center justify-center text-ink hover:bg-subtle transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <span className="font-mono text-xs font-medium text-ink w-5 text-center tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-8 h-8 rounded-md border border-line flex items-center justify-center text-ink hover:bg-subtle transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <span className="font-mono text-sm font-medium text-ink w-16 text-right tabular-nums">
                                {formatMoney(lineTotal)}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 border-t border-line">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-medium text-ink-muted">Tip</span>
                      <div className="flex items-center gap-1">
                        {TIP_OPTIONS.map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => setTipPct(pct)}
                            className={`h-8 px-2.5 text-xs font-mono font-medium rounded-md border transition-colors tabular-nums ${
                              tipPct === pct
                                ? 'bg-ink text-white border-ink'
                                : 'bg-canvas text-ink-muted border-line hover:text-ink'
                            }`}
                          >
                            {pct}%
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-ink-muted mb-4">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="font-mono tabular-nums">{formatMoney(summary.subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax ({(preset.taxRate * 100).toFixed(0)}%)</span>
                        <span className="font-mono tabular-nums">{formatMoney(summary.tax)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tip ({tipPct}%)</span>
                        <span className="font-mono tabular-nums">{formatMoney(summary.tip)}</span>
                      </div>
                      <div className="pt-2 flex justify-between text-base font-semibold text-ink">
                        <span>Total due</span>
                        <span className="font-mono tabular-nums">{formatMoney(summary.total)}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={summary.lines.length === 0}
                      onClick={handleCharge}
                      className="w-full h-11 rounded-lg bg-accent hover:bg-accent-hover disabled:bg-line disabled:text-ink-soft disabled:cursor-not-allowed text-white text-sm font-medium transition-colors font-mono tabular-nums"
                    >
                      {summary.lines.length === 0
                        ? 'Add items to charge'
                        : isOffline
                        ? `Queue offline ${formatMoney(summary.total)}`
                        : `Tap to pay ${formatMoney(summary.total)}`}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
