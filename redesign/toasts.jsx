/* Lightweight global toast system — confirmation feedback for actions. */
const _toastSubs = [];
function toast(o) { _toastSubs.forEach((f) => f(o)); }

function ToastHost() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const f = (o) => {
      const id = Date.now() + Math.random();
      setItems((s) => [...s.slice(-3), { ...o, id }]);
      setTimeout(() => setItems((s) => s.filter((x) => x.id !== id)), o.duration || 3600);
    };
    _toastSubs.push(f);
    return () => { const i = _toastSubs.indexOf(f); if (i >= 0) _toastSubs.splice(i, 1); };
  }, []);
  const MAP = {
    success: ['check', '#1F7A4D', '#DEF2EC'],
    info: ['bell', '#16607A', '#DBF1F8'],
    warn: ['alertTriangle', '#B25E00', '#FFF3E0'],
    error: ['x', '#B0102E', '#FCE4E8'],
  };
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex w-[330px] flex-col gap-2">
      {items.map((it) => {
        const c = MAP[it.type || 'success'];
        return (
          <div key={it.id} className="toast-in pointer-events-auto flex items-start gap-3 rounded-xl border border-[#DCE1E9] bg-white/95 p-3 shadow-[0_12px_32px_rgba(11,30,63,0.14)] backdrop-blur-sm">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full" style={{ background: c[2], color: c[1] }}><Icon name={c[0]} className="h-4 w-4" strokeWidth={2.5} /></span>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-[13px] font-semibold leading-tight text-zinc-900">{it.title}</p>
              {it.desc && <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{it.desc}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
window.toast = toast;
window.ToastHost = ToastHost;
