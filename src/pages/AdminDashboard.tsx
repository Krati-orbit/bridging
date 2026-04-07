import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Page, Institute } from '../App'
import { LocationIcon, PlusIcon, SearchIcon } from '../App'

interface AdminDashboardProps {
  institutes: Institute[]
  setInstitutes: React.Dispatch<React.SetStateAction<Institute[]>>
  navigate: (page: Page, options?: { institute?: Institute, query?: string, category?: string }) => void
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void
  exploreAccess?: boolean
  setExploreAccess?: (val: boolean) => void
}

type InstituteStatus = 'Active' | 'Pending' | 'Paused'

interface ManagedInstitute extends Institute {
  status: InstituteStatus
  dateAdded: string
}

export default function AdminDashboard({ institutes, setInstitutes, navigate, showToast, exploreAccess, setExploreAccess }: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | InstituteStatus>('All')
  
  // Extend basic institute with admin fields (mocked for now)
  const managedInstitutes: ManagedInstitute[] = institutes.map(inst => ({
    ...inst,
    status: (inst.id === 1 || inst.id === 4) ? 'Active' : inst.id === 2 ? 'Pending' : 'Paused',
    dateAdded: '2026-03-15'
  }))

  const filtered = managedInstitutes.filter(inst => {
    const matchesSearch = inst.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         inst.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'All' || inst.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to remove this institute?')) {
      setInstitutes(prev => prev.filter(inst => inst.id !== id))
      showToast('Institute removed successfully', 'success')
    }
  }

  const toggleStatus = (id: number) => {
    showToast(`Status update for ID #${id} coming soon!`, 'info')
  }

  return (
    <div className="admin-dashboard">
      {/* Header Stats */}
      <div className="admin-stats-grid">
        {[
          { label: 'Total Institutes', value: institutes.length, icon: '🏢', color: 'var(--teal)' },
          { label: 'Pending Approval', value: managedInstitutes.filter(i => i.status === 'Pending').length, icon: '⏳', color: 'var(--orange)' },
          { label: 'Active Listings', value: managedInstitutes.filter(i => i.status === 'Active').length, icon: '✅', color: 'var(--green)' },
          { label: 'New Enquiries', value: '24', icon: '📩', color: 'var(--blue)' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            className="admin-stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="admin-stat-inner">
              <div className="admin-stat-info">
                <span className="admin-stat-label">{stat.label}</span>
                <span className="admin-stat-value">{stat.value}</span>
              </div>
              <div className="admin-stat-icon" style={{ background: stat.color + '20', color: stat.color }}>
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Controls Bar */}
      <div className="admin-controls">
        <div className="admin-search-wrap">
          <SearchIcon />
          <input 
            type="text" 
            placeholder="Search by name or location..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="admin-filters">
          {(['All', 'Active', 'Pending', 'Paused'] as const).map(f => (
            <button 
              key={f}
              className={`admin-filter-btn ${statusFilter === f ? 'active' : ''}`}
              onClick={() => setStatusFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--gray-100)', padding: '6px 12px', borderRadius: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700)' }}>Users Explore Access</span>
          <button 
            style={{
              width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
              background: exploreAccess ? 'var(--teal)' : 'var(--gray-300)',
              position: 'relative', transition: 'background 0.2s'
            }}
            onClick={() => {
              if (setExploreAccess) setExploreAccess(!exploreAccess)
              showToast(`Explore access for users is now ${!exploreAccess ? 'ENABLED' : 'DISABLED'}`, 'info')
            }}
          >
            <div style={{
              width: 18, height: 18, borderRadius: '50%', background: 'white',
              position: 'absolute', top: 3, left: exploreAccess ? 23 : 3,
              transition: 'left 0.2s'
            }} />
          </button>
        </div>

        <button className="btn-primary" onClick={() => showToast('Add Institute feature coming soon!', 'info')}>
          <PlusIcon /> Add New Institute
        </button>
      </div>

      {/* Table Section */}
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Institute Name</th>
              <th>Location</th>
              <th>Main Subjects</th>
              <th>Status</th>
              <th>Success Rate</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {filtered.map((inst) => (
                <motion.tr 
                  key={inst.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <td>
                    <div className="admin-table-inst">
                      <div className="admin-table-emoji" style={{ background: inst.gradient }}>{inst.emoji}</div>
                      <div>
                        <div className="admin-table-name">{inst.name}</div>
                        <div className="admin-table-sub">ID: #{inst.id}00{inst.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="admin-table-loc">
                      <LocationIcon /> {inst.area}
                    </div>
                  </td>
                  <td>
                    <div className="admin-table-tags">
                      {inst.subjects.slice(0, 2).map(s => <span key={s} className="tag">{s}</span>)}
                      {inst.subjects.length > 2 && <span className="tag">+{inst.subjects.length - 2}</span>}
                    </div>
                  </td>
                  <td>
                    <span className={`admin-status-badge status-${inst.status.toLowerCase()}`}>
                      {inst.status}
                    </span>
                  </td>
                  <td>
                    <div className="admin-table-success">
                      <div className="progress-bar" style={{ width: 60, height: 4 }}>
                        <div className="progress-fill" style={{ width: `${inst.successRate}%` }} />
                      </div>
                      <span>{inst.successRate}%</span>
                    </div>
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="admin-action-btn edit" title="Edit" onClick={() => navigate('detail', { institute: inst })}>
                        ✏️
                      </button>
                      <button className="admin-action-btn status" title="Toggle Status" onClick={() => toggleStatus(inst.id)}>
                        🔄
                      </button>
                      <button className="admin-action-btn delete" title="Delete" onClick={() => handleDelete(inst.id)}>
                        🗑️
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="admin-empty-state">
            <div style={{ fontSize: 40 }}>🔎</div>
            <h3>No institutes found matching your criteria</h3>
            <p>Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>

      <style>{`
        .admin-dashboard {
          padding: 24px 0;
        }

        .admin-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }

        .admin-stat-card {
          background: white;
          border-radius: var(--radius-lg);
          padding: 20px;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--gray-100);
        }

        .admin-stat-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .admin-stat-info {
          display: flex;
          flex-direction: column;
        }

        .admin-stat-label {
          font-size: 13px;
          color: var(--gray-500);
          font-weight: 500;
        }

        .admin-stat-value {
          font-size: 24px;
          font-weight: 800;
          color: var(--gray-900);
          margin-top: 4px;
        }

        .admin-stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .admin-controls {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .admin-search-wrap {
          flex: 1;
          min-width: 300px;
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          padding: 10px 16px;
          border-radius: var(--radius-md);
          border: 1px solid var(--gray-200);
          transition: border-color 0.2s;
        }

        .admin-search-wrap:focus-within {
          border-color: var(--teal);
        }

        .admin-search-wrap input {
          border: none;
          outline: none;
          width: 100%;
          font-size: 14px;
          font-family: var(--font);
        }

        .admin-filters {
          display: flex;
          gap: 8px;
          background: var(--gray-100);
          padding: 4px;
          border-radius: 10px;
        }

        .admin-filter-btn {
          border: none;
          background: transparent;
          padding: 6px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--gray-600);
          cursor: pointer;
          transition: all 0.2s;
        }

        .admin-filter-btn.active {
          background: white;
          color: var(--teal);
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }

        .admin-table-container {
          background: white;
          border-radius: var(--radius-lg);
          border: 1px solid var(--gray-200);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .admin-table th {
          background: var(--gray-50);
          padding: 16px;
          font-size: 12px;
          font-weight: 700;
          color: var(--gray-500);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--gray-200);
        }

        .admin-table td {
          padding: 16px;
          border-bottom: 1px solid var(--gray-100);
          font-size: 14px;
          color: var(--gray-700);
        }

        .admin-table-inst {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .admin-table-emoji {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .admin-table-name {
          font-weight: 700;
          color: var(--gray-900);
        }

        .admin-table-sub {
          font-size: 11px;
          color: var(--gray-400);
          margin-top: 2px;
        }

        .admin-table-loc {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: var(--gray-500);
        }

        .admin-table-loc svg {
          width: 14px;
          height: 14px;
          color: var(--gray-300);
        }

        .admin-table-tags {
          display: flex;
          gap: 4px;
        }

        .admin-status-badge {
          display: inline-flex;
          padding: 4px 10px;
          border-radius: 50px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .status-active { background: #dcfce7; color: #166534; }
        .status-pending { background: #ffedd5; color: #9a3412; }
        .status-paused { background: #f3f4f6; color: #374151; }

        .admin-table-success {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
        }

        .admin-table-actions {
          display: flex;
          gap: 8px;
        }

        .admin-action-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid var(--gray-200);
          background: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .admin-action-btn:hover {
          background: var(--gray-50);
          border-color: var(--gray-300);
          transform: translateY(-1px);
        }

        .admin-empty-state {
          padding: 60px 0;
          text-align: center;
        }

        .admin-empty-state h3 {
          margin: 16px 0 8px;
          color: var(--gray-900);
        }

        .admin-empty-state p {
          color: var(--gray-500);
          font-size: 14px;
        }
      `}</style>
    </div>
  )
}
