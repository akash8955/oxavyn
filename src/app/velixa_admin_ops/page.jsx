'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Settings, Image as ImageIcon, Users, BarChart3, ShieldCheck, ChevronRight, Video, FileText, MessageSquare } from 'lucide-react';
import './AdminDashboard.css';

export default function AdminDashboardHome() {
  const [stats, setStats] = useState({ total: 0, images: 0, videos: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/admin/media');
        if (res.ok) {
          const data = await res.json();
          setStats(data.stats);
        }
      } catch (err) {
        console.error("Failed to fetch stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="admin-root-layout">
      {/* Sidebar Navigation */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Oxavyn Admin</h2>
        </div>
        <nav className="sidebar-nav">
          <Link href="/velixa_admin_ops" className="nav-item active">
            <BarChart3 size={20} />
            <span>Dashboard</span>
          </Link>
          <Link href="/velixa_admin_ops/media" className="nav-item">
            <ImageIcon size={20} />
            <span>Media Manager</span>
          </Link>
          <Link href="/velixa_admin_ops/case-studies" className="nav-item">
            <FileText size={20} />
            <span>Case Studies</span>
          </Link>
          <Link href="/velixa_admin_ops/blogs" className="nav-item">
            <FileText size={20} />
            <span>Blogs</span>
          </Link>
          <Link href="/velixa_admin_ops/tech-guides" className="nav-item">
            <FileText size={20} />
            <span>Tech Guides</span>
          </Link>
          <Link href="/velixa_admin_ops/student-reviews" className="nav-item">
            <MessageSquare size={20} />
            <span>Student Reviews</span>
          </Link>
          <Link href="/velixa_admin_ops/client-stories" className="nav-item">
            <MessageSquare size={20} />
            <span>Client Stories</span>
          </Link>

          <div style={{ padding: '1rem 1rem 0.5rem', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Student Programs</div>
          <Link href="/velixa_admin_ops/internship-manage" className="nav-item">
            <Users size={20} />
            <span>Internship Manage</span>
          </Link>
          <Link href="/velixa_admin_ops/skill-enhancement-manage" className="nav-item">
            <Users size={20} />
            <span>Skill Enhancement</span>
          </Link>
          <Link href="/velixa_admin_ops/foundation-manage" className="nav-item">
            <Users size={20} />
            <span>Foundation Manage</span>
          </Link>
          <div style={{ padding: '1rem 1rem 0.5rem', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>General</div>

          <Link href="/velixa_admin_ops/contact-queries" className="nav-item">
            <Users size={20} />
            <span>Contact Queries</span>
          </Link>
          <Link href="/velixa_admin_ops/industry-queries" className="nav-item">
            <Users size={20} />
            <span>Industry Queries</span>
          </Link>
          <Link href="/velixa_admin_ops/job-postings" className="nav-item">
            <FileText size={20} />
            <span>Job Postings</span>
          </Link>
          <Link href="/velixa_admin_ops/job-applications" className="nav-item">
            <Users size={20} />
            <span>Job Applications</span>
          </Link>
          <Link href="/velixa_admin_ops/settings" className="nav-item">
            <Settings size={20} />
            <span>Settings</span>
          </Link>
        </nav>
        <div className="sidebar-footer">
          <div className="admin-user-card">
            <div className="user-avatar">
              <ShieldCheck size={20} />
            </div>
            <div className="user-info">
              <h4>Administrator</h4>
              <p>admin@oxavyn.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's what's happening today.</p>
          </div>
        </header>

        <div className="admin-content">
          <div className="quick-actions">
            <Link href="/velixa_admin_ops/media" className="action-card primary-action">
              <div className="action-icon">
                <ImageIcon size={24} />
              </div>
              <div className="action-text">
                <h3>Manage Website Media</h3>
                <p>Upload and update images/videos across the site</p>
              </div>
              <ChevronRight className="action-arrow" />
            </Link>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <h3>Total Media</h3>
                <ImageIcon size={20} className="text-gray" />
              </div>
              <div className="stat-value">
                {loading ? "..." : stats.total}
              </div>
              <p className="stat-desc">Images and videos hosted</p>
            </div>
            
            <div className="stat-card">
              <div className="stat-header">
                <h3>Images</h3>
                <ImageIcon size={20} className="text-gray" />
              </div>
              <div className="stat-value">
                {loading ? "..." : stats.images}
              </div>
              <p className="stat-desc">Active on website</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <h3>Videos</h3>
                <Video size={20} className="text-gray" />
              </div>
              <div className="stat-value">
                {loading ? "..." : stats.videos}
              </div>
              <p className="stat-desc">Active on website</p>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
