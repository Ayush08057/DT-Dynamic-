import React from 'react';
import { ShieldCheck, Truck, Wrench, RotateCcw, Tv, CheckCircle2, Phone, Mail } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
          Precision Engineering
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#101B35]">
          The DT Dynamic Heritage
        </h1>
        <p className="text-sm text-[#64748B] max-w-2xl mx-auto">
          Pioneering high-definition visual engineering and spatial acoustic craftsmanship for luxury homes across India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-10 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
          alt="DT Aura Living Room"
          className="rounded-2xl border border-slate-100 shadow-lg object-cover"
        />
        <div className="space-y-4 text-xs sm:text-sm text-[#64748B] leading-relaxed">
          <h3 className="text-xl font-bold text-[#101B35]">Vision Built Without Compromise</h3>
          <p>
            DT Dynamic Televisions was established with a singular objective: to bring cinema-grade Quantum Dot QLED displays and studio acoustic mastery into Indian living spaces without the inflated pricing of legacy brands.
          </p>
          <p>
            From our zero-bezel aviation alloy frames to customized Dolby Atmos acoustic chambers and Google TV 5.0 operating intelligence, every Aura Series television is engineered for immersive elegance.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <span className="flex items-center gap-2 text-[#176BFF] font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#176BFF]" /> 100% Certified A+ Grade Glass Panels
            </span>
            <span className="flex items-center gap-2 text-[#176BFF] font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#176BFF]" /> 1,200+ Doorstep Service Centers Across India
            </span>
            <span className="flex items-center gap-2 text-[#176BFF] font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#176BFF]" /> Complimentary White-Glove Installation on all QLED Models
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WarrantyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-7">
      <div className="bg-white/85 backdrop-blur-xl border border-white/95 p-8 rounded-3xl space-y-2 text-center shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <ShieldCheck className="w-12 h-12 text-[#176BFF] mx-auto" />
        <h1 className="text-3xl font-black text-[#101B35]">2-Year Brand Warranty & Home Service</h1>
        <p className="text-xs text-[#64748B]">
          Complete peace of mind with doorstep technician service across India.
        </p>
      </div>

      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-8 space-y-6 text-xs text-[#64748B] leading-relaxed shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <h3 className="text-base font-bold text-[#101B35] uppercase">Warranty Coverage Terms:</h3>
        <ul className="space-y-3 list-disc pl-5">
          <li><strong className="text-[#101B35]">2-Year Comprehensive Warranty:</strong> Covers mainboard, power module, audio circuitry, and remote control.</li>
          <li><strong className="text-[#101B35]">3-Year Panel Replacement Support:</strong> Specialized coverage against manufacturing display defects and horizontal/vertical line failures.</li>
          <li><strong className="text-[#101B35]">Doorstep Technician Service:</strong> Authorized technician visit within 48 hours in over 19,000 Indian PIN codes.</li>
          <li><strong className="text-[#101B35]">Proof of Purchase:</strong> Your order invoice automatically serves as your digital warranty registration card.</li>
        </ul>

        <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-100 flex items-center justify-between">
          <span className="font-semibold text-[#101B35]">Need Warranty Claim or Service Booking?</span>
          <a
            href="tel:+919370967358"
            className="btn-primary-blue px-4 py-2 rounded-full font-bold text-xs uppercase"
          >
            Call +91 93709 67358
          </a>
        </div>
      </div>
    </div>
  );
}

export function InstallationPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-7">
      <div className="bg-white/85 backdrop-blur-xl border border-white/95 p-8 rounded-3xl space-y-2 text-center shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <Wrench className="w-12 h-12 text-[#176BFF] mx-auto" />
        <h1 className="text-3xl font-black text-[#101B35]">Free Doorstep Wall Mount Installation</h1>
        <p className="text-xs text-[#64748B]">
          Professional installation and live demonstration within 48 hours of delivery.
        </p>
      </div>

      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-8 space-y-6 text-xs text-[#64748B] leading-relaxed shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <h3 className="text-base font-bold text-[#101B35] uppercase">What is Included in Free Installation:</h3>
        <ul className="space-y-3 list-disc pl-5">
          <li>Unboxing and physical verification of panel condition in front of the customer.</li>
          <li>Standard heavy-duty metal wall mount bracket supplied with the television.</li>
          <li>Wall drilling and secure alignment on masonry or RCC walls.</li>
          <li>Table-top stand assembly if preferred by the customer.</li>
          <li>Wi-Fi network connection, Google TV account setup, and streaming app walkthrough.</li>
        </ul>
      </div>
    </div>
  );
}

export function ShippingRefundPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-7">
      <div className="bg-white/85 backdrop-blur-xl border border-white/95 p-8 rounded-3xl space-y-2 text-center shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <Truck className="w-12 h-12 text-[#176BFF] mx-auto" />
        <h1 className="text-3xl font-black text-[#101B35]">Shipping &amp; 7-Day Replacement Policy</h1>
        <p className="text-xs text-[#64748B]">
          White-glove transit and transparent replacement terms.
        </p>
      </div>

      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-8 space-y-6 text-xs text-[#64748B] leading-relaxed shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <h3 className="text-base font-bold text-[#101B35] uppercase">Shipping Timeline:</h3>
        <p>
          All televisions are packed in heavy-duty 7-ply honeycomb cushioned crates and shipped through specialized express carriers (BlueDart Express). Delivery is completed within 4 to 6 business days pan-India with 100% transit insurance.
        </p>

        <h3 className="text-base font-bold text-[#101B35] uppercase pt-4">7-Day Replacement Guarantee:</h3>
        <p>
          In the rare event of transit damage or manufacturing defect verified during technician unboxing, DT Dynamic provides a 7-day immediate brand replacement without courier charges.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  const sections = [
    {
      num: '01',
      title: 'PHYSICAL DAMAGE',
      body: "Physical damage, including a broken or cracked screen, impact damage, or damage to the cabinet/body, is not covered under the company's warranty."
    },
    {
      num: '02',
      title: 'BURN / ELECTRICAL DAMAGE',
      body: "Damage caused by burning, overheating, electrical mishandling or an external electrical event is not covered under the company's warranty, where confirmed by technical inspection."
    },
    {
      num: '03',
      title: 'VOLTAGE FLUCTUATION & POWER SURGES',
      body: "Damage caused by voltage fluctuations, power surges or an improper electrical supply is excluded from the company's warranty where the cause is established through technical inspection."
    },
    {
      num: '04',
      title: 'WATER & MOISTURE DAMAGE',
      body: "Damage caused by water, liquid spills, moisture or exposure to damp conditions is not covered under the company's warranty where confirmed by technical inspection."
    },
    {
      num: '05',
      title: 'INSTALLATION & HOME SERVICE',
      body: "Home installation will be arranged within 72 working hours of the installation request. Home service will be provided within the company's serviceable areas. Appointment timing will be coordinated with the customer."
    },
    {
      num: '06',
      title: 'SERVICE TIMELINE',
      body: 'We aim to resolve minor technical issues within 7 working days. Major technical issues may require up to 15 working days. The customer will be informed if an unforeseen delay affects the expected timeline.'
    },
    {
      num: '07',
      title: 'REPAIR & REPLACEMENT',
      body: 'If the LED TV cannot reasonably be repaired, we will first try to provide the same model. If that model is unavailable, an equivalent latest available model may be provided. Older versions may not be supplied because product designs, cabinets and software are periodically updated.'
    },
    {
      num: '08',
      title: 'COMPREHENSIVE WARRANTY',
      body: 'The product carries a 2-year comprehensive warranty covering the Panel, Main Board, Sound System and Software, subject to the terms and exclusions stated in this policy.'
    },
    {
      num: '09',
      title: 'WARRANTY VALIDITY & PROOF OF PURCHASE',
      body: 'The 2-year warranty period starts from the date of purchase. A valid purchase invoice/bill showing the purchase date and product details must be provided for warranty verification.'
    },
    {
      num: '10',
      title: 'WARRANTY SEAL & UNAUTHORISED REPAIR',
      body: 'The company warranty seal should remain intact. Customers should not open the LED TV or arrange repairs through unauthorised technicians. Unauthorised opening, tampering or repair may affect warranty coverage for faults caused by or connected with that work.'
    },
    {
      num: '11',
      title: 'REMOTE CONTROL',
      body: "The remote control is not included in the company's 2-year warranty coverage."
    },
    {
      num: '12',
      title: 'NEW-PRODUCT REPLACEMENT POLICY',
      body: "If a newly purchased LED TV develops a technical fault within 15 days from the date of purchase, the customer may request an assessment by the company's authorised service team. After technical inspection and verification, the company will determine the appropriate service solution, which may include repair or replacement with a new unit. Replacement is not automatic solely on the basis of a reported fault."
    },
    {
      num: '13',
      title: 'WARRANTY CLAIMS & COOPERATION',
      body: 'Please keep the purchase invoice and product serial number available when requesting service. Customers are requested to provide reasonable access to the product and cooperate with the authorised service team during inspection and service.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest">
          Terms & Conditions
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#101B35]">
          DT DYNAMIC AURA SERIES WARRANTY & SERVICE POLICY
        </h1>
        <p className="text-sm text-[#475569] leading-relaxed">
          This document explains the company&apos;s warranty coverage, exclusions, and service process for DT Dynamic Aura Series products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {sections.map((item) => (
          <div key={item.num} className="bg-white/85 p-6 rounded-2xl border border-white shadow-sm space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-[#176BFF]/10 text-[#176BFF] text-xs font-black">
                {item.num}
              </span>
              <h2 className="text-sm sm:text-base font-bold text-[#101B35] uppercase tracking-wide">
                {item.title}
              </h2>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              {item.body}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white/90 p-6 sm:p-8 rounded-3xl border border-white shadow-sm space-y-3">
        <h2 className="text-base font-black text-[#101B35] uppercase tracking-wide">
          OUR COMMITMENT
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Our aim is to provide reliable products, timely home service and the best possible customer support. We sincerely appreciate your cooperation and continued trust in our brand. Thank you for choosing DT DYNAMIC AURA SERIES.
        </p>
        <p className="text-xs text-[#64748B]">
          For assistance, please contact your authorised dealer or the service contact provided with your purchase (+91 93709 67358).
        </p>
      </div>
    </div>
  );
}
