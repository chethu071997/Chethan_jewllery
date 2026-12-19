import React, { useMemo, useState } from "react";

const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(n) || 0);

const number = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

export default function App() {
  const [shopName, setShopName] = useState("ಚೇತನ್ ಜ್ಯುವೆಲ್ಲರ್ಸ್");
  const [customer, setCustomer] = useState("");
  const [mobile, setMobile] = useState("");
  const [billNo, setBillNo] = useState("1");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const [goldRate24, setGoldRate24] = useState("15000");
  const [purity, setPurity] = useState("22");
  const [weight, setWeight] = useState("");
  const [makingPerGram, setMakingPerGram] = useState("0");
  const [wastagePercent, setWastagePercent] = useState("0");
  const [extraAmount, setExtraAmount] = useState("0");
  const [gstEnabled, setGstEnabled] = useState(true);

  const [oldGoldEnabled, setOldGoldEnabled] = useState(false);
  const [oldWeight, setOldWeight] = useState("");
  const [oldPurity, setOldPurity] = useState("22");
  const [oldDeduction, setOldDeduction] = useState("0");

  const [itemName, setItemName] = useState("");
  const [notes, setNotes] = useState("");

  const calc = useMemo(() => {
    const rate24 = number(goldRate24);
    const goldRate = rate24 * (number(purity) / 24);
    const goldValue = number(weight) * goldRate;
    const making = number(weight) * number(makingPerGram);
    const wastageWeight = number(weight) * (number(wastagePercent) / 100);
    const wastageValue = wastageWeight * goldRate;
    const extra = number(extraAmount);
    const taxable = goldValue + making + wastageValue + extra;
    const gst = gstEnabled ? taxable * 0.03 : 0;

    const oldRate = rate24 * (number(oldPurity) / 24);
    const oldGross = oldGoldEnabled ? number(oldWeight) * oldRate : 0;
    const deduction = oldGoldEnabled ? oldGross * (number(oldDeduction) / 100) : 0;
    const oldNet = oldGross - deduction;
    const total = taxable + gst;
    const payable = Math.max(0, total - oldNet);

    return {
      goldRate,
      goldValue,
      making,
      wastageWeight,
      wastageValue,
      extra,
      taxable,
      gst,
      total,
      oldRate,
      oldGross,
      deduction,
      oldNet,
      payable,
    };
  }, [
    goldRate24, purity, weight, makingPerGram, wastagePercent, extraAmount,
    gstEnabled, oldGoldEnabled, oldWeight, oldPurity, oldDeduction,
  ]);

  const reset = () => {
    setCustomer(""); setMobile(""); setItemName(""); setWeight("");
    setMakingPerGram("0"); setWastagePercent("0"); setExtraAmount("0");
    setOldGoldEnabled(false); setOldWeight(""); setOldPurity("22");
    setOldDeduction("0"); setNotes("");
  };

  return (
    <main className="app">
      <style>{`
        *{box-sizing:border-box} body{margin:0;background:#f4f6f8;font-family:Arial,"Noto Sans Kannada",sans-serif;color:#202733}
        .app{max-width:1050px;margin:0 auto;padding:22px}.top{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:18px}
        h1{font-size:25px;margin:0;color:#7b4b13} h2{font-size:18px;margin:0 0 14px;color:#69400e}
        .sub{color:#697586;font-size:13px;margin-top:5px}.card{background:white;border:1px solid #e3e7ec;border-radius:13px;padding:18px;margin:14px 0;box-shadow:0 2px 8px #16203308}
        .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.field{display:flex;flex-direction:column;gap:6px}
        label{font-size:13px;color:#475467;font-weight:600}input,select,textarea{width:100%;border:1px solid #cfd6df;border-radius:8px;padding:10px 11px;font-size:15px;background:white;color:#17202b;min-width:0}
        input:focus,select:focus,textarea:focus{outline:2px solid #e9c58d;border-color:#b77a2b}
        .hint{font-size:12px;color:#687385}.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.check{display:flex;align-items:center;gap:8px;font-size:14px}.check input{width:auto}
        .conversion{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px}.kbox{background:#fff8ed;border:1px solid #f0dfc4;border-radius:9px;padding:10px;text-align:center}
        .kbox b{display:block;font-size:14px;color:#77470f}.kbox span{font-size:12px;color:#6b7280}
        .summary{display:grid;grid-template-columns:1fr auto;gap:9px 15px;font-size:14px}.summary .total{font-weight:700;font-size:18px;border-top:1px solid #e4e7ec;padding-top:12px;margin-top:4px}
        .pay{background:#fff6e8;border:1px solid #edcf9f;border-radius:10px;padding:15px;margin-top:15px;display:flex;justify-content:space-between;gap:10px;align-items:center}
        .pay strong{font-size:23px;color:#874d08}.buttons{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}
        button{border:0;border-radius:8px;padding:11px 16px;font-weight:700;cursor:pointer;background:#87520f;color:white;font-size:14px}
        button.secondary{background:#e9edf2;color:#263342}button:active{transform:translateY(1px)}
        .invoice{display:none}.muted{color:#667085}.foot{font-size:12px;color:#667085;margin-top:12px}
        @media(max-width:700px){.app{padding:12px}.grid{grid-template-columns:1fr 1fr}.conversion{grid-template-columns:repeat(3,1fr)}}
        @media(max-width:440px){.grid{grid-template-columns:1fr}.conversion{grid-template-columns:repeat(2,1fr)}}
        @media print{body{background:white}.app{max-width:none;padding:0}.no-print{display:none!important}.card{box-shadow:none;break-inside:avoid}.invoice{display:block}.app{font-size:12px}}
      `}</style>

      <div className="top">
        <div>
          <h1>{shopName}</h1>
          <div className="sub">ಚಿನ್ನ ಮತ್ತು ಬೆಳ್ಳಿ ಬಿಲ್ಲಿಂಗ್</div>
        </div>
        <div className="row no-print">
          <button className="secondary" onClick={() => window.print()}>ಬಿಲ್ ಪ್ರಿಂಟ್ / PDF</button>
          <button className="secondary" onClick={reset}>ಹೊಸ ಬಿಲ್</button>
        </div>
      </div>

      <section className="card">
        <h2>ಅಂಗಡಿ ಮತ್ತು ಗ್ರಾಹಕರ ವಿವರ</h2>
        <div className="grid">
          <div className="field"><label>ಅಂಗಡಿ ಹೆಸರು</label><input value={shopName} onChange={e=>setShopName(e.target.value)} /></div>
          <div className="field"><label>ಬಿಲ್ ಸಂಖ್ಯೆ</label><input value={billNo} onChange={e=>setBillNo(e.target.value)} /></div>
          <div className="field"><label>ದಿನಾಂಕ</label><input type="date" value={date} onChange={e=>setDate(e.target.value)} /></div>
          <div className="field"><label>ಗ್ರಾಹಕರ ಹೆಸರು</label><input placeholder="Customer name" value={customer} onChange={e=>setCustomer(e.target.value)} /></div>
          <div className="field"><label>ಮೊಬೈಲ್ ಸಂಖ್ಯೆ</label><input inputMode="numeric" placeholder="Mobile number" value={mobile} onChange={e=>setMobile(e.target.value)} /></div>
          <div className="field"><label>ಆಭರಣದ ಹೆಸರು</label><input placeholder="ಉದಾ: Chain / Ring" value={itemName} onChange={e=>setItemName(e.target.value)} /></div>
        </div>
      </section>

      <section className="card">
        <h2>ಚಿನ್ನದ ದರ ಮತ್ತು ಕ್ಯಾರೆಟ್ ಪರಿವರ್ತನೆ</h2>
        <div className="grid">
          <div className="field"><label>24 ಕ್ಯಾರೆಟ್ ದರ (₹ / ಗ್ರಾಂ)</label><input type="number" min="0" value={goldRate24} onChange={e=>setGoldRate24(e.target.value)} /></div>
          <div className="field"><label>ಬಿಲ್ಲಿನ ಚಿನ್ನದ ಕ್ಯಾರೆಟ್</label><select value={purity} onChange={e=>setPurity(e.target.value)}><option value="24">24K (999)</option><option value="22">22K (916)</option><option value="20">20K</option><option value="18">18K (750)</option><option value="14">14K</option></select></div>
          <div className="field"><label>ಆಯ್ದ ಕ್ಯಾರೆಟ್ ದರ</label><input readOnly value={money(calc.goldRate) + " / ಗ್ರಾಂ"} /></div>
        </div>
        <div className="conversion">
          {[24,22,20,18,14].map(k=><div className="kbox" key={k}><b>{k}K</b><span>{money(number(goldRate24)*k/24)} / ಗ್ರಾಂ</span></div>)}
        </div>
        <div className="hint" style={{marginTop:9}}>ಲೆಕ್ಕಾಚಾರ: 24K ದರ × ಕ್ಯಾರೆಟ್ ÷ 24. ಇದು ಅಂದಾಜು ಪರಿವರ್ತನೆ; ಅಂಗಡಿಯ ನಿಗದಿತ ದರವನ್ನು ಕೈಯಾರೆ ಬದಲಾಯಿಸಬಹುದು.</div>
      </section>

      <section className="card">
        <h2>ಹೊಸ ಚಿನ್ನದ ಬಿಲ್ ವಿವರ</h2>
        <div className="grid">
          <div className="field"><label>ಚಿನ್ನದ ತೂಕ (ಗ್ರಾಂ)</label><input type="number" min="0" step="0.001" value={weight} onChange={e=>setWeight(e.target.value)} placeholder="ಉದಾ: 10.500" /></div>
          <div className="field"><label>ಮೇಕಿಂಗ್ ಚಾರ್ಜ್ (₹ / ಗ್ರಾಂ)</label><input type="number" min="0" value={makingPerGram} onChange={e=>setMakingPerGram(e.target.value)} /></div>
          <div className="field"><label>ವೇಸ್ಟೇಜ್ (%)</label><input type="number" min="0" step="0.01" value={wastagePercent} onChange={e=>setWastagePercent(e.target.value)} /></div>
          <div className="field"><label>ಹೆಚ್ಚುವರಿ ಮೊತ್ತ (₹)</label><input type="number" min="0" value={extraAmount} onChange={e=>setExtraAmount(e.target.value)} /></div>
          <div className="field"><label>GST</label><label className="check"><input type="checkbox" checked={gstEnabled} onChange={e=>setGstEnabled(e.target.checked)} /> 3% GST ಸೇರಿಸಿ</label></div>
        </div>
      </section>

      <section className="card">
        <div className="row" style={{justifyContent:"space-between"}}>
          <h2 style={{margin:0}}>ಹಳೆಯ ಚಿನ್ನ ಕಡಿತ (Old Gold Less)</h2>
          <label className="check"><input type="checkbox" checked={oldGoldEnabled} onChange={e=>setOldGoldEnabled(e.target.checked)} /> ಹಳೆಯ ಚಿನ್ನ ಸೇರಿಸಿ</label>
        </div>
        {oldGoldEnabled && <div className="grid" style={{marginTop:14}}>
          <div className="field"><label>ಹಳೆಯ ಚಿನ್ನದ ತೂಕ (ಗ್ರಾಂ)</label><input type="number" min="0" step="0.001" value={oldWeight} onChange={e=>setOldWeight(e.target.value)} /></div>
          <div className="field"><label>ಹಳೆಯ ಚಿನ್ನದ ಕ್ಯಾರೆಟ್</label><select value={oldPurity} onChange={e=>setOldPurity(e.target.value)}><option value="24">24K (999)</option><option value="22">22K (916)</option><option value="20">20K</option><option value="18">18K (750)</option><option value="14">14K</option></select></div>
          <div className="field"><label>ಕಡಿತ (%)</label><input type="number" min="0" max="100" step="0.01" value={oldDeduction} onChange={e=>setOldDeduction(e.target.value)} /></div>
          <div className="field"><label>ಹಳೆಯ ಚಿನ್ನದ ದರ (₹ / ಗ್ರಾಂ)</label><input readOnly value={money(calc.oldRate)} /></div>
          <div className="field"><label>ಕಡಿತಕ್ಕೂ ಮುಂಚಿನ ಮೊತ್ತ</label><input readOnly value={money(calc.oldGross)} /></div>
          <div className="field"><label>ಕಡಿತದ ಮೊತ್ತ</label><input readOnly value={money(calc.deduction)} /></div>
        </div>}
      </section>

      <section className="card">
        <h2>ಬಿಲ್ ಲೆಕ್ಕಾಚಾರ</h2>
        <div className="summary">
          <span>ಚಿನ್ನದ ಮೊತ್ತ ({number(weight).toFixed(3)} ಗ್ರಾಂ)</span><b>{money(calc.goldValue)}</b>
          <span>ಮೇಕಿಂಗ್ ಚಾರ್ಜ್</span><b>{money(calc.making)}</b>
          <span>ವೇಸ್ಟೇಜ್ ತೂಕ</span><b>{calc.wastageWeight.toFixed(3)} ಗ್ರಾಂ</b>
          <span>ವೇಸ್ಟೇಜ್ ಮೊತ್ತ</span><b>{money(calc.wastageValue)}</b>
          <span>ಹೆಚ್ಚುವರಿ ಮೊತ್ತ</span><b>{money(calc.extra)}</b>
          <span>ಉಪಮೊತ್ತ</span><b>{money(calc.taxable)}</b>
          <span>GST (3%) {gstEnabled ? "" : "— ಅನ್ವಯಿಸಿಲ್ಲ"}</span><b>{money(calc.gst)}</b>
          <span className="total">ಒಟ್ಟು ಮೊತ್ತ</span><b className="total">{money(calc.total)}</b>
          {oldGoldEnabled && <><span>ಹಳೆಯ ಚಿನ್ನದ ಮೌಲ್ಯ ಕಡಿತ</span><b>− {money(calc.oldNet)}</b></>}
        </div>
        <div className="pay"><b>ಗ್ರಾಹಕರು ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ</b><strong>{money(calc.payable)}</strong></div>
        <div className="field" style={{marginTop:14}}><label>ಟಿಪ್ಪಣಿ</label><textarea rows="2" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ..." /></div>
        <div className="buttons no-print">
          <button onClick={()=>window.print()}>ಬಿಲ್ ಪ್ರಿಂಟ್ / PDF</button>
          <button className="secondary" onClick={reset}>ಹೊಸ ಬಿಲ್ ಪ್ರಾರಂಭಿಸಿ</button>
        </div>
        <div className="foot">ಸೂಚನೆ: ಇದು ಲೆಕ್ಕಾಚಾರದ ಮಾದರಿ. ನಿಜವಾದ ಬಿಲ್ಲಿಂಗ್‌ಗೆ ಅಂಗಡಿಯ ದರ, ಶುದ್ಧತೆ ಪರೀಕ್ಷೆ ಮತ್ತು ಅನ್ವಯಿಸುವ ತೆರಿಗೆ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.</div>
      </section>

      <section className="card invoice">
        <h2>ಬಿಲ್ / INVOICE</h2>
        <p><b>{shopName}</b></p>
        <p>ಬಿಲ್ ಸಂಖ್ಯೆ: {billNo}　ದಿನಾಂಕ: {date}</p>
        <p>ಗ್ರಾಹಕರು: {customer || "—"}　ಮೊಬೈಲ್: {mobile || "—"}</p>
        <p>ಆಭರಣ: {itemName || "—"}　ಕ್ಯಾರೆಟ್: {purity}K　ತೂಕ: {number(weight).toFixed(3)} ಗ್ರಾಂ</p>
        <hr />
        <div className="summary">
          <span>ಚಿನ್ನದ ಮೊತ್ತ</span><b>{money(calc.goldValue)}</b>
          <span>ಮೇಕಿಂಗ್ ಚಾರ್ಜ್</span><b>{money(calc.making)}</b>
          <span>ವೇಸ್ಟೇಜ್ ({wastagePercent}%)</span><b>{money(calc.wastageValue)}</b>
          <span>ಹೆಚ್ಚುವರಿ ಮೊತ್ತ</span><b>{money(calc.extra)}</b>
          <span>ಉಪಮೊತ್ತ</span><b>{money(calc.taxable)}</b>
          <span>GST</span><b>{money(calc.gst)}</b>
          <span>ಒಟ್ಟು</span><b>{money(calc.total)}</b>
          {oldGoldEnabled && <><span>ಹಳೆಯ ಚಿನ್ನ ಕಡಿತ</span><b>− {money(calc.oldNet)}</b></>}
          <span className="total">ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ</span><b className="total">{money(calc.payable)}</b>
        </div>
        {notes && <p>ಟಿಪ್ಪಣಿ: {notes}</p>}
      </section>
    </main>
  );
}
