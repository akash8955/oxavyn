"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DynamicMedia from '@/components/DynamicMedia';
import ResponsiveVideo from '@/components/ResponsiveVideo';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';

export default function RetailClient() {
  const [formData, setFormData] = useState({
    industryCategory: "Retail",
    fullName: "",
    email: "",
    phone: "",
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
    const formElement = document.getElementById("retail-consumer-enquiry");
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInterestChange = (e) => {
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
          industryCategory: "Retail",
          fullName: "",
          email: "",
          phone: "",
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
    <div className="ret-wrapper">
      {/* Ambient background glows */}
      <div className="ret-ambient-bg">
        <div className="ret-ambient-blob ret-blob-1"></div>
        <div className="ret-ambient-blob ret-blob-2"></div>
        <div className="ret-ambient-blob ret-blob-3"></div>
        <div className="ret-ambient-blob ret-blob-4"></div>
      </div>

      {/* 01 — HERO */}
      <section className="ret-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div className="ret-container" style={{ width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            {/* HEADING FIRST */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              style={{ textAlign: 'center', marginBottom: '2rem' }}
            >
              <motion.div variants={fadeInUp} className="ret-eyebrow">OXAVYN FOR RETAIL & CONSUMER</motion.div>
              <motion.h1 variants={fadeInUp} className="ret-heading-primary" style={{ maxWidth: '900px', margin: '0 auto 1.5rem' }}>
                Build a Smarter, More Connected Retail Business.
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
                <ResponsiveVideo page="INDUSTRIES" section="Retail" title="The Modern Retail" controls />
              </div>
            </motion.div>

            {/* SUBHEADING / PARAGRAPH THIRD */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              style={{ textAlign: 'center', width: '100%', maxWidth: '800px', margin: '0 auto' }}
            >
              <motion.p variants={fadeInUp} className="ret-subheading" style={{ margin: '0 auto 1rem' }}>
                Connect customers, stores, products, inventory, sales, operations, and business intelligence through one intelligent digital ecosystem.
              </motion.p>
              <motion.p variants={fadeInUp} className="ret-paragraph" style={{ margin: '0 auto 2rem' }}>
                Retail businesses operate across multiple touchpoints — physical stores, e-commerce, customers, products, inventory, sales teams, suppliers, warehouses, deliveries, and customer support. As operations grow, disconnected systems can make it harder to maintain visibility and consistency. Oxavyn helps businesses connect these functions through CRM, ERP, inventory management, analytics, automation, and customized digital solutions.
              </motion.p>
              <motion.div variants={fadeInUp} className="ret-button-group" style={{ justifyContent: 'center' }}>
                <button onClick={scrollToEnquiry} className="ret-btn-primary">Explore Retail Solutions</button>
                <button onClick={scrollToEnquiry} className="ret-btn-secondary">Talk to Oxavyn</button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 02 — RETAIL ECOSYSTEM */}
      <section className="ret-section ret-section-alt">
        <div className="ret-container std-layout-section">
          
          <div className="std-layout-split reverse">
            {/* TEXT SIDE */}
            <div className="std-text-side">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-heading">
                <motion.h2 variants={fadeInUp} className="ret-heading-secondary" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Retail Is More Than Selling Products. It's an Entire Ecosystem.</motion.h2>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="std-paragraph">
                <motion.p variants={fadeInUp} className="ret-subheading" style={{ textAlign: 'left', marginBottom: '1rem' }}>Connect every important part of your retail operation.</motion.p>
                <motion.p variants={fadeInUp} className="ret-paragraph" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                  A modern retail business involves customers, products, stores, employees, inventory, suppliers, orders, finance, marketing, logistics, and management. When these functions operate through disconnected systems, teams may have limited visibility and spend more time coordinating information manually. Oxavyn can help create a connected technology environment where these processes work together.
                </motion.p>
              </motion.div>
            </div>

            {/* MEDIA SIDE */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="std-media-side">
              <div style={{ minHeight: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <DynamicMedia page="INDUSTRIES" section="Retail" title="Operations Behind" alt="Retail management software connecting customers, inventory, sales, and store operations" style={{ width: '100%', height: '100%', minHeight: '350px', objectFit: 'cover', borderRadius: '12px' }} />
              </div>
            </motion.div>
          </div>

          {/* FEATURES / CARDS BELOW */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-feature-card">
            <div className="ret-grid-3">
              <motion.div variants={fadeInUp} className="ret-glass-card">
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title">Customers</div>
                <div className="ret-card-desc">Understand customer relationships, interactions, preferences, and purchase activity.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card">
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title">Products</div>
                <div className="ret-card-desc">Manage product information, categories, pricing, and product-related data.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card">
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title">Inventory</div>
                <div className="ret-card-desc">Maintain visibility across stock, warehouses, stores, and product movement.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card">
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title">Sales</div>
                <div className="ret-card-desc">Connect sales activity across retail channels and business operations.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card">
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title">Supply Chain</div>
                <div className="ret-card-desc">Improve visibility across procurement, suppliers, warehouses, and movement.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card">
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title">Management</div>
                <div className="ret-card-desc">Bring business information together for better operational visibility.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </section>



      {/* 04 — CRM + CUSTOMER EXPERIENCE */}
      <section className="ret-section ret-section-alt">
        <div className="ret-container std-layout-section">
          
          <div className="std-layout-split">
            {/* TEXT SIDE */}
            <div className="std-text-side">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-heading">
                <motion.h2 variants={fadeInUp} className="ret-heading-secondary" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Turn Every Customer Interaction Into a Better Experience.</motion.h2>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="std-paragraph">
                <motion.p variants={fadeInUp} className="ret-subheading" style={{ textAlign: 'left', marginBottom: '1rem' }}>Connect customer relationships across every retail touchpoint.</motion.p>
                <motion.p variants={fadeInUp} className="ret-paragraph" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                  Customers interact with retail brands through stores, websites, social channels, support teams, campaigns, and post-purchase communication. A centralized CRM can help businesses maintain a clearer understanding of these interactions and create more consistent customer experiences.
                </motion.p>
              </motion.div>
            </div>

            {/* MEDIA SIDE */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="std-media-side">
              <div style={{ minHeight: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <DynamicMedia page="INDUSTRIES" section="Retail" title="Turn Every Customer Interaction" alt="Retail CRM system displaying customer profiles, purchase history, and follow-ups" style={{ width: '100%', height: '100%', minHeight: '350px', objectFit: 'cover', borderRadius: '12px' }} />
              </div>
            </motion.div>
          </div>

          {/* FEATURES / CARDS BELOW */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-feature-card">
            <div className="ret-grid-3" style={{ marginBottom: '4rem' }}>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Customer Profiles</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Centralized customer information and interaction history.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Purchase History</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Understand customer purchasing behavior and previous transactions.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Customer Segmentation</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Organize customers according to relevant business criteria.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Follow-Ups</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Manage customer engagement and follow-up activities.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Marketing Communication</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Support structured campaigns and customer communication.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Customer Support</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Connect support interactions with customer information.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} className="ret-journey">
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">DISCOVER</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">ENGAGE</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">PURCHASE</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">DELIVERY</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">SUPPORT</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">REPEAT PURCHASE</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label" style={{ color: '#f59e0b' }}>LOYALTY</div></div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* 05 — ERP + INVENTORY + OPERATIONS */}
      <section className="ret-section">
        <div className="ret-container std-layout-section">
          
          <div className="std-layout-split reverse">
            {/* TEXT SIDE */}
            <div className="std-text-side">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-heading">
                <motion.h2 variants={fadeInUp} className="ret-heading-secondary" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Connect the Business Behind Every Sale.</motion.h2>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="std-paragraph">
                <motion.p variants={fadeInUp} className="ret-paragraph" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                  Retail success depends on more than customer experience. Products need to be available, inventory needs to be visible, suppliers need to be coordinated, stores need to operate efficiently, and management needs reliable information. Oxavyn can connect these operational processes through ERP and business management systems.
                </motion.p>
              </motion.div>
            </div>

            {/* MEDIA SIDE */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="std-media-side">
              <div style={{ minHeight: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <DynamicMedia page="INDUSTRIES" section="Retail" title="Foundation For Growth" alt="Retail ERP inventory and multi-store supply chain workflow dashboard" style={{ width: '100%', height: '100%', minHeight: '350px', objectFit: 'cover', borderRadius: '12px' }} />
              </div>
            </motion.div>
          </div>

          {/* FEATURES / CARDS BELOW */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-feature-card">
            <div className="ret-grid-3" style={{ marginBottom: '4rem' }}>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Inventory Management</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Track stock levels, product movement, locations, and availability.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Procurement</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Manage purchasing workflows, suppliers, purchase orders, and procurement activity.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Finance</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Connect financial information with retail operations and business reporting.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Warehouse Management</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Improve visibility across warehouses, stock movement, and fulfillment processes.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Supplier Management</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Maintain supplier information, purchasing activity, and relationships.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '2rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.2rem' }}>Store Operations</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Manage store-level operational processes and performance.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} className="ret-journey">
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">PRODUCT</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">SUPPLIER</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">PROCUREMENT</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">WAREHOUSE</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">STORE / ONLINE CHANNEL</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">CUSTOMER ORDER</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">INVENTORY UPDATE</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label">FINANCE</div></div>
              <div className="ret-journey-step"><div className="ret-journey-dot"></div><div className="ret-journey-label" style={{ color: '#f59e0b' }}>MANAGEMENT</div></div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* 06 — ANALYTICS + AUTOMATION */}
      <section className="ret-section ret-section-alt">
        <div className="ret-container std-layout-section">
          
          <div className="std-layout-split">
            {/* TEXT SIDE */}
            <div className="std-text-side">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-heading">
                <motion.h2 variants={fadeInUp} className="ret-heading-secondary" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Turn Retail Data Into Business Intelligence.</motion.h2>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="std-paragraph">
                <motion.p variants={fadeInUp} className="ret-paragraph" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                  Retail businesses generate data across customers, products, sales, inventory, stores, orders, marketing, and operations. Oxavyn can bring this information together through dashboards and analytics so management teams can better understand performance and identify areas that need attention.
                </motion.p>
              </motion.div>
            </div>

            {/* MEDIA SIDE */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="std-media-side">
              <div style={{ minHeight: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <DynamicMedia page="INDUSTRIES" section="Retail" title="Turn Retail Data" alt="Retail sales and inventory analytics dashboard for store performance visibility" style={{ width: '100%', height: '100%', minHeight: '350px', objectFit: 'cover', borderRadius: '12px' }} />
              </div>
            </motion.div>
          </div>

          {/* FEATURES / CARDS BELOW */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="std-feature-card">
            <div className="ret-grid-3" style={{ gap: '1.5rem' }}>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '1.5rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Sales Analytics</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Monitor sales performance and trends.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '1.5rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Customer Analytics</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Understand customer activity and engagement.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '1.5rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Inventory Analytics</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Identify stock movement, availability, and inventory trends.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '1.5rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Store Analytics</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Compare performance across locations.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '1.5rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Product Analytics</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Understand product-level performance.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
              <motion.div variants={fadeInUp} className="ret-glass-card" style={{ padding: '1.5rem' }}>
                <div className="ret-ambient-border-glow"></div>
                <div className="ret-card-title" style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Management Analytics</div>
                <div className="ret-card-desc" style={{ fontSize: '0.9rem' }}>Provide leadership with a centralized business view.</div>
                <div className="ret-card-glow"></div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 07 — FINAL CTA + ENQUIRY FORM */}
      <section className="ret-section" id="retail-consumer-enquiry" style={{ background: 'linear-gradient(135deg, rgba(253,253,252,1) 0%, rgba(254,252,232,1) 100%)' }}>
        <div className="ret-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <motion.h2 variants={fadeInUp} className="ret-heading-secondary">Build a Retail Business That Works as One System.</motion.h2>
            <motion.p variants={fadeInUp} className="ret-paragraph" style={{ margin: '0 auto 2rem' }}>
              Whether you operate a retail store, consumer brand, D2C business, multi-store network, e-commerce company, or wholesale operation, Oxavyn can help you explore a connected technology ecosystem spanning CRM, ERP, inventory, operations, analytics, and automation.
            </motion.p>
            <motion.div variants={fadeInUp} className="ret-button-group" style={{ justifyContent: 'center' }}>
              <button onClick={scrollToEnquiry} className="ret-btn-primary">Start a Conversation</button>
              <button onClick={scrollToEnquiry} className="ret-btn-secondary">Discuss Your Requirements</button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="ret-form-container"
          >
            <div style={{ position: 'relative' }}>
              <div className="ret-form-modern-glow"></div>
              <div className="ret-form-modern">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem', fontFamily: 'var(--font-outfit, sans-serif)' }}>Let's Build Your Retail Technology Ecosystem.</h3>
                  <p style={{ color: '#6b7280', marginBottom: '1rem', fontWeight: 500 }}>Tell us about your business and what you want to improve.</p>
                </div>

                <form onSubmit={handleSubmit}>
                <div className="ret-grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                  <div className="ret-form-group" style={{ marginBottom: 0 }}>
                    <label className="ret-form-label">Full Name</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="ret-form-input" placeholder="Enter your full name" required />
                  </div>
                  
                  <div className="ret-form-group" style={{ marginBottom: 0 }}>
                    <label className="ret-form-label">Work Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="ret-form-input" placeholder="Enter your business email" required />
                  </div>
                </div>

                <div className="ret-grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                  <div className="ret-form-group" style={{ marginBottom: 0 }}>
                    <label className="ret-form-label">Phone Number</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="ret-form-input" placeholder="Enter your phone number" />
                  </div>

                  <div className="ret-form-group" style={{ marginBottom: 0 }}>
                    <label className="ret-form-label">Company / Brand Name</label>
                    <input type="text" name="organizationName" value={formData.organizationName} onChange={handleChange} className="ret-form-input" placeholder="Enter your company or brand name" required />
                  </div>
                </div>

                <div className="ret-form-group">
                  <label className="ret-form-label">Business Type</label>
                  <select className="ret-form-select" name="organizationType" value={formData.organizationType} onChange={handleChange} required>
                    <option value="" disabled>Select business type</option>
                    <option value="Retail Store">Retail Store</option>
                    <option value="Multi-Store Retail">Multi-Store Retail</option>
                    <option value="D2C Brand">D2C Brand</option>
                    <option value="E-Commerce">E-Commerce</option>
                    <option value="Consumer Brand">Consumer Brand</option>
                    <option value="Wholesale">Wholesale</option>
                    <option value="Distribution">Distribution</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="ret-form-group">
                  <label className="ret-form-label">Areas of Interest (Select multiple)</label>
                  <select 
                    multiple 
                    className="ret-form-select" 
                    style={{ minHeight: '140px' }}
                    onChange={handleInterestChange}
                  >
                    <option value="CRM">CRM</option>
                    <option value="ERP">ERP</option>
                    <option value="Customer Management">Customer Management</option>
                    <option value="Inventory Management">Inventory Management</option>
                    <option value="Store Management">Store Management</option>
                    <option value="Order Management">Order Management</option>
                    <option value="Product Management">Product Management</option>
                    <option value="Procurement">Procurement</option>
                    <option value="Warehouse Management">Warehouse Management</option>
                    <option value="Data Analytics">Data Analytics</option>
                    <option value="Business Intelligence">Business Intelligence</option>
                    <option value="Automation">Automation</option>
                    <option value="Custom Retail Software">Custom Retail Software</option>
                  </select>
                </div>

                <div className="ret-form-group">
                  <label className="ret-form-label">Current Challenge</label>
                  <textarea name="challenge" value={formData.challenge} onChange={handleChange} className="ret-form-textarea" placeholder="Tell us about your current system, challenge, or requirement..." required></textarea>
                </div>

                <button type="submit" className="ret-btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1.2rem' }} disabled={submitStatus === 'Submitting...'}>
                  Send Enquiry
                </button>
                {submitStatus && <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#10b981', marginTop: '1rem', fontWeight: 500 }}>{submitStatus}</p>}
                <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#6b7280', marginTop: '1rem' }}>
                  Our team will review your requirements and help identify the appropriate next step.
                </p>
                {/* TODO: Implement backend integration for enquiry submission */}
              </form>
            </div>
            </div>
          </motion.div>
        </div>
      </section>


      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Retail Software, POS Integration Solutions, FAQs & Links"
        eyebrow="RETAIL SOFTWARE DEVELOPMENT & FAQ"
        sections={[
          {
            heading: 'Improve Retail Operations With Custom Digital Solutions',
            paragraphs: [
              'Retailers coordinate product catalogues, stock movement, customer relationships, supplier orders, and multi-channel store sales simultaneously.',
              'OXAVYN builds custom retail management software, inventory tracking systems, POS integrations, retail CRM workflows, and executive dashboards that unify store and online operations.',
            ],
          },
          {
            heading: 'Our Retail Software Development Services',
            bullets: [
              'Retail Management Software — tailored systems for store activities and daily operations',
              'Inventory Management Software — structured product records, stock levels, and movement tracking',
              'Retail POS Integration — connect compatible POS terminals with inventory and reporting',
              'Retail CRM Development — customer profiles, purchase history, and retention workflows',
              'Order Management Solutions — coordinated order handling across stores and online channels',
              'Multi-Store Management Systems — centralised operational visibility across locations',
              'Retail Business Dashboards — monitor sales, stock health, and store KPIs',
              'Retail E-commerce Integration — connect physical retail records with compatible online stores',
            ],
          },
          {
            heading: 'Features of Custom Retail Software',
            bullets: [
              'Product, SKU, pricing, category, and stock movement management',
              'Multi-store inventory visibility, order workflows, and POS API integration',
              'Customer relationship tracking, role-based store permissions, and reporting',
              'Third-party accounting, ERP, and logistics system connectivity',
            ],
          },
          {
            heading: 'Retail Businesses We Support',
            paragraphs: [
              'Custom retail software supports apparel and fashion retailers, jewellery stores, electronics outlets, supermarkets, beauty and personal care shops, home lifestyle brands, multi-location chains, and hybrid online-offline retailers.',
            ],
          },
        ]}
        processHeading="Our Retail Software Development Process"
        processSteps={[
          'Understand your store operations, stock, and sales workflows',
          'Identify required inventory, CRM, POS, and reporting features',
          'Plan scalable database and multi-store application architecture',
          'Design intuitive store staff and management interfaces',
          'Develop custom software modules and management dashboards',
          'Integrate compatible POS terminals, e-commerce sites, and APIs',
          'Test workflows and deploy across retail locations',
        ]}
        faqs={[
          {
            q: 'What is retail software development?',
            a: 'Retail software development creates tailored applications and dashboards to manage retail store operations, product inventory, POS workflows, sales, and customer relationships.',
          },
          {
            q: 'Can OXAVYN develop custom inventory management software?',
            a: 'Yes. OXAVYN develops custom inventory systems tailored to your product variants, warehouse locations, stock alerts, and replenishment workflows.',
          },
          {
            q: 'Can retail software integrate with POS systems?',
            a: 'Yes, whenever the selected point-of-sale provider supports documented APIs, webhooks, or compatible data sync methods.',
          },
          {
            q: 'Can one retail management system support multiple stores?',
            a: 'Yes. Multi-store retail platforms can centralise inventory visibility, store permissions, and consolidated performance dashboards across locations.',
          },
          {
            q: 'Can retail software connect with an e-commerce website?',
            a: 'Yes. Compatible online storefronts can be synchronised with store inventory, product updates, and customer records.',
          },
          {
            q: 'Can OXAVYN develop retail dashboards?',
            a: 'Yes. Custom retail dashboards can present real-time or scheduled sales, category, inventory, and store metrics in one clear view.',
          },
        ]}
        linksHeading="Related OXAVYN Retail & Engineering Services"
        internalLinks={[
          { label: 'Custom Software Development', href: '/services/custom-software' },
          { label: 'Web Development', href: '/services/web-development' },
          { label: 'Mobile App Development', href: '/services/mobile-app-development' },
          { label: 'CRM Automation', href: '/services/crm-automation' },
          { label: 'Data Analytics', href: '/services/data-analytics' },
          { label: 'Third-Party Integrations', href: '/services/third-party-integrations' },
        ]}
      />
    </div>
  );
}
