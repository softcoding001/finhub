
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

export const ForexCalculator: React.FC = () => {
  const [balance, setBalance] = useState(10000);
  const [risk, setRisk] = useState(1);
  const [stopLoss, setStopLoss] = useState(20);
  const [lotSize, setLotSize] = useState(0);
  const [amountAtRisk, setAmountAtRisk] = useState(0);

  const calculate = () => {
    const riskAmount = (balance * risk) / 100;
    // Simple calculation: (Risk Amount) / (Stop Loss * Pip Value)
    // Assuming standard lot and 10 USD per pip for major pairs
    const size = riskAmount / (stopLoss * 10);
    setLotSize(parseFloat(size.toFixed(2)));
    setAmountAtRisk(riskAmount);
  };

  return (
    <div className="bg-white rounded-2xl p-6 custom-shadow h-full">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-blue-600">💹</span> Forex Position Size
      </h3>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Account Balance ($)</label>
          <input type="number" value={balance} onChange={(e) => setBalance(Number(e.target.value))} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Risk (%)</label>
            <input type="number" value={risk} onChange={(e) => setRisk(Number(e.target.value))} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Stop Loss (Pips)</label>
            <input type="number" value={stopLoss} onChange={(e) => setStopLoss(Number(e.target.value))} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
          </div>
        </div>
        <button onClick={calculate} className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">Calculate Size</button>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <p className="text-xs text-gray-400 uppercase">Recommended Size</p>
            <p className="text-2xl font-bold text-blue-600">{lotSize} <span className="text-sm font-normal text-gray-500">Lots</span></p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400 uppercase">Amount at Risk</p>
            <p className="text-2xl font-bold text-gray-800">${amountAtRisk}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const EMICalculator: React.FC = () => {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [emi, setEmi] = useState(0);

  const calculate = () => {
    const r = rate / 12 / 100;
    const n = tenure * 12;
    const emiVal = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(Math.round(emiVal));
  };

  React.useEffect(calculate, [amount, rate, tenure]);

  return (
    <div className="bg-white rounded-2xl p-6 custom-shadow h-full border-t-4 border-blue-500">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-blue-500">🏦</span> Home & Personal Loan EMI
      </h3>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-semibold text-gray-500 uppercase mb-1">
            <span>Loan Amount</span>
            <span>${amount.toLocaleString()}</span>
          </div>
          <input type="range" min="10000" max="10000000" step="10000" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Interest (%)</label>
            <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Tenure (Years)</label>
            <input type="number" value={tenure} onChange={(e) => setTenure(Number(e.target.value))} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
          </div>
        </div>
        <div className="bg-blue-600 rounded-xl p-4 text-white text-center">
          <p className="text-xs opacity-80 uppercase font-medium">Monthly EMI</p>
          <p className="text-3xl font-bold">${emi.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export const CreditCardStrategist: React.FC = () => {
  return (
    <div className="bg-[#0f172a] rounded-2xl p-6 custom-shadow h-full text-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">💳</div>
        <div>
          <h3 className="text-lg font-bold">Credit Card Strategist</h3>
          <p className="text-xs text-blue-400">Optimize your cashbacks and rewards</p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
          <p className="text-xs font-bold text-gray-400 uppercase mb-2">Top Recommendation</p>
          <p className="text-sm font-medium">Amex Blue Cash Preferred®</p>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-blue-400">6% Groceries</span>
            <span className="text-xs text-blue-400">3% Gas</span>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs text-gray-400 uppercase">Current Category Spend</label>
          <select className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none text-sm">
            <option>Dining & Restaurants</option>
            <option>Travel & Flights</option>
            <option>Balance Transfer</option>
            <option>Business Expenses</option>
          </select>
        </div>
        <button className="w-full py-3 bg-blue-600 rounded-lg font-bold hover:bg-blue-700 transition-all">Compare APR & Rewards</button>
      </div>
    </div>
  );
};

export const AIAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query) return;
    setLoading(true);
    const res = await geminiService.getExpertAdvice(query);
    setResponse(res);
    setLoading(false);
  };

  return (
    <div className="card-gradient-blue rounded-3xl p-8 text-white relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <span className="bg-white/20 p-2 rounded-full">✨</span> AI Financial & Legal Assistant
        </h3>
        <p className="text-blue-100 mb-6 text-sm">Ask me anything about loans, insurance, or legal rights.</p>
        <div className="flex flex-col gap-4">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., 'Compare term insurance vs endowment plan?' or 'How to file an FIR online?'"
            className="w-full h-32 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl outline-none placeholder:text-blue-200 resize-none text-sm"
          />
          <button
            onClick={handleAsk}
            disabled={loading}
            className="w-full py-4 bg-white text-blue-900 font-bold rounded-2xl hover:bg-blue-50 transition-all disabled:opacity-50"
          >
            {loading ? 'Consulting Experts...' : 'Get Expert Advice'}
          </button>
        </div>
        {response && (
          <div className="mt-6 p-4 bg-white/10 rounded-2xl border border-white/10 text-sm leading-relaxed whitespace-pre-wrap">
            {response}
          </div>
        )}
      </div>
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
    </div>
  );
};

export const AutoInsuranceTool: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 custom-shadow h-full flex flex-col">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-orange-500">🚗</span> Auto Insurance Pro Quote
      </h3>
      <div className="space-y-4 flex-grow">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Year</label>
            <input type="number" placeholder="2024" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Make/Model</label>
            <input type="text" placeholder="Tesla" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Driver Age</label>
          <input type="number" placeholder="30" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
        </div>
        <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
          <p className="text-xs text-orange-800 font-semibold mb-1">ESTIMATED PREMIUM</p>
          <p className="text-3xl font-bold text-orange-600">$75 <span className="text-sm text-orange-400">/ month</span></p>
        </div>
        <button className="w-full py-3 bg-orange-600 text-white font-bold rounded-lg mt-auto">Compare Quotes</button>
      </div>
    </div>
  );
};

export const PersonalInjuryLegal: React.FC = () => {
  return (
    <div className="bg-[#1e1b4b] rounded-2xl p-6 custom-shadow h-full text-white">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="text-purple-400">⚖️</span> Personal Injury Legal Center
      </h3>
      <div className="space-y-4">
        <div className="space-y-2 text-xs text-purple-200/80">
          <p className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>Higher Settlements: Attorneys negotiate up to 3x more compensation.</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>No Win, No Fee: Most cases are handled on contingency.</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>Local Experts: Finding specialized lawyers in your state.</span>
          </p>
        </div>
        <div className="bg-purple-900/50 p-4 rounded-xl border border-purple-800">
          <p className="text-sm font-medium mb-3">Importance of hiring one after an accident:</p>
          <ul className="text-xs space-y-2 text-purple-200/70">
            <li>- Insurance Negotiation</li>
            <li>- Filing an FIR / Police Reports</li>
            <li>- Consumer Rights Protection</li>
          </ul>
        </div>
        <button className="w-full py-3 bg-purple-600 rounded-lg font-bold hover:bg-purple-700">Find Local Attorney</button>
      </div>
    </div>
  );
};

export const LifeInsurancePlanner: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 custom-shadow h-full flex flex-col">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-green-500">🛡️</span> Life Insurance Planner
      </h3>
      <div className="space-y-4 flex-grow">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Age</label>
            <input type="number" placeholder="30" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Gender</label>
            <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none">
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Tobacco User?</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2"><input type="radio" name="smoke" /> Yes</label>
            <label className="flex items-center gap-2"><input type="radio" name="smoke" defaultChecked /> No</label>
          </div>
        </div>
        <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
          <p className="text-xs text-green-800 font-semibold mb-1">ESTIMATED PREMIUM</p>
          <p className="text-3xl font-bold text-green-600">$14 <span className="text-sm text-green-400">/ month</span></p>
        </div>
        <button className="w-full py-3 bg-green-600 text-white font-bold rounded-lg mt-auto">Get Free Quote</button>
      </div>
    </div>
  );
};

export const DebtConsolidation: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 custom-shadow h-full flex flex-col">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-red-500">💳</span> Debt Consolidation Savings
      </h3>
      <div className="space-y-4 flex-grow">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Total Debt ($)</label>
          <input type="number" placeholder="20000" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Current APR %</label>
            <input type="number" placeholder="18" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">New APR %</label>
            <input type="number" placeholder="8.5" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
          </div>
        </div>
        <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-center">
          <p className="text-xs text-red-600 font-bold mb-1 uppercase">Monthly Savings</p>
          <p className="text-2xl font-bold text-red-700">$125.00</p>
        </div>
        <button className="w-full py-3 bg-red-600 text-white font-bold rounded-lg mt-auto">Calculate Savings</button>
      </div>
    </div>
  );
};
