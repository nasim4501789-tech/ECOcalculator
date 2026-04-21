import React, { useState, useEffect, useRef } from 'react';
import {
    Leaf, Droplets, FlaskConical, Calculator, Car, Zap, Plane,
    Flame, Utensils, Info, RefreshCw, Bot, X, Send, Download,
    CheckCircle2, Wind, Trash2, CloudRain, Activity, Menu,
    BarChart3, AlertTriangle, ArrowLeft
} from 'lucide-react';

// --- Global Animations & Styles ---
const GlobalStyles = () => (
    <style>{`
    @keyframes float {
      0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
      10% { opacity: 0.6; }
      90% { opacity: 0.6; }
      100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
    @keyframes wave {
      0% { transform: translateX(0) translateZ(0) scaleY(1); }
      50% { transform: translateX(-25%) translateZ(0) scaleY(0.8); }
      100% { transform: translateX(-50%) translateZ(0) scaleY(1); }
    }
    .animate-float { animation: float 15s linear infinite; }
    .animate-wave { animation: wave 10s linear infinite; }
    
    .chart-bar { transition: height 1s cubic-bezier(0.4, 0, 0.2, 1); }
    .chart-arc { transition: stroke-dasharray 1s cubic-bezier(0.4, 0, 0.2, 1); }
  `}</style>
);

// --- Background Animation Component ---
const AmbientBackground = ({ category }) => {
    const particles = Array.from({ length: 15 });

    if (category === 'impact' || category === 'waste') {
        return (
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                {particles.map((_, i) => (
                    <div key={i} className="absolute text-emerald-500/20 animate-float"
                        style={{ left: `${Math.random() * 100}%`, top: '100%', animationDuration: `${10 + Math.random() * 10}s`, animationDelay: `${Math.random() * 5}s` }}>
                        <Leaf size={16 + Math.random() * 24} />
                    </div>
                ))}
            </div>
        );
    }
    if (category === 'water' || category === 'hydro') {
        return (
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                {particles.map((_, i) => (
                    <div key={i} className="absolute bg-cyan-500/10 rounded-full animate-float"
                        style={{ left: `${Math.random() * 100}%`, top: '100%', width: `${10 + Math.random() * 20}px`, height: `${10 + Math.random() * 20}px`, animationDuration: `${8 + Math.random() * 8}s`, animationDelay: `${Math.random() * 5}s` }} />
                ))}
                <div className="absolute bottom-0 w-[200%] h-32 bg-cyan-500/5 rounded-t-[100%] animate-wave opacity-50"></div>
            </div>
        );
    }
    if (category === 'air') {
        return (
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 flex items-center">
                {particles.map((_, i) => (
                    <div key={i} className="absolute bg-slate-400/10 rounded-full blur-md"
                        style={{ left: '-10%', top: `${Math.random() * 100}%`, width: `${50 + Math.random() * 100}px`, height: '10px', animation: `float ${10 + Math.random() * 10}s linear infinite` }} />
                ))}
            </div>
        );
    }
    return null;
};

// --- Custom Hooks ---
const useToast = () => {
    const [toastMsg, setToastMsg] = useState(null);
    const showToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(null), 3000); };
    return { toastMsg, showToast };
};

// --- Main Categories Tool Implementations ---
const CarbonCalculator = ({ showToast }) => {
    const [electricity, setElectricity] = useState('900');
    const [gas, setGas] = useState('50');
    const [mileage, setMileage] = useState('1000');
    const [totalCarbon, setTotalCarbon] = useState(0);

    useEffect(() => {
        const elec = (parseFloat(electricity) || 0) * 0.385;
        const gasEm = (parseFloat(gas) || 0) * 5.3;
        const car = ((parseFloat(mileage) || 0) / 25) * 8.88;
        const totalMonthlyKg = elec + gasEm + car + 208;
        setTotalCarbon(((totalMonthlyKg * 12) / 1000).toFixed(2));
    }, [electricity, gas, mileage]);

    const tCarbon = Number(totalCarbon);
    const chartMax = Math.max(tCarbon, 15) + 2;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            <div className="space-y-6">
                <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-emerald-100">
                    <h2 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2"><Leaf className="text-emerald-600" /> Key Monthly Inputs</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1"><Zap className="w-4 h-4 inline mr-1" /> Electricity (kWh)</label>
                            <input type="number" value={electricity} onChange={e => setElectricity(e.target.value)} className="w-full p-3 border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1"><Flame className="w-4 h-4 inline mr-1" /> Natural Gas (Therms)</label>
                            <input type="number" value={gas} onChange={e => setGas(e.target.value)} className="w-full p-3 border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1"><Car className="w-4 h-4 inline mr-1" /> Driving (Miles)</label>
                            <input type="number" value={mileage} onChange={e => setMileage(e.target.value)} className="w-full p-3 border border-emerald-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-600 to-teal-800 p-8 rounded-2xl shadow-lg text-white flex flex-col justify-between">
                <div>
                    <h3 className="text-emerald-100 text-lg font-medium mb-2">Annual Footprint</h3>
                    <div className="flex items-baseline gap-2 mb-8">
                        <span className="text-6xl font-black tracking-tighter">{totalCarbon}</span>
                        <span className="text-xl text-emerald-200 font-medium">t CO₂e</span>
                    </div>

                    <div className="mt-6 space-y-4">
                        <h4 className="text-sm font-semibold text-emerald-200 uppercase tracking-wider mb-2">Comparison (Tonnes/Year)</h4>
                        <div className="space-y-3">
                            {[
                                { label: 'Your Footprint', val: tCarbon, color: tCarbon > 10 ? 'bg-red-400' : 'bg-emerald-300' },
                                { label: 'Global Target', val: 2.5, color: 'bg-emerald-500/50' },
                                { label: 'Global Avg', val: 4.5, color: 'bg-emerald-500/50' },
                                { label: 'US Avg', val: 15.0, color: 'bg-emerald-500/50' }
                            ].map((item, idx) => (
                                <div key={idx} className="relative">
                                    <div className="flex justify-between text-xs mb-1"><span>{item.label}</span><span className="font-bold">{item.val} t</span></div>
                                    <div className="h-4 bg-white/10 rounded-full overflow-hidden"><div className={`h-full ${item.color} rounded-full chart-bar`} style={{ width: `${(item.val / chartMax) * 100}%` }}></div></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <button onClick={() => showToast("Report Exported")} className="w-full mt-8 py-3 bg-white text-emerald-700 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Export LCA Report
                </button>
            </div>
        </div>
    );
};

const WaterCalculator = ({ showToast }) => {
    const [activeTab, setActiveTab] = useState('bod');
    const [initialDO, setInitialDO] = useState('8.5');
    const [finalDO, setFinalDO] = useState('4.2');
    const [sampleVol, setSampleVol] = useState('15');
    const [bottleVol, setBottleVol] = useState('300');
    const [bodResult, setBodResult] = useState('0.00');
    const [blankTitrant, setBlankTitrant] = useState('24.5');
    const [sampleTitrant, setSampleTitrant] = useState('12.2');
    const [molarity, setMolarity] = useState('0.1');
    const [codSampleVol, setCodSampleVol] = useState('50');
    const [codResult, setCodResult] = useState('0.00');

    useEffect(() => {
        const d1 = parseFloat(initialDO), d2 = parseFloat(finalDO), vS = parseFloat(sampleVol), vB = parseFloat(bottleVol);
        if (vS > 0 && vB > 0 && !isNaN(d1) && !isNaN(d2)) {
            setBodResult(Math.max((d1 - d2) / (vS / vB), 0).toFixed(2));
        } else setBodResult('0.00');
    }, [initialDO, finalDO, sampleVol, bottleVol]);

    useEffect(() => {
        const b = parseFloat(blankTitrant), s = parseFloat(sampleTitrant), m = parseFloat(molarity), v = parseFloat(codSampleVol);
        if (v > 0 && !isNaN(b) && !isNaN(s) && !isNaN(m)) {
            setCodResult(Math.max(((b - s) * m * 8000) / v, 0).toFixed(2));
        } else setCodResult('0.00');
    }, [blankTitrant, sampleTitrant, molarity, codSampleVol]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-indigo-100 flex flex-col">
                <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
                    <button onClick={() => setActiveTab('bod')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === 'bod' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>BOD₅ Test</button>
                    <button onClick={() => setActiveTab('cod')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === 'cod' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>COD Test</button>
                </div>

                {activeTab === 'bod' ? (
                    <div className="space-y-5 animate-in fade-in slide-in-from-left-4 duration-300">
                        <div>
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-1"><FlaskConical className="w-5 h-5 text-indigo-500" /> Biochemical Oxygen Demand</h3>
                            <p className="text-xs text-slate-500 mb-4">Calculate oxygen depletion over 5 days incubation.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div><label className="block text-xs font-medium text-slate-700 mb-1">Initial DO (mg/L)</label><input type="number" step="0.1" value={initialDO} onChange={e => setInitialDO(e.target.value)} className="w-full p-2.5 border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                            <div><label className="block text-xs font-medium text-slate-700 mb-1">Final DO (mg/L)</label><input type="number" step="0.1" value={finalDO} onChange={e => setFinalDO(e.target.value)} className="w-full p-2.5 border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                            <div><label className="block text-xs font-medium text-slate-700 mb-1">Sample Vol (mL)</label><input type="number" step="0.1" value={sampleVol} onChange={e => setSampleVol(e.target.value)} className="w-full p-2.5 border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                            <div><label className="block text-xs font-medium text-slate-700 mb-1">Bottle Vol (mL)</label><input type="number" step="1" value={bottleVol} onChange={e => setBottleVol(e.target.value)} className="w-full p-2.5 border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div>
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-1"><FlaskConical className="w-5 h-5 text-indigo-500" /> Chemical Oxygen Demand</h3>
                            <p className="text-xs text-slate-500 mb-4">Calculate based on FAS titrimetric method.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div><label className="block text-xs font-medium text-slate-700 mb-1">Blank Titrant (mL)</label><input type="number" step="0.1" value={blankTitrant} onChange={e => setBlankTitrant(e.target.value)} className="w-full p-2.5 border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                            <div><label className="block text-xs font-medium text-slate-700 mb-1">Sample Titrant (mL)</label><input type="number" step="0.1" value={sampleTitrant} onChange={e => setSampleTitrant(e.target.value)} className="w-full p-2.5 border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                            <div><label className="block text-xs font-medium text-slate-700 mb-1">FAS Molarity (M)</label><input type="number" step="0.01" value={molarity} onChange={e => setMolarity(e.target.value)} className="w-full p-2.5 border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                            <div><label className="block text-xs font-medium text-slate-700 mb-1">Sample Vol (mL)</label><input type="number" step="0.1" value={codSampleVol} onChange={e => setCodSampleVol(e.target.value)} className="w-full p-2.5 border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                        </div>
                    </div>
                )}
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-blue-800 p-8 rounded-2xl shadow-lg text-white flex flex-col items-center justify-center relative overflow-hidden">
                <Droplets className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5" />
                <h3 className="text-indigo-200 text-sm font-bold uppercase tracking-widest mb-6 z-10">{activeTab === 'bod' ? 'BOD₅ Concentration' : 'COD Concentration'}</h3>
                <div className="text-7xl font-black mb-2 z-10 tracking-tighter">{activeTab === 'bod' ? bodResult : codResult}</div>
                <div className="text-xl text-indigo-200 font-medium mb-8 z-10">mg/L O₂</div>
                {(activeTab === 'bod' && (parseFloat(initialDO) - parseFloat(finalDO) < 2)) && (
                    <div className="bg-amber-500/20 border border-amber-500/50 text-amber-100 text-xs p-3 rounded-lg flex items-start gap-2 mb-4 z-10"><AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" /><p>DO depletion is less than 2.0 mg/L. Results may not be reliable.</p></div>
                )}
                <button onClick={() => showToast("Lab Results Exported")} className="w-full mt-auto py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 z-10">
                    <Download className="w-4 h-4" /> Export Lab Report
                </button>
            </div>
        </div>
    );
};

const AQICalculator = ({ showToast }) => {
    const [pm25, setPm25] = useState('35');
    const [aqi, setAqi] = useState(0);
    const [aqiLevel, setAqiLevel] = useState({ label: 'Good', color: 'text-emerald-500', bg: 'bg-emerald-500', desc: 'Air quality is satisfactory.' });

    useEffect(() => {
        const c = parseFloat(pm25) || 0;
        let calcAqi = 0;
        if (c <= 12.0) calcAqi = Math.round((50 / 12.0) * c);
        else if (c <= 35.4) calcAqi = Math.round(((100 - 51) / (35.4 - 12.1)) * (c - 12.1) + 51);
        else if (c <= 55.4) calcAqi = Math.round(((150 - 101) / (55.4 - 35.5)) * (c - 35.5) + 101);
        else if (c <= 150.4) calcAqi = Math.round(((200 - 151) / (150.4 - 55.5)) * (c - 55.5) + 151);
        else calcAqi = Math.round(((300 - 201) / (250.4 - 150.5)) * (c - 150.5) + 201);

        setAqi(calcAqi > 500 ? 500 : calcAqi);

        if (calcAqi <= 50) setAqiLevel({ label: 'Good', color: 'text-emerald-500', stroke: '#10b981', desc: 'Air quality is satisfactory, and air pollution poses little risk.' });
        else if (calcAqi <= 100) setAqiLevel({ label: 'Moderate', color: 'text-yellow-500', stroke: '#eab308', desc: 'Acceptable; however, there may be a risk for some people.' });
        else if (calcAqi <= 150) setAqiLevel({ label: 'Unhealthy for Sensitive Groups', color: 'text-orange-500', stroke: '#f97316', desc: 'Members of sensitive groups may experience health effects.' });
        else if (calcAqi <= 200) setAqiLevel({ label: 'Unhealthy', color: 'text-red-500', stroke: '#ef4444', desc: 'Some members of the general public may experience health effects.' });
        else setAqiLevel({ label: 'Hazardous', color: 'text-purple-600', stroke: '#9333ea', desc: 'Health warning of emergency conditions: everyone is more likely to be affected.' });
    }, [pm25]);

    const percentage = Math.min((aqi / 300) * 100, 100);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center">
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2"><Wind className="text-slate-500" /> PM2.5 Concentration</h2>
                <p className="text-sm text-slate-500 mb-6">Enter the Fine Particulate Matter (PM2.5) concentration to calculate the Air Quality Index (AQI).</p>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">PM2.5 (µg/m³)</label>
                    <input type="range" min="0" max="250" value={pm25} onChange={e => setPm25(e.target.value)} className="w-full accent-slate-600 mb-2" />
                    <input type="number" value={pm25} onChange={e => setPm25(e.target.value)} className="w-full p-3 text-center font-bold text-2xl border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-500 outline-none" />
                </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center text-center justify-center relative overflow-hidden">
                <h3 className="text-slate-500 font-medium uppercase tracking-widest text-sm mb-4">Current AQI</h3>
                <div className="w-48 h-24 relative mb-4">
                    <svg viewBox="0 0 36 18" className="w-full h-full overflow-visible">
                        <path d="M 2 18 A 16 16 0 0 1 34 18" fill="none" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" />
                        <path d="M 2 18 A 16 16 0 0 1 34 18" fill="none" stroke={aqiLevel.stroke} strokeWidth="4" strokeLinecap="round" strokeDasharray="50 50" style={{ strokeDashoffset: 50 - (percentage / 100) * 50, transition: 'stroke-dashoffset 1s ease-in-out' }} />
                    </svg>
                    <div className="absolute bottom-0 left-0 right-0 text-center"><span className={`text-5xl font-black ${aqiLevel.color}`}>{aqi}</span></div>
                </div>
                <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold ${aqiLevel.color} bg-slate-50 border border-slate-100 mb-3`}>{aqiLevel.label}</div>
                <p className="text-xs text-slate-500 max-w-[250px]">{aqiLevel.desc}</p>
            </div>
        </div>
    );
};

const CompostingCalculator = ({ showToast }) => {
    const [greens, setGreens] = useState('10');
    const [browns, setBrowns] = useState('30');
    const [ratio, setRatio] = useState(0);

    useEffect(() => {
        const gW = parseFloat(greens) || 0, bW = parseFloat(browns) || 0;
        const totalN = (gW / 15) + (bW / 50), totalC = (gW - (gW / 15)) + (bW - (bW / 50));
        setRatio(totalN > 0 ? (totalC / totalN) : 0);
    }, [greens, browns]);

    const targetMin = 25, targetMax = 30;
    const isOptimal = ratio >= targetMin && ratio <= targetMax;
    const greenPct = (parseFloat(greens) / (parseFloat(greens) + parseFloat(browns) || 1)) * 100;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            <div className="bg-[#fdfaeb] p-8 rounded-2xl shadow-sm border border-amber-200">
                <h2 className="text-xl font-bold text-amber-900 mb-6 flex items-center gap-2"><Trash2 className="text-amber-600" /> Composting Mix</h2>
                <div className="space-y-6">
                    <div>
                        <label className="flex justify-between text-sm font-bold text-emerald-700 mb-2"><span>"Greens" (Nitrogen Rich)</span> <span>{greens} lbs</span></label>
                        <p className="text-xs text-amber-700 mb-2">Food scraps, grass clippings, coffee grounds</p>
                        <input type="range" min="0" max="100" value={greens} onChange={e => setGreens(e.target.value)} className="w-full accent-emerald-500" />
                    </div>
                    <div>
                        <label className="flex justify-between text-sm font-bold text-amber-800 mb-2"><span>"Browns" (Carbon Rich)</span> <span>{browns} lbs</span></label>
                        <p className="text-xs text-amber-700 mb-2">Dry leaves, paper, cardboard, twigs</p>
                        <input type="range" min="0" max="100" value={browns} onChange={e => setBrowns(e.target.value)} className="w-full accent-amber-600" />
                    </div>
                </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
                <h3 className="text-slate-500 font-medium uppercase tracking-widest text-sm mb-6">C:N Ratio Result</h3>
                <div className="relative w-48 h-48 mb-6">
                    <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                        <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#d97706" strokeWidth="4" />
                        <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="4" strokeDasharray={`${greenPct} ${100 - greenPct}`} className="chart-arc" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-black text-slate-800">{ratio.toFixed(1)}</span>
                        <span className="text-sm font-bold text-slate-400">: 1</span>
                    </div>
                </div>
                <div className={`px-4 py-2 rounded-xl text-sm font-bold w-full ${isOptimal ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                    {isOptimal ? '✅ Optimal Composting Ratio' : (ratio < targetMin ? '⚠️ Add more Browns (Carbon)' : '⚠️ Add more Greens (Nitrogen)')}
                </div>
                <p className="text-xs text-slate-400 mt-3">Target ratio is between 25:1 and 30:1 for fastest decomposition.</p>
            </div>
        </div>
    );
};

const HydrologyCalculator = () => {
    const [cValue, setCValue] = useState('0.5');
    const [intensity, setIntensity] = useState('2.5');
    const [area, setArea] = useState('10');
    const [runoff, setRunoff] = useState(0);

    useEffect(() => {
        setRunoff(((parseFloat(cValue) || 0) * (parseFloat(intensity) || 0) * (parseFloat(area) || 0)).toFixed(2));
    }, [cValue, intensity, area]);

    return (
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-blue-100 p-6 md:p-8 relative z-10">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                <CloudRain className="w-6 h-6 text-blue-500" />
                <div><h2 className="text-xl font-bold text-slate-800">Rational Method (Peak Runoff)</h2><p className="text-sm text-slate-500">Calculate peak discharge: Q = C × i × A</p></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="col-span-2 space-y-5">
                    <div>
                        <label className="flex justify-between text-sm font-medium text-slate-700 mb-1"><span>Runoff Coefficient (C)</span> <span>{cValue}</span></label>
                        <input type="range" min="0.05" max="1.0" step="0.05" value={cValue} onChange={e => setCValue(e.target.value)} className="w-full accent-blue-500" />
                    </div>
                    <div><label className="block text-sm font-medium text-slate-700 mb-1">Rainfall Intensity (i) in/hr</label><input type="number" step="0.1" value={intensity} onChange={e => setIntensity(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" /></div>
                    <div><label className="block text-sm font-medium text-slate-700 mb-1">Catchment Area (A) acres</label><input type="number" step="0.1" value={area} onChange={e => setArea(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" /></div>
                </div>
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 flex flex-col justify-center items-center text-center relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 right-0 bg-blue-500/20 animate-wave" style={{ height: `${Math.min((runoff / 50) * 100, 100)}%`, transition: 'height 0.5s' }}></div>
                    <h4 className="text-blue-600/80 font-semibold uppercase tracking-wider text-xs mb-2 z-10">Peak Discharge (Q)</h4>
                    <div className="text-5xl font-black text-blue-700 mb-1 z-10">{runoff}</div>
                    <div className="text-blue-800 font-medium z-10">cfs</div>
                </div>
            </div>
        </div>
    );
};

// --- Library Tool Engine Definitions ---
const toolDirectory = {
    'chlorine': {
        name: 'Chlorine Dose Calculator', cat: 'Water',
        desc: 'Calculates required chlorine dose (Dose = Demand + Residual).',
        inputs: [{ id: 'demand', label: 'Chlorine Demand', unit: 'mg/L', default: 2.5 }, { id: 'residual', label: 'Desired Residual', unit: 'mg/L', default: 0.5 }],
        calc: (v) => v.demand + v.residual, resultLabel: 'Required Dose', resultUnit: 'mg/L', color: 'indigo'
    },
    'hrt': {
        name: 'Hydraulic Retention Time (HRT)', cat: 'Water',
        desc: 'Average time water remains in a tank.',
        inputs: [{ id: 'volume', label: 'Tank Volume', unit: 'm³', default: 500 }, { id: 'flow', label: 'Flow Rate', unit: 'm³/day', default: 100 }],
        calc: (v) => v.flow > 0 ? (v.volume / v.flow) * 24 : 0, resultLabel: 'Retention Time', resultUnit: 'Hours', color: 'indigo'
    },
    'fm': {
        name: 'Activated Sludge F/M Ratio', cat: 'Water',
        desc: 'Food to Mass ratio for aeration tanks.',
        inputs: [{ id: 'flow', label: 'Flow', unit: 'MGD', default: 1.5 }, { id: 'bod', label: 'BOD', unit: 'mg/L', default: 200 }, { id: 'vol', label: 'Aeration Vol', unit: 'MG', default: 0.5 }, { id: 'mlss', label: 'MLSS', unit: 'mg/L', default: 2500 }],
        calc: (v) => (v.vol * v.mlss) > 0 ? (v.flow * v.bod) / (v.vol * v.mlss) : 0, resultLabel: 'F/M Ratio', resultUnit: 'lb/lb-day', color: 'indigo'
    },
    'reynolds': {
        name: 'Reynolds Number', cat: 'Water',
        desc: 'Determines if fluid flow is laminar or turbulent.',
        inputs: [{ id: 'velocity', label: 'Velocity', unit: 'm/s', default: 2 }, { id: 'diameter', label: 'Diameter', unit: 'm', default: 0.5 }, { id: 'viscosity', label: 'Kin. Viscosity', unit: '10⁻⁶ m²/s', default: 1.0 }],
        calc: (v) => v.viscosity > 0 ? (v.velocity * v.diameter) / (v.viscosity * 1e-6) : 0, resultLabel: 'Reynolds Number', resultUnit: '', format: (n) => n.toExponential(2), color: 'indigo'
    },
    'hazen': {
        name: 'Hazen-Williams Head Loss', cat: 'Water',
        desc: 'Calculates pipe friction head loss.',
        inputs: [{ id: 'length', label: 'Pipe Length', unit: 'm', default: 100 }, { id: 'flow', label: 'Flow (Q)', unit: 'm³/s', default: 0.5 }, { id: 'c', label: 'C Factor', unit: '', default: 130 }, { id: 'diam', label: 'Diameter', unit: 'm', default: 0.3 }],
        calc: (v) => (v.c > 0 && v.diam > 0) ? 10.67 * v.length * Math.pow(v.flow / v.c, 1.852) / Math.pow(v.diam, 4.87) : 0, resultLabel: 'Head Loss (Hf)', resultUnit: 'meters', color: 'indigo'
    },
    'plume': {
        name: 'Gaussian Plume (Centerline)', cat: 'Air',
        desc: 'Simplified ground-level centerline concentration.',
        inputs: [{ id: 'q', label: 'Emission Rate (Q)', unit: 'g/s', default: 50 }, { id: 'u', label: 'Wind Speed (u)', unit: 'm/s', default: 4 }, { id: 'sy', label: 'Dispersion Sy', unit: 'm', default: 100 }, { id: 'sz', label: 'Dispersion Sz', unit: 'm', default: 50 }],
        calc: (v) => (v.u * v.sy * v.sz) > 0 ? (v.q * 1e6) / (Math.PI * v.u * v.sy * v.sz) : 0, resultLabel: 'Concentration', resultUnit: 'µg/m³', color: 'slate'
    },
    'emission': {
        name: 'Emission Rate Calc', cat: 'Air',
        desc: 'Mass emission rate from a stack.',
        inputs: [{ id: 'flow', label: 'Volumetric Flow', unit: 'm³/s', default: 15 }, { id: 'conc', label: 'Concentration', unit: 'mg/m³', default: 200 }],
        calc: (v) => v.flow * v.conc, resultLabel: 'Emission Rate', resultUnit: 'mg/s', color: 'slate'
    },
    'stack': {
        name: 'Effective Stack Height', cat: 'Air',
        desc: 'Calculates effective height combining physical height and plume rise.',
        inputs: [{ id: 'hs', label: 'Physical Height', unit: 'm', default: 50 }, { id: 'hr', label: 'Plume Rise', unit: 'm', default: 15 }],
        calc: (v) => v.hs + v.hr, resultLabel: 'Effective Height (He)', resultUnit: 'm', color: 'slate'
    },
    'landfill': {
        name: 'Landfill Capacity', cat: 'Waste',
        desc: 'Estimates required landfill volume per year.',
        inputs: [{ id: 'waste', label: 'Waste Mass', unit: 'tonnes/yr', default: 50000 }, { id: 'density', label: 'Compacted Density', unit: 't/m³', default: 0.8 }, { id: 'cover', label: 'Daily Cover', unit: '%', default: 20 }],
        calc: (v) => (v.density > 0 && v.cover < 100) ? (v.waste / v.density) / (1 - (v.cover / 100)) : 0, resultLabel: 'Req. Volume', resultUnit: 'm³/yr', color: 'amber'
    },
    'waste_gen': {
        name: 'Waste Generation Rate', cat: 'Waste',
        desc: 'Total daily municipal waste generation.',
        inputs: [{ id: 'pop', label: 'Population', unit: 'people', default: 100000 }, { id: 'rate', label: 'Per Capita Rate', unit: 'kg/day', default: 1.5 }],
        calc: (v) => (v.pop * v.rate) / 1000, resultLabel: 'Total Generation', resultUnit: 'tonnes/day', color: 'amber'
    },
    'leachate': {
        name: 'Leachate Generation', cat: 'Waste',
        desc: 'Simplified rational method for leachate.',
        inputs: [{ id: 'area', label: 'Landfill Area', unit: 'm²', default: 20000 }, { id: 'precip', label: 'Precipitation', unit: 'm/yr', default: 1.2 }, { id: 'frac', label: 'Infiltration Frac', unit: '%', default: 15 }],
        calc: (v) => v.area * v.precip * (v.frac / 100), resultLabel: 'Leachate Volume', resultUnit: 'm³/yr', color: 'amber'
    },
    'scs': {
        name: 'SCS Curve Number', cat: 'Hydrology',
        desc: 'Estimates direct runoff depth from rainfall.',
        inputs: [{ id: 'precip', label: 'Rainfall (P)', unit: 'inches', default: 3 }, { id: 'cn', label: 'Curve Number (CN)', unit: '', default: 85 }],
        calc: (v) => { const S = (1000 / v.cn) - 10; const Ia = 0.2 * S; return v.precip > Ia ? Math.pow(v.precip - Ia, 2) / (v.precip + 0.8 * S) : 0; },
        resultLabel: 'Runoff Depth', resultUnit: 'inches', color: 'blue'
    },
    'intensity': {
        name: 'Rainfall Intensity', cat: 'Hydrology',
        desc: 'Average intensity of a storm event.',
        inputs: [{ id: 'depth', label: 'Total Depth', unit: 'mm', default: 50 }, { id: 'duration', label: 'Duration', unit: 'hrs', default: 2 }],
        calc: (v) => v.duration > 0 ? v.depth / v.duration : 0, resultLabel: 'Intensity', resultUnit: 'mm/hr', color: 'blue'
    },
    'infil': {
        name: 'Horton Infiltration', cat: 'Hydrology',
        desc: 'Infiltration rate at a specific time t.',
        inputs: [{ id: 'f0', label: 'Initial Rate (f0)', unit: 'mm/hr', default: 50 }, { id: 'fc', label: 'Final Rate (fc)', unit: 'mm/hr', default: 10 }, { id: 'k', label: 'Decay Const (k)', unit: '1/hr', default: 2 }, { id: 't', label: 'Time (t)', unit: 'hr', default: 1 }],
        calc: (v) => v.fc + (v.f0 - v.fc) * Math.exp(-v.k * v.t), resultLabel: 'Infiltration Rate', resultUnit: 'mm/hr', color: 'blue'
    },
    'eco_foot': {
        name: 'Ecological Footprint', cat: 'Impact',
        desc: 'Biocapacity area required to sustain consumption.',
        inputs: [{ id: 'cons', label: 'Annual Consumption', unit: 'tonnes', default: 5000 }, { id: 'yield', label: 'Bio-Yield', unit: 'tonnes/ha', default: 2.5 }],
        calc: (v) => v.yield > 0 ? v.cons / v.yield : 0, resultLabel: 'Required Area', resultUnit: 'hectares', color: 'emerald'
    },
    'noise_add': {
        name: 'Sound Level Addition', cat: 'Noise',
        desc: 'Logarithmic addition of two decibel sources.',
        inputs: [{ id: 'l1', label: 'Source 1', unit: 'dB', default: 80 }, { id: 'l2', label: 'Source 2', unit: 'dB', default: 80 }],
        calc: (v) => 10 * Math.log10(Math.pow(10, v.l1 / 10) + Math.pow(10, v.l2 / 10)), resultLabel: 'Total Sound Level', resultUnit: 'dB', color: 'rose'
    },
    'noise_att': {
        name: 'Noise Attenuation', cat: 'Noise',
        desc: 'Sound level drop over distance (point source).',
        inputs: [{ id: 'l1', label: 'Initial Sound (L1)', unit: 'dB', default: 90 }, { id: 'r1', label: 'Dist to L1 (r1)', unit: 'm', default: 10 }, { id: 'r2', label: 'Target Dist (r2)', unit: 'm', default: 50 }],
        calc: (v) => (v.r1 > 0 && v.r2 > 0) ? v.l1 - 20 * Math.log10(v.r2 / v.r1) : 0, resultLabel: 'Attenuated Sound', resultUnit: 'dB', color: 'rose'
    }
};

const GenericCalculator = ({ toolId, onBack }) => {
    const tool = toolDirectory[toolId];
    const [values, setValues] = useState(() => tool.inputs.reduce((acc, inp) => ({ ...acc, [inp.id]: inp.default }), {}));

    const handleChange = (id, val) => {
        setValues(prev => ({ ...prev, [id]: parseFloat(val) || 0 }));
    };

    const resultRaw = tool.calc(values);
    const resultStr = isNaN(resultRaw) || !isFinite(resultRaw) ? '0.00' : (tool.format ? tool.format(resultRaw) : resultRaw.toFixed(2));

    const colorMap = {
        'indigo': 'bg-indigo-50 border-indigo-100 text-indigo-700 from-indigo-600 to-blue-800',
        'slate': 'bg-slate-50 border-slate-200 text-slate-800 from-slate-600 to-slate-800',
        'amber': 'bg-amber-50 border-amber-200 text-amber-800 from-amber-500 to-orange-700',
        'blue': 'bg-blue-50 border-blue-200 text-blue-800 from-blue-500 to-cyan-700',
        'emerald': 'bg-emerald-50 border-emerald-200 text-emerald-800 from-emerald-500 to-teal-800',
        'rose': 'bg-rose-50 border-rose-200 text-rose-800 from-rose-500 to-pink-800'
    };

    const themeClasses = colorMap[tool.color];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 relative z-10">
            <button onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Library
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/90 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                    <h2 className="text-xl font-bold text-slate-800 mb-2">{tool.name}</h2>
                    <p className="text-sm text-slate-500 mb-6">{tool.desc}</p>

                    <div className="space-y-4">
                        {tool.inputs.map(inp => (
                            <div key={inp.id}>
                                <label className="flex justify-between text-sm font-medium text-slate-700 mb-1">
                                    <span>{inp.label}</span> <span className="text-slate-400">{inp.unit}</span>
                                </label>
                                <input
                                    type="number" step="any" value={values[inp.id]}
                                    onChange={e => handleChange(inp.id, e.target.value)}
                                    className={`w-full p-2.5 border rounded-xl focus:ring-2 outline-none transition-shadow border-slate-200 focus:ring-${tool.color}-500`}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`bg-gradient-to-br ${themeClasses.split(' ').slice(3).join(' ')} p-8 rounded-2xl shadow-lg text-white flex flex-col justify-center items-center text-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/5 animate-pulse rounded-full blur-3xl scale-150"></div>
                    <h4 className="font-semibold uppercase tracking-widest text-xs mb-2 z-10 opacity-80">{tool.resultLabel}</h4>
                    <div className="text-6xl md:text-7xl font-black mb-2 z-10 tracking-tighter break-all px-4">{resultStr}</div>
                    <div className="text-xl font-medium z-10 opacity-90">{tool.resultUnit}</div>
                </div>
            </div>
        </div>
    );
};

// --- Library View Engine ---
const LibraryView = () => {
    const [activeTool, setActiveTool] = useState(null);

    const sections = [
        { cat: 'Water & Wastewater', icon: Droplets, tools: ['chlorine', 'hrt', 'fm', 'reynolds', 'hazen'] },
        { cat: 'Air Quality', icon: Wind, tools: ['plume', 'emission', 'stack'] },
        { cat: 'Solid Waste', icon: Trash2, tools: ['landfill', 'waste_gen', 'leachate'] },
        { cat: 'Hydrology', icon: CloudRain, tools: ['scs', 'intensity', 'infil'] },
        { cat: 'Impact & Noise', icon: Activity, tools: ['eco_foot', 'noise_add', 'noise_att'] }
    ];

    if (activeTool) {
        return <GenericCalculator toolId={activeTool} onBack={() => setActiveTool(null)} />;
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500 relative z-10">
            <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-md flex items-center justify-between overflow-hidden relative">
                <div className="z-10">
                    <h2 className="text-2xl font-bold mb-2 flex items-center gap-2"><BarChart3 className="text-emerald-400" /> Complete Toolkit Library</h2>
                    <p className="text-slate-400 max-w-xl">Access all 17 interactive environmental engineering calculators. Click any tool below to launch the dedicated calculator.</p>
                </div>
                <Calculator className="w-48 h-48 absolute -right-10 opacity-5 text-white transform rotate-12" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sections.map((section, idx) => (
                    <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
                            <section.icon className="w-5 h-5 text-slate-500" />
                            <h3 className="font-bold text-slate-800">{section.cat}</h3>
                        </div>
                        <ul className="divide-y divide-slate-50">
                            {section.tools.map((toolId) => {
                                const t = toolDirectory[toolId];
                                return (
                                    <li key={toolId}>
                                        <button
                                            onClick={() => setActiveTool(toolId)}
                                            className="w-full px-4 py-3 text-left flex flex-col group hover:bg-slate-50 transition-colors"
                                        >
                                            <span className="text-sm font-bold text-slate-700 group-hover:text-emerald-600 transition-colors">{t.name}</span>
                                            <span className="text-xs text-slate-400 line-clamp-1">{t.desc}</span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- AI Chat Box Component ---
const AIChatBox = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([{ role: 'model', text: "Hi! I'm your Eco-AI. Ask me anything about environmental engineering or your footprint!" }]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => { if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;
        const userMsg = input.trim();
        setInput(''); setMessages(prev => [...prev, { role: 'user', text: userMsg }]); setIsLoading(true);

        const apiKey = "";
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
        const payload = { contents: [{ parts: [{ text: userMsg }] }], systemInstruction: { parts: [{ text: "You are an expert Environmental Engineering AI. Keep answers concise." }] } };

        let responseText = "Sorry, I am currently unable to connect to the Eco-AI. Please try again later.";
        const delays = [1000, 2000, 4000, 8000, 16000];

        for (let i = 0; i < 5; i++) {
            try {
                const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
                if (!res.ok) throw new Error("API Error");
                const data = await res.json();
                if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
                    responseText = data.candidates[0].content.parts[0].text;
                } else if (data?.promptFeedback?.blockReason) {
                    responseText = "I cannot answer that query due to safety guidelines.";
                }
                break;
            } catch (err) {
                if (i < 4) await new Promise(r => setTimeout(r, delays[i]));
            }
        }
        setMessages(prev => [...prev, { role: 'model', text: responseText }]); setIsLoading(false);
    };

    return (
        <>
            <button onClick={() => setIsOpen(!isOpen)} className="fixed bottom-6 right-6 w-14 h-14 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-xl flex items-center justify-center transition-transform hover:scale-110 z-50">
                {isOpen ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
            </button>
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col h-[500px] max-h-[80vh] overflow-hidden">
                    <div className="bg-slate-900 p-4 text-white flex justify-between items-center">
                        <div className="flex items-center gap-2"><Bot className="w-5 h-5" /><span className="font-semibold text-sm">Eco-AI Engineer</span></div>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-slate-900 text-white rounded-br-sm' : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm'}`}>{msg.text}</div>
                            </div>
                        ))}
                        {isLoading && <div className="text-slate-400 text-xs flex gap-1"><div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div></div>}
                        <div ref={messagesEndRef} />
                    </div>
                    <div className="p-3 bg-white border-t border-slate-100 flex">
                        <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="Ask a question..." className="flex-1 bg-slate-100 rounded-l-full py-2 px-4 text-sm outline-none" />
                        <button onClick={handleSend} disabled={!input.trim() || isLoading} className="w-10 h-10 flex items-center justify-center bg-slate-900 text-white rounded-r-full disabled:bg-slate-300"><Send className="w-4 h-4" /></button>
                    </div>
                </div>
            )}
        </>
    );
};

// --- Main App ---
export default function App() {
    const [activeCategory, setActiveCategory] = useState('impact');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { toastMsg, showToast } = useToast();

    const categories = [
        { id: 'impact', label: 'Environmental Impact', icon: Leaf, desc: 'Carbon Footprint & LCA' },
        { id: 'water', label: 'Water & Wastewater', icon: Droplets, desc: 'BOD & COD Analysis' },
        { id: 'air', label: 'Air Quality', icon: Wind, desc: 'AQI & Emissions' },
        { id: 'waste', label: 'Solid Waste', icon: Trash2, desc: 'Composting & Landfill' },
        { id: 'hydro', label: 'Hydrology', icon: CloudRain, desc: 'Runoff & Stormwater' },
        { id: 'library', label: 'Full Tool Library', icon: BarChart3, desc: 'View all 17 calculators' }
    ];

    const renderContent = () => {
        switch (activeCategory) {
            case 'impact': return <CarbonCalculator showToast={showToast} />;
            case 'water': return <WaterCalculator showToast={showToast} />;
            case 'air': return <AQICalculator showToast={showToast} />;
            case 'waste': return <CompostingCalculator showToast={showToast} />;
            case 'hydro': return <HydrologyCalculator />;
            case 'library': return <LibraryView />;
            default: return <CarbonCalculator showToast={showToast} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex overflow-hidden">
            <GlobalStyles />
            <AmbientBackground category={activeCategory} />

            {toastMsg && (
                <div className="fixed top-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl z-[60] flex items-center gap-2 text-sm font-medium animate-in slide-in-from-top-4">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {toastMsg}
                </div>
            )}

            <aside className="hidden lg:flex w-72 bg-white border-r border-slate-200 flex-col h-screen z-20 relative shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
                <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                    <div className="bg-slate-900 p-2.5 rounded-xl shadow-sm"><Calculator className="w-6 h-6 text-emerald-400" /></div>
                    <div><h1 className="text-xl font-black text-slate-900 leading-tight">EnviroCalc</h1><p className="text-xs text-slate-500 font-medium tracking-wide">ENGINEERING SUITE</p></div>
                </div>
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Calculators</div>
                    {categories.map(cat => (
                        <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all ${activeCategory === cat.id ? 'bg-slate-900 text-white shadow-md' : 'hover:bg-slate-100 text-slate-600'}`}>
                            <cat.icon className={`w-5 h-5 ${activeCategory === cat.id ? 'text-emerald-400' : 'text-slate-400'}`} />
                            <div><div className="font-bold text-sm">{cat.label}</div><div className={`text-[10px] ${activeCategory === cat.id ? 'text-slate-400' : 'text-slate-400'}`}>{cat.desc}</div></div>
                        </button>
                    ))}
                </nav>
            </aside>

            <main className="flex-1 h-screen overflow-y-auto relative z-10">
                <header className="lg:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-30">
                    <div className="flex items-center gap-2"><Calculator className="w-5 h-5 text-emerald-600" /><h1 className="font-bold text-slate-900">EnviroCalc</h1></div>
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2"><Menu /></button>
                </header>

                {mobileMenuOpen && (
                    <div className="lg:hidden absolute top-16 left-0 right-0 bg-white border-b border-slate-200 shadow-xl z-30 p-2 space-y-1">
                        {categories.map(cat => (
                            <button key={cat.id} onClick={() => { setActiveCategory(cat.id); setMobileMenuOpen(false); }} className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 ${activeCategory === cat.id ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600'}`}>
                                <cat.icon className="w-5 h-5" /> {cat.label}
                            </button>
                        ))}
                    </div>
                )}

                <div className="p-4 sm:p-8 lg:p-12 max-w-6xl mx-auto pb-24">
                    <div className="mb-8">
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">{categories.find(c => c.id === activeCategory)?.label}</h2>
                        <p className="text-slate-500 mt-2">{categories.find(c => c.id === activeCategory)?.desc}</p>
                    </div>
                    {renderContent()}
                </div>
            </main>
            <AIChatBox />
        </div>
    );
}