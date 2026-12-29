import React, { useState } from 'react';
import {
  ChefHat, ShoppingBag, Pill, Scissors, Factory,
  Laptop, Truck, HardHat, GraduationCap, Stethoscope, ShoppingCart,
  CheckSquare, Square, Info,
} from 'lucide-react';
import { useScrollRevealAll } from '../hooks/usePremium';

export default function AIRecommendations() {
  const [activeTab, setActiveTab] = useState('food');
  const [selectedLicenses, setSelectedLicenses] = useState({});
  const sectionRef = useScrollRevealAll();

  const categories = [
    { id: 'food', name: 'Food Business', icon: <ChefHat className="h-4 w-4" /> },
    { id: 'retail', name: 'Retail Shop', icon: <ShoppingBag className="h-4 w-4" /> },
    { id: 'pharmacy', name: 'Pharmacy', icon: <Pill className="h-4 w-4" /> },
    { id: 'salon', name: 'Salon & Spa', icon: <Scissors className="h-4 w-4" /> },
    { id: 'manufacturing', name: 'Manufacturing', icon: <Factory className="h-4 w-4" /> },
    { id: 'it', name: 'IT & Services', icon: <Laptop className="h-4 w-4" /> },
    { id: 'logistics', name: 'Transport & Logistics', icon: <Truck className="h-4 w-4" /> },
    { id: 'construction', name: 'Construction', icon: <HardHat className="h-4 w-4" /> },
    { id: 'education', name: 'Coaching & Education', icon: <GraduationCap className="h-4 w-4" /> },
    { id: 'healthcare', name: 'Clinic & Diagnostics', icon: <Stethoscope className="h-4 w-4" /> },
    { id: 'ecommerce', name: 'E-commerce Seller', icon: <ShoppingCart className="h-4 w-4" /> },
  ];

  const recommendations = {
    food: [
      { id: 'fssai', name: 'FSSAI License / Registration', auth: 'Food Safety and Standards Authority of India', crit: 'Mandatory', desc: 'Needed for all food business operators, from a small snack shop to a packing unit.' },
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed if turnover crosses ₹40 Lakhs for goods or ₹20 Lakhs for services.' },
      { id: 'shop_est', name: 'Shop & Establishment License', auth: 'State Labour Department', crit: 'Mandatory', desc: 'Covers working hours, wages and employee records for the shop.' },
      { id: 'trade', name: 'Trade License', auth: 'Municipal Corporation', crit: 'Required', desc: 'Lets the shop run trade activity in the local municipal area.' },
      { id: 'health_trade', name: 'Health Trade License', auth: 'Municipal Corporation', crit: 'Required', desc: 'Checks kitchen hygiene, water supply and waste disposal.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Recommended', desc: 'Gives MSME status for loans, subsidies and delayed payment protection.' },
    ],
    retail: [
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed for tax input credit, inter-state sales and buying from manufacturers.' },
      { id: 'shop_est', name: 'Shop & Establishment License', auth: 'State Labour Department', crit: 'Mandatory', desc: 'Register within 30 days of starting shop operations.' },
      { id: 'trade', name: 'Local Trade License', auth: 'Municipal Corporation', crit: 'Required', desc: 'Confirms that the business follows local safety laws and zoning rules.' },
      { id: 'legal_metrology', name: 'Legal Metrology (Weights & Measures)', auth: 'State Legal Metrology Department', crit: 'Required', desc: 'Needed for every weighing scale used to sell goods by weight.' },
      { id: 'prof_tax', name: 'Professional Tax Registration', auth: 'State Commercial Tax Department', crit: 'Required', desc: 'Needed when the shop has salaried staff, in states that charge this tax.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Recommended', desc: 'Gives access to low-interest loans, government schemes and subsidies.' },
    ],
    pharmacy: [
      { id: 'drug', name: 'Drug License (Retail)', auth: 'State Drug Control Organization', crit: 'Mandatory', desc: 'License to stock and sell medicines at the retail counter.' },
      { id: 'pharmacist', name: 'Pharmacist Registration', auth: 'State Pharmacy Council', crit: 'Mandatory', desc: 'The shop must have a registered pharmacist on duty during sale hours.' },
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed for selling medicines and other taxable goods.' },
      { id: 'shop_est', name: 'Shop & Establishment License', auth: 'State Labour Department', crit: 'Mandatory', desc: 'Shop registry for the medical retail premises and its staff.' },
      { id: 'trade', name: 'Local Trade License', auth: 'Municipal Corporation', crit: 'Required', desc: 'Permit from the local body to run the shop in that area.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Recommended', desc: 'Gives legal MSME status and credit benefits.' },
    ],
    salon: [
      { id: 'shop_est', name: 'Shop & Establishment License', auth: 'State Labour Department', crit: 'Mandatory', desc: 'Main document to run a commercial service premises.' },
      { id: 'health_trade', name: 'Health Trade License', auth: 'Municipal Corporation', crit: 'Mandatory', desc: 'Checks hygiene, water supply and sanitation of the salon.' },
      { id: 'prof_tax', name: 'Professional Tax Registration', auth: 'State Commercial Tax Department', crit: 'Required', desc: 'Applies to salaried staff and professionals in states that charge it.' },
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Required', desc: 'Needed above the turnover limit, or when you sell products online.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Recommended', desc: 'Helps in getting collateral-free loans for salon equipment.' },
    ],
    manufacturing: [
      { id: 'factory', name: 'Factory License', auth: 'Directorate of Industrial Safety', crit: 'Mandatory', desc: 'Needed if the unit runs machines with 10 or more workers.' },
      { id: 'pollution', name: 'Pollution NOC (Consent to Operate)', auth: 'State Pollution Control Board', crit: 'Mandatory', desc: 'Covers air emissions, waste discharge and noise limits.' },
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed for all inter-state supply and factory sales.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Mandatory', desc: 'Key for credit guarantee, subsidy claims and priority sector lending.' },
      { id: 'fire_noc', name: 'Fire Safety NOC', auth: 'State Fire Department', crit: 'Required', desc: 'Needed if the unit stores or handles flammable material.' },
      { id: 'trade', name: 'Trade License', auth: 'Municipal Corporation', crit: 'Required', desc: 'Permit from the local body to run the unit in that zone.' },
    ],
    it: [
      { id: 'incorporation', name: 'Company / LLP Registration', auth: 'Ministry of Corporate Affairs', crit: 'Recommended', desc: 'Needed to run the business as a private limited company or an LLP.' },
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed for service exports, and once turnover crosses ₹20 Lakhs.' },
      { id: 'prof_tax', name: 'Professional Tax Registration', auth: 'State Commercial Tax Department', crit: 'Required', desc: 'Needed in states that charge this tax on salaried staff.' },
      { id: 'shop_est', name: 'Shop & Establishment License', auth: 'State Labour Department', crit: 'Required', desc: 'Needed in most states once the team works from an office.' },
      { id: 'startup', name: 'Startup India Recognition', auth: 'DPIIT', crit: 'Recommended', desc: 'Gives tax and funding benefits to new startups.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Recommended', desc: 'Gives MSME status for payment protection and schemes.' },
    ],
    logistics: [
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed for goods transport and freight services.' },
      { id: 'permit', name: 'Goods Carriage Permit', auth: 'State Transport Department', crit: 'Mandatory', desc: 'Allows a goods vehicle to carry goods for hire.' },
      { id: 'eway', name: 'e-Way Bill Registration', auth: 'GST Network', crit: 'Required', desc: 'Needed to move goods above the value limit between states.' },
      { id: 'shop_est', name: 'Shop & Establishment License', auth: 'State Labour Department', crit: 'Required', desc: 'Needed for the office and staff at the transport desk.' },
      { id: 'trade', name: 'Local Trade License', auth: 'Municipal Corporation', crit: 'Required', desc: 'Permit from the local body for the office or warehouse.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Recommended', desc: 'Gives MSME status for loans and government schemes.' },
    ],
    construction: [
      { id: 'rera', name: 'RERA Registration', auth: 'State Real Estate Regulatory Authority', crit: 'Mandatory', desc: 'Needed for new and ongoing real estate projects.' },
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed for construction and works contract services.' },
      { id: 'bocw', name: 'BOCW Labour Cess Registration', auth: 'State Labour Department', crit: 'Mandatory', desc: 'A 1% cess on project cost for building worker welfare.' },
      { id: 'labour', name: 'Contract Labour License', auth: 'State Labour Department', crit: 'Required', desc: 'Needed when 20 or more contract workers are on site.' },
      { id: 'dust', name: 'Dust / Environment NOC', auth: 'State Pollution Control Board', crit: 'Required', desc: 'Needed for construction sites above the size limit.' },
      { id: 'trade', name: 'Local Trade License', auth: 'Municipal Corporation', crit: 'Required', desc: 'Permit from the local body for the office or yard.' },
    ],
    education: [
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Required', desc: 'Needed for coaching services above the GST turnover limit.' },
      { id: 'trade', name: 'Coaching Centre NOC / License', auth: 'Local Municipal Body', crit: 'Required', desc: 'NOC from the local body to run the centre in that building.' },
      { id: 'fire_noc', name: 'Fire Safety NOC', auth: 'State Fire Department', crit: 'Required', desc: 'Needed for centres above the allowed floor and student limit.' },
      { id: 'shop_est', name: 'Shop & Establishment License', auth: 'State Labour Department', crit: 'Required', desc: 'Needed for the centre and its staff in most states.' },
      { id: 'prof_tax', name: 'Professional Tax Registration', auth: 'State Commercial Tax Department', crit: 'Required', desc: 'Needed for salaried teachers in states that charge it.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Recommended', desc: 'Gives MSME status for loans and schemes.' },
    ],
    healthcare: [
      { id: 'clinical', name: 'Clinical Establishment Registration', auth: 'State Health Department', crit: 'Mandatory', desc: 'Needed for clinics, labs and diagnostic centres in most states.' },
      { id: 'biomed', name: 'Biomedical Waste Authorisation', auth: 'State Pollution Control Board', crit: 'Mandatory', desc: 'Needed for any clinic that makes biomedical waste.' },
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed for taxable services like health check-ups and sales.' },
      { id: 'drug', name: 'Drug License', auth: 'State Drug Control Organization', crit: 'Required', desc: 'Needed if the clinic stores or sells medicine.' },
      { id: 'shop_est', name: 'Shop & Establishment License', auth: 'State Labour Department', crit: 'Required', desc: 'Needed for the clinic premises and its staff.' },
      { id: 'prof_tax', name: 'Professional Tax Registration', auth: 'State Commercial Tax Department', crit: 'Required', desc: 'Needed for salaried doctors and staff in states that charge it.' },
    ],
    ecommerce: [
      { id: 'gst', name: 'GST Registration', auth: 'Department of Revenue', crit: 'Mandatory', desc: 'Needed for inter-state sales and for most marketplace sellers.' },
      { id: 'legal_metrology', name: 'Legal Metrology (Packaged Commodities)', auth: 'State Legal Metrology Department', crit: 'Required', desc: 'Needed for pre-packaged goods sold by weight or volume.' },
      { id: 'fssai', name: 'FSSAI License / Registration', auth: 'Food Safety and Standards Authority of India', crit: 'Required', desc: 'Needed if you sell food, drinks or health supplements.' },
      { id: 'trademark', name: 'Trademark Registration', auth: 'Controller General of Patents, Designs and Trade Marks', crit: 'Recommended', desc: 'Protects your brand name and logo.' },
      { id: 'udyam', name: 'MSME Udyam Registration', auth: 'Ministry of MSME', crit: 'Recommended', desc: 'Needed for the new-seller benefits of many marketplaces.' },
    ],
  };

  const toggleLicenseSelect = (key) => {
    setSelectedLicenses((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <section id="compliance" className="relative py-24 border-t border-border" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4">
        {/* Title */}
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Know Your Compliance Stack
          </h2>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            Select your business category to instantly see the primary licenses, permits, and tax registrations required by Indian law.
          </p>
          <div className="section-line" aria-hidden="true" />
        </div>

        {/* Tab Controls */}
        <div className="reveal mt-10 flex snap-x gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-12 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 snap-start items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[var(--gradient-brand)] text-white shadow-glow'
                  : 'border border-border bg-card text-ink-soft hover:bg-secondary hover:text-ink shadow-soft'
              }`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>

        {/* Recommendation Checklist Box */}
        <div className="reveal mx-auto mt-8 max-w-3xl rounded-3xl glass-dark p-4 shadow-card sm:p-6">
          <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
            <div>
              <span className="text-xs font-semibold text-brand uppercase tracking-wider">Required Licenses</span>
              <h3 className="text-base font-bold text-ink mt-0.5">Recommendations for {categories.find((c) => c.id === activeTab)?.name}</h3>
            </div>
            <div className="text-xs text-ink-soft flex items-center gap-1">
              <Info className="h-3.5 w-3.5 text-brand" /> Tap a document to mark it added
            </div>
          </div>

          <div className="reveal-stagger space-y-3">
            {recommendations[activeTab].map((rec) => {
              const key = `${activeTab}:${rec.id}`;
              const isSelected = selectedLicenses[key];
              return (
                <div
                  key={key}
                  onClick={() => toggleLicenseSelect(key)}
                  className={`group flex items-start gap-4 rounded-2xl p-4 transition cursor-pointer ${
                    isSelected
                      ? 'bg-brand/5 border border-brand/20 dark:bg-brand/10'
                      : 'bg-card border border-border hover:border-brand/30 hover:shadow-card'
                  }`}
                >
                  <div className="mt-1 shrink-0">
                    {isSelected ? (
                      <CheckSquare className="h-5 w-5 text-brand" />
                    ) : (
                      <Square className="h-5 w-5 text-ink-soft group-hover:text-brand transition-colors" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                      <h4 className={`font-bold text-sm ${isSelected ? 'text-brand' : 'text-ink group-hover:text-brand'} transition-colors`}>{rec.name}</h4>
                      <span className={`inline-block rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                        rec.crit === 'Mandatory' ? 'bg-destructive/10 text-destructive'
                        : rec.crit === 'Required' ? 'bg-warning-soft text-warning-foreground'
                        : 'bg-success-soft text-success-foreground'
                      }`}>
                        {rec.crit}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-ink-soft opacity-80">{rec.auth}</div>
                    <p className="mt-2 text-sm text-ink-soft leading-relaxed">{rec.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
