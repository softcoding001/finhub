
import React from 'react';
import { NAV_LINKS, HIGH_CPC_ARTICLES } from './constants';
import { AdPlaceholder } from './components/AdPlaceholder';
import { 
  ForexCalculator, 
  EMICalculator, 
  CreditCardStrategist, 
  AIAssistant,
  AutoInsuranceTool,
  PersonalInjuryLegal,
  LifeInsurancePlanner,
  DebtConsolidation
} from './components/Tools';
import { ArticleCard } from './components/ArticleCard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen pb-20">
      {/* Header Ad Space */}
      <AdPlaceholder type="header" className="mb-6" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">F</div>
            <span className="text-2xl font-black text-gray-900 tracking-tight">FinHub<span className="text-blue-600">Pro</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a key={link.name} href={link.href} className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">
                {link.name}
              </a>
            ))}
          </nav>
          <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all">
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 pt-12 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight mb-6">
              Master Your <br /><span className="text-blue-600">Profession.</span>
            </h1>
            <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
              High-precision tools for Finance, Real Estate, Law, and Wellness. Make smarter choices with expert-tier calculators and AI advice.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Finance', 'Loans', 'Real Estate', 'Education'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="bg-gradient-to-br from-blue-600 to-blue-400 rounded-3xl p-8 text-white relative shadow-2xl">
               <div className="absolute top-4 right-4 text-6xl opacity-20">📊</div>
               <h4 className="text-xl font-bold mb-4">"Mutual funds are the cornerstone of long-term wealth building."</h4>
               <p className="text-blue-100 text-sm">Join over 100,000+ professionals using FinHub Pro daily.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12 bg-gray-50">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Professional Box Tools</h2>
            <p className="text-gray-500">Essential calculators and planners for your daily needs.</p>
          </div>
          <a href="#" className="text-blue-600 font-bold text-sm border-b-2 border-blue-600">Explore All</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CreditCardStrategist />
          <EMICalculator />
          <div className="bg-white rounded-2xl p-6 custom-shadow border-t-4 border-green-500">
             <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-green-500">🏠</span> Mortgage & Refinance
             </h3>
             <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Home Price ($)</label>
                    <input type="number" defaultValue={400000} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Down Payment ($)</label>
                    <input type="number" defaultValue={80000} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
                  </div>
                </div>
                <div className="p-4 bg-green-600 rounded-xl text-white text-center">
                  <p className="text-xs uppercase opacity-80 mb-1">Estimated Payment</p>
                  <p className="text-3xl font-bold">$2,023 <span className="text-sm font-normal">/ month</span></p>
                </div>
                <button className="w-full py-3 border-2 border-green-600 text-green-600 font-bold rounded-lg hover:bg-green-600 hover:text-white transition-colors">Compare Rates</button>
             </div>
          </div>
          
          <AutoInsuranceTool />
          
          <div className="bg-white rounded-2xl p-6 custom-shadow border-t-4 border-indigo-500">
             <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-indigo-500">💻</span> Software Training Explorer
             </h3>
             <p className="text-xs text-gray-500 mb-4 uppercase font-bold">Recommended Courses for 2024</p>
             <div className="space-y-3">
               {[
                 { name: 'Full Stack JavaScript', salary: '$110k+' },
                 { name: 'Cloud Architecture (AWS)', salary: '$140k+' },
                 { name: 'Data Science & AI', salary: '$130k+' }
               ].map(c => (
                 <div key={c.name} className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg border border-indigo-100">
                    <span className="text-sm font-bold text-indigo-900">{c.name}</span>
                    <span className="text-xs text-indigo-500 font-bold">{c.salary} avg.</span>
                 </div>
               ))}
               <button className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg mt-2">Browse Courses</button>
             </div>
          </div>

          <div className="bg-white rounded-2xl p-6 custom-shadow border-t-4 border-red-500">
             <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-red-500">🥗</span> Personalized Diet Planner
             </h3>
             <div className="space-y-4">
               <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Primary Goal</label>
                  <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none">
                    <option>Weight Loss</option>
                    <option>Muscle Gain</option>
                    <option>Balanced Living</option>
                  </select>
               </div>
               <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Activity Level</label>
                  <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none">
                    <option>Sedentary</option>
                    <option>Moderate</option>
                    <option>Active</option>
                  </select>
               </div>
               <button className="w-full py-3 bg-red-600 text-white font-bold rounded-lg mt-2">Generate Plan</button>
             </div>
          </div>

          <PersonalInjuryLegal />
          <LifeInsurancePlanner />
          <DebtConsolidation />
          <ForexCalculator />

          <div className="bg-white rounded-2xl p-6 custom-shadow h-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-blue-500">🏥</span> Village Medical Guide
            </h3>
            <p className="text-sm text-gray-500 mb-4">Search local primary care or village medical centers...</p>
            <input type="text" placeholder="Enter Zip Code or City" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg mb-4 outline-none" />
            <button className="w-full py-3 bg-emerald-600 text-white font-bold rounded-lg">Find Doctors Nearby</button>
          </div>
        </div>

        {/* AI Assistant Banner */}
        <div className="mt-12">
          <AIAssistant />
        </div>
      </section>

      {/* Inline Ad Space */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <AdPlaceholder type="inline" />
      </div>

      {/* High-CPC Article Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-2">High-CPC Guides</h2>
            <p className="text-gray-500 max-w-lg">In-depth analysis and expert advice on the most valuable sectors in finance and law today.</p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
             {['All', 'Finance & Loans', 'Insurance', 'Legal Services', 'Real Estate', 'Education'].map(cat => (
               <button key={cat} className="whitespace-nowrap px-6 py-2 rounded-full border border-gray-200 text-sm font-bold hover:bg-blue-600 hover:text-white transition-all">
                 {cat}
               </button>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HIGH_CPC_ARTICLES.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">F</div>
              <span className="text-2xl font-black tracking-tight">FinHub<span className="text-blue-600">Pro</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Your comprehensive destination for professional tools, calculators, and legal guidance. We empower millions with accurate financial data.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-gray-200 uppercase tracking-widest text-xs">Tools & Resources</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400">Forex Calculator</a></li>
              <li><a href="#" className="hover:text-blue-400">EMI Planner</a></li>
              <li><a href="#" className="hover:text-blue-400">Insurance Estimator</a></li>
              <li><a href="#" className="hover:text-blue-400">Legal Guide</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-gray-200 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-400">Cookie Settings</a></li>
              <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-16 mt-16 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2024 FinHub Pro. All professional tools property of their respective owners.</p>
          <div className="flex gap-6">
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
