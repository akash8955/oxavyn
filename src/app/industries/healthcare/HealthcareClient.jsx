"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DynamicMedia from '@/components/DynamicMedia';
import ResponsiveVideo from '@/components/ResponsiveVideo';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';

export default function HealthcareClient() {
  const [formData, setFormData] = useState({
    industryCategory: "Healthcare",
    fullName: "",
    email: "",
    organizationName: "",
    organizationType: "",
    interests: [],
    challenge: ""
  });
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const scrollToEnquiry = (e) => {
    e.preventDefault();
    const formElement = document.getElementById("healthcare-enquiry");
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInterestChange = (e) => {
    const value = e.target.value;
    const isChecked = e.target.selected;
    
    // For a standard multi-select, React handles the 'value' as an array if we use an array in state.
    // However, native multi-select onChange events require iterating over selectedOptions.
    const options = e.target.options;
    const selectedValues = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedValues.push(options[i].value);
      }
    }
    setFormData({ ...formData, interests: selectedValues });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('Submitting...');
    try {
      const res = await fetch('/api/industry-queries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSubmitStatus("Thanks for contacting Oxavyn. We will contact to you shortly with a solution.");
        setFormData({
          industryCategory: "Healthcare",
          fullName: "",
          email: "",
          organizationName: "",
          organizationType: "",
          interests: [],
          challenge: ""
        });
        setTimeout(() => setSubmitStatus(''), 8000);
      } else {
        setSubmitStatus("Error submitting form. Please try again.");
      }
    } catch (err) {
      setSubmitStatus("Error submitting form. Please try again.");
    }
  };

  return (
    <div className="hc-wrapper">
      {/* Ambient background glows */}
      <div className="hc-ambient-bg">
        <div className="hc-ambient-blob hc-blob-1"></div>
        <div className="hc-ambient-blob hc-blob-2"></div>
        <div className="hc-ambient-blob hc-blob-3"></div>
        <div className="hc-ambient-blob hc-blob-4"></div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="hc-section hc-hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div className="hc-container" style={{ width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            
            {/* HEADING FIRST */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              style={{ textAlign: 'center', marginBottom: '2rem' }}
            >
              <motion.div variants={fadeInUp} className="hc-eyebrow">OXAVYN FOR HEALTHCARE</motion.div>
              <motion.h1 variants={fadeInUp} className="hc-heading-primary" style={{ maxWidth: '900px', margin: '0 auto 1.5rem' }}>
                Transform Healthcare Into a Connected, Intelligent System.
              </motion.h1>
            </motion.div>
            
            {/* MEDIA SECOND */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{ width: '100%', maxWidth: '1100px', margin: '0 auto 3rem' }}
            >
              <div className="career-video-container">
                <ResponsiveVideo page="INDUSTRIES" section="Healthcare" title="Transform Healthcare" controls />
              </div>
            </motion.div>

            {/* SUBHEADING / PARAGRAPH THIRD */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              style={{ textAlign: 'center', width: '100%', maxWidth: '800px', margin: '0 auto' }}
            >
              <motion.p className="hc-subheading" variants={fadeInUp} style={{ margin: '0 auto 1rem' }}>
                Bring patients, healthcare teams, operations, data, and business processes together through one intelligent digital ecosystem.
              </motion.p>
              
              <motion.p className="hc-paragraph" variants={fadeInUp} style={{ margin: '0 auto 2rem' }}>
                Healthcare organizations manage thousands of interactions every day — from patient enquiries and appointments to clinical operations, billing, inventory, staff coordination, reporting, and follow-ups. Oxavyn helps connect these processes through integrated healthcare technology, CRM, ERP, analytics, and automation, creating a more organized and efficient digital environment.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="hc-hero-buttons">
                <button className="hc-btn-primary" onClick={scrollToEnquiry}>Explore Healthcare Solutions</button>
                <button className="hc-btn-secondary" onClick={scrollToEnquiry}>Talk to Oxavyn</button>
              </motion.div>
            </motion.div>
            
          </div>
        </div>
      </section>



      {/* 3. OXAVYN HEALTHCARE ECOSYSTEM */}
      <section className="hc-section">
        <div className="hc-container hc-mobile-flex">
          <motion.div className="hc-center-text hc-order-heading" style={{ maxWidth: '900px', margin: '0 auto' }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 className="hc-heading-secondary" variants={fadeInUp}>One Healthcare Ecosystem. Multiple Connected Capabilities.</motion.h2>
          </motion.div>

          <motion.div className="hc-ecosystem hc-order-media" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <div className="hc-eco-center">OXAVYN HEALTHCARE PLATFORM</div>
            
            {/* Hub nodes using absolute positioning for the diagram */}
            <div className="hc-eco-node" style={{ top: '10%', left: '50%', transform: 'translateX(-50%)' }}>Healthcare Management</div>
            <div className="hc-eco-node" style={{ top: '25%', right: '15%' }}>CRM</div>
            <div className="hc-eco-node" style={{ top: '50%', right: '5%', transform: 'translateY(-50%)' }}>ERP</div>
            <div className="hc-eco-node" style={{ bottom: '25%', right: '15%' }}>Data Analytics</div>
            <div className="hc-eco-node" style={{ bottom: '10%', left: '50%', transform: 'translateX(-50%)' }}>Automation</div>
            <div className="hc-eco-node" style={{ bottom: '25%', left: '15%' }}>Patient Experience</div>
            <div className="hc-eco-node" style={{ top: '50%', left: '5%', transform: 'translateY(-50%)' }}>Operations</div>
            <div className="hc-eco-node" style={{ top: '25%', left: '15%' }}>Reporting</div>
            
            {/* SVG Connecting Lines */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
              <circle cx="50%" cy="50%" r="200" fill="none" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="80%" y2="28%" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="90%" y2="50%" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="80%" y2="72%" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="20%" y2="72%" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="10%" y2="50%" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="20%" y2="28%" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
            </svg>
          </motion.div>

          <motion.div className="hc-center-text hc-order-paragraph" style={{ maxWidth: '900px', margin: '0 auto' }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.p className="hc-paragraph" variants={fadeInUp}>
              Oxavyn's healthcare technology approach connects essential business and operational functions into a unified digital environment. Instead of treating CRM, ERP, analytics, and automation as separate solutions, the platform can be designed around how your organization actually operates.
            </motion.p>
          </motion.div>
        </div>
      </section>




      {/* 6. HEALTHCARE ERP */}
      <section className="hc-section hc-section-alt">
        <div className="hc-container std-layout-section">
          
          <div className="std-layout-split reverse">
            {/* TEXT SIDE */}
            <div className="std-text-side">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-heading">
                <motion.h2 variants={fadeInUp} className="hc-heading-secondary" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Run Healthcare Operations With ERP Intelligence.</motion.h2>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="std-paragraph">
                <motion.h3 variants={fadeInUp} className="hc-subheading" style={{ textAlign: 'left', marginBottom: '1rem' }}>Connect the business side of healthcare with operational reality.</motion.h3>
                <motion.p variants={fadeInUp} className="hc-paragraph" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                  Healthcare organizations require more than patient-facing technology. Procurement, finance, inventory, human resources, vendors, assets, and internal workflows also need to work together. Oxavyn's ERP approach can connect these functions to provide a more unified operational foundation.
                </motion.p>
              </motion.div>
            </div>

            {/* MEDIA SIDE */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="std-media-side">
              <div style={{ minHeight: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <DynamicMedia page="INDUSTRIES" section="Healthcare" title="Run Healthcare Operations" alt="Healthcare ERP and clinic management workflow dashboard interface" style={{ width: '100%', height: '100%', minHeight: '350px', objectFit: 'cover', borderRadius: '12px' }} />
              </div>
            </motion.div>
          </div>

          {/* FEATURES / CARDS BELOW */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-feature-card">
            <div className="hc-2col-grid" style={{ marginTop: '4rem' }}>
              {[
                { title: "Finance", desc: "Financial workflows, reporting, and operational visibility." },
                { title: "HR", desc: "Employee information, workflows, attendance, and organizational processes." },
                { title: "Procurement", desc: "Manage purchasing workflows and vendor interactions." },
                { title: "Inventory", desc: "Track stock levels, movement, and supply-related information." },
                { title: "Assets", desc: "Maintain visibility across organizational assets and resources." },
                { title: "Operations", desc: "Connect internal processes across departments." }
              ].map((item, idx) => (
                <motion.div key={idx} className="hc-glass-card" variants={fadeInUp} style={{ padding: '2rem' }}>
                  <div className="hc-ambient-border-glow"></div>
                  <h4 className="hc-problem-title">{item.title}</h4>
                  <p className="hc-problem-desc" style={{ marginBottom: 0 }}>{item.desc}</p>
                  <div className="hc-card-glow"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* 7. DATA ANALYTICS & BUSINESS INTELLIGENCE */}
      <section className="hc-section">
        <div className="hc-container std-layout-section">
          
          <div className="std-layout-split">
            {/* TEXT SIDE */}
            <div className="std-text-side">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-heading">
                <motion.h2 variants={fadeInUp} className="hc-heading-secondary" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Turn Healthcare Data Into Actionable Intelligence.</motion.h2>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="std-paragraph">
                <motion.p variants={fadeInUp} className="hc-paragraph" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                  Healthcare organizations generate large volumes of operational, financial, patient, and administrative data. The challenge is turning that information into insights that decision-makers can actually use. Oxavyn can provide analytics and reporting environments that bring important information together and make organizational performance easier to understand.
                </motion.p>
              </motion.div>
            </div>

            {/* MEDIA SIDE */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="std-media-side">
              <div style={{ minHeight: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <DynamicMedia page="INDUSTRIES" section="Healthcare" title="Turn Healthcare Data" alt="Healthcare analytics and patient data intelligence reporting dashboard" style={{ width: '100%', height: '100%', minHeight: '350px', objectFit: 'cover', borderRadius: '12px' }} />
              </div>
            </motion.div>
          </div>

          {/* FEATURES / CARDS BELOW */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-feature-card">
            <div className="hc-2col-grid" style={{ marginTop: '4rem' }}>
              {[
                { title: "Patient Analytics", desc: "Understand patient activity, trends, and engagement." },
                { title: "Operational Analytics", desc: "Monitor appointments, departments, workloads, and operational performance." },
                { title: "Financial Analytics", desc: "Understand revenue, expenses, billing activity, and financial trends." },
                { title: "Resource Analytics", desc: "Monitor staff, inventory, assets, and resource utilization." },
                { title: "Management Dashboards", desc: "Give leadership teams centralized performance visibility." },
                { title: "Predictive Insights", desc: "Use historical and operational data to identify patterns and support better planning." }
              ].map((item, idx) => (
                <motion.div key={idx} className="hc-glass-card" variants={fadeInUp} style={{ padding: '2rem' }}>
                  <div className="hc-ambient-border-glow"></div>
                  <h4 className="hc-problem-title">{item.title}</h4>
                  <p className="hc-problem-desc" style={{ marginBottom: 0 }}>{item.desc}</p>
                  <div className="hc-card-glow"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>




      {/* 10. ROLE-BASED EXPERIENCE */}
      <section className="hc-section hc-section-alt">
        <div className="hc-container">
          <motion.div className="hc-center-text" style={{ maxWidth: '800px', marginBottom: '4rem' }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 className="hc-heading-secondary" variants={fadeInUp}>Role-Based Experience</motion.h2>
          </motion.div>

          <div className="hc-3col-grid">
            {[
              { title: "Hospital Management", sub: "See the organization clearly.", desc: "Dashboards, analytics, financial visibility, operational monitoring, and strategic insights." },
              { title: "Doctors & Professionals", sub: "Spend more time where it matters.", desc: "Reduce unnecessary administrative friction and improve access to relevant workflows and information." },
              { title: "Operations Teams", sub: "Coordinate with greater clarity.", desc: "Manage appointments, tasks, departments, resources, and operational processes." },
              { title: "Patients", sub: "Experience simpler interactions.", desc: "Improve communication, appointment experiences, follow-ups, and engagement." },
              { title: "Finance & Admin", sub: "Connect the business side.", desc: "Improve visibility into billing, procurement, inventory, finance, and organizational workflows." }
            ].map((role, idx) => (
              <motion.div key={idx} className="hc-glass-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                <div className="hc-ambient-border-glow"></div>
                <h4 className="hc-problem-title">{role.title}</h4>
                <div style={{ color: '#6366f1', fontWeight: '600', marginBottom: '0.75rem', fontSize: '0.9rem' }}>{role.sub}</div>
                <p className="hc-problem-desc" style={{ marginBottom: 0 }}>{role.desc}</p>
                <div className="hc-card-glow"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. WHY OXAVYN FOR HEALTHCARE */}
      <section className="hc-section">
        <div className="hc-container">
          <motion.div className="hc-center-text" style={{ maxWidth: '800px', marginBottom: '4rem' }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.span className="hc-eyebrow" variants={fadeInUp}>THE ADVANTAGE</motion.span>
            <motion.h2 className="hc-heading-secondary" variants={fadeInUp}>Why Oxavyn for Healthcare</motion.h2>
          </motion.div>

          <div className="hc-3col-grid">
            {[
              { title: "Connected", desc: "Bring different operational functions into one ecosystem." },
              { title: "Scalable", desc: "Design the technology architecture around organizational growth." },
              { title: "Intelligent", desc: "Use analytics and automation to support better decisions." },
              { title: "Secure", desc: "Build systems with appropriate access control and organizational security requirements." },
              { title: "Customizable", desc: "Adapt workflows to the specific needs of hospitals, clinics, diagnostic centers, and organizations." },
              { title: "Automated", desc: "Reduce repetitive administrative work through connected workflows." }
            ].map((feature, idx) => (
              <motion.div key={idx} className="hc-glass-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                <div className="hc-ambient-border-glow"></div>
                <h4 className="hc-problem-title">{feature.title}</h4>
                <p className="hc-problem-desc" style={{ marginBottom: 0 }}>{feature.desc}</p>
                <div className="hc-card-glow"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* FINAL ENQUIRY FORM */}
      <section className="hc-section" id="healthcare-enquiry" style={{ background: 'linear-gradient(180deg, transparent, rgba(167, 139, 250, 0.08))' }}>
        <div className="hc-container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <motion.div style={{ position: 'relative' }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="hc-form-glow-bg"></div>
              <div className="hc-glass-card">
                <div className="hc-ambient-border-glow"></div>
                
                <h3 className="hc-problem-title" style={{ fontSize: '1.8rem', marginBottom: '0.5rem', textAlign: 'center' }}>Let's Discuss Your Healthcare Technology Needs</h3>
                <p className="hc-problem-desc" style={{ marginBottom: '2.5rem', textAlign: 'center' }}>Tell us what you're looking to improve.</p>

                {/* TODO: Connect to Oxavyn backend/CRM */}
                <form onSubmit={handleSubmit}>
                  <div className="hc-input-group">
                    <label className="hc-label-input">Full Name</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="hc-input" placeholder="Enter your full name" required />
                  </div>
                  
                  <div className="hc-input-group">
                    <label className="hc-label-input">Work Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="hc-input" placeholder="Enter your business email" required />
                  </div>

                  <div className="hc-input-group">
                    <label className="hc-label-input">Organization Name</label>
                    <input type="text" name="organizationName" value={formData.organizationName} onChange={handleChange} className="hc-input" placeholder="Enter hospital / clinic / organization name" required />
                  </div>

                  <div className="hc-input-group">
                    <label className="hc-label-input">Organization Type</label>
                    <select className="hc-input hc-select" name="organizationType" value={formData.organizationType} onChange={handleChange} required>
                      <option value="" disabled>Select Organization Type</option>
                      <option value="Hospital">Hospital</option>
                      <option value="Clinic">Clinic</option>
                      <option value="Diagnostic Center">Diagnostic Center</option>
                      <option value="Healthcare Group">Healthcare Group</option>
                      <option value="Medical Organization">Medical Organization</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="hc-input-group">
                    <label className="hc-label-input">Areas of Interest (Select multiple)</label>
                    <select multiple className="hc-input hc-select" value={formData.interests} onChange={handleInterestChange}>
                      <option value="Healthcare Management">Healthcare Management</option>
                      <option value="CRM">CRM</option>
                      <option value="ERP">ERP</option>
                      <option value="Data Analytics">Data Analytics</option>
                      <option value="Business Intelligence">Business Intelligence</option>
                      <option value="Automation">Automation</option>
                      <option value="System Integration">System Integration</option>
                      <option value="Custom Software">Custom Software</option>
                    </select>
                  </div>

                  <div className="hc-input-group">
                    <label className="hc-label-input">Current Challenge</label>
                    <textarea name="challenge" value={formData.challenge} onChange={handleChange} className="hc-input" style={{ minHeight: '100px', resize: 'vertical' }} placeholder="Tell us about your current process or challenge..." required></textarea>
                  </div>

                  <button type="submit" className="hc-btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={submitStatus === 'Submitting...'}>
                    Send Enquiry
                  </button>
                  {submitStatus && <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#10b981', marginTop: '1rem', fontWeight: 500 }}>{submitStatus}</p>}
                  <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#888', marginTop: '1rem', marginBottom: 0 }}>
                    Our team will review your enquiry and help identify the appropriate next step.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Healthcare Software Solutions, FAQs & Related Services"
        eyebrow="HEALTHCARE SOFTWARE DEVELOPMENT & FAQ"
        sections={[
          {
            heading: 'Build Better Digital Experiences for Healthcare Businesses',
            paragraphs: [
              'Healthcare organisations rely on structured digital systems to coordinate appointments, patient records, administrative operations, and communication cleanly.',
              'OXAVYN develops custom healthcare software tailored to clinical and operational requirements—from patient-facing portals to hospital and clinic management software.',
            ],
          },
          {
            heading: 'Our Healthcare Software Development Services',
            bullets: [
              'Hospital Management Software — organise administrative workflows, departments, and records',
              'Clinic Management Software — appointment scheduling, patient registration, and clinic operations',
              'Patient Management Systems — structured applications for patient information workflows',
              'Healthcare Web Applications — responsive platforms for healthcare service providers and startups',
              'Patient Portals — allow users to manage appointments and view permitted service updates',
              'Appointment Booking Systems — scheduling workflows for clinics and practitioners',
              'Healthcare CRM Solutions — streamline patient enquiries and communication history',
              'Healthcare Workflow Automation — automate reminders, administrative tasks, and notifications',
            ],
          },
          {
            heading: 'Digital Solutions for Different Healthcare Businesses',
            bullets: [
              'Hospitals and multi-speciality healthcare facilities',
              'Clinics and independent medical practices',
              'Diagnostic and pathology testing centres',
              'Healthcare startups and digital service platforms',
              'Healthcare service providers and medical administration teams',
            ],
          },
          {
            heading: 'Important Features for Healthcare Software',
            paragraphs: [
              'Healthcare software may include role-based access control, appointment scheduling, patient registration, administrative dashboards, reporting, reminders, and third-party API integrations. Applicable privacy, security, and regulatory requirements must be planned around deployment location, services offered, and handled data.',
            ],
          },
        ]}
        processHeading="Our Healthcare Software Development Process"
        processSteps={[
          'Understand healthcare operational and compliance requirements',
          'Define application features and role-based user permissions',
          'Plan system architecture and structured data handling',
          'Design accessible, user-friendly patient and staff interfaces',
          'Develop frontend, backend, and compatible API integrations',
          'Test functionality, access controls, and performance',
          'Deploy and support ongoing operational improvements',
        ]}
        faqs={[
          {
            q: 'What is healthcare software development?',
            a: 'Healthcare software development involves designing and building digital applications that support healthcare administration, clinic management, patient-related workflows, and hospital operations.',
          },
          {
            q: 'Can OXAVYN develop custom hospital management software?',
            a: 'Yes. OXAVYN develops custom hospital management software engineered around your departments, roles, and operational requirements.',
          },
          {
            q: 'Can you develop clinic appointment booking software?',
            a: 'Yes. Custom appointment scheduling, slot management, and automated reminder workflows can be built for clinics and healthcare providers.',
          },
          {
            q: 'Can healthcare software integrate with existing systems?',
            a: 'Integrations with compatible lab, billing, CRM, or external software can be developed when documented APIs and permissions are available.',
          },
          {
            q: 'Is healthcare software required to follow data privacy regulations?',
            a: 'Healthcare applications often process sensitive personal data; applicable privacy, security, and regulatory requirements are evaluated for the relevant jurisdiction and use case.',
          },
          {
            q: 'Can you build a patient portal?',
            a: 'Yes. OXAVYN builds role-based patient portals supporting appointment booking, account management, and access to permitted service information.',
          },
        ]}
        linksHeading="Related OXAVYN Healthcare & Engineering Services"
        internalLinks={[
          { label: 'Custom Software Development', href: '/services/custom-software' },
          { label: 'AI Development', href: '/services/ai-development' },
          { label: 'Data Analytics', href: '/services/data-analytics' },
          { label: 'Workflow Automation', href: '/services/workflow-automation' },
          { label: 'Third-Party Integrations', href: '/services/third-party-integrations' },
          { label: 'Contact OXAVYN', href: '/contact' },
        ]}
      />
    </div>
  );
}
