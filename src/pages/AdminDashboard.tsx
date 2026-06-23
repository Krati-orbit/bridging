import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Page, Institute, InstituteStatus } from '../types'
import { LocationIcon, PlusIcon, SearchIcon } from '../components/Icons'
import { addInstitute, updateInstituteStatus, deleteInstitute } from '../lib/dataService'
import { INSTITUTES } from '../constants'
import AssignRoutes from './AssignRoutes'

interface AdminDashboardProps {
  institutes: Institute[]
  setInstitutes: React.Dispatch<React.SetStateAction<Institute[]>>
  navigate: (page: Page, options?: { institute?: Institute, query?: string, category?: string }) => void
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void
  exploreAccess?: boolean
  setExploreAccess?: (val: boolean) => void
  workers?: { id: string, name: string, status: string }[]
  setWorkers?: React.Dispatch<React.SetStateAction<{ id: string, name: string, status: string }[]>>
  places?: { id: string, name: string, type: string }[]
  setPlaces?: React.Dispatch<React.SetStateAction<{ id: string, name: string, type: string }[]>>
  routes?: { id: string, workerId: string, placeId: string, status: string }[]
  setRoutes?: React.Dispatch<React.SetStateAction<{ id: string, workerId: string, placeId: string, status: string }[]>>
}

interface ManagedInstitute extends Institute {
  dateAdded: string
}

export default function AdminDashboard({ institutes, setInstitutes: _setInstitutes, navigate, showToast, exploreAccess, setExploreAccess, workers, setWorkers, places, setPlaces, routes, setRoutes }: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | InstituteStatus>('All')
  const [activeTab, setActiveTab] = useState<'Institutes' | 'AssignRoutes'>('Institutes')
  const [isAdding, setIsAdding] = useState(false)
  const [newInst, setNewInst] = useState({
    name: '',
    area: '',
    location: '',
    fee: '',
    subjects: '',
    successRate: 90,
    emoji: '🏢'
  })
  
  // Extend basic institute with admin fields (mocked for now)
  const managedInstitutes: ManagedInstitute[] = institutes.map(inst => ({
    ...inst,
    dateAdded: '2026-03-15'
  }))

  const filtered = managedInstitutes.filter(inst => {
    const matchesSearch = inst.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         inst.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'All' || inst.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const updateStatus = async (id: string | number, newStatus: InstituteStatus) => {
    try {
      await updateInstituteStatus(id.toString(), newStatus)
      showToast(`Institute ${newStatus === 'Active' ? 'Appointed' : newStatus} successfully`, 'success')
    } catch (err) {
      showToast('failed to update status', 'error')
    }
  }

  const handleAddInstitute = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newInst.name || !newInst.area) {
      showToast('Please fill in required fields', 'error')
      return
    }

    const createdInst: Omit<Institute, "id"> = {
      name: newInst.name,
      area: newInst.area,
      location: newInst.location || newInst.area,
      rating: 4.5,
      reviews: 0,
      fee: newInst.fee || '₹1,00,000',
      subjects: newInst.subjects.split(',').map(s => s.trim()).filter(s => s),
      successRate: Number(newInst.successRate) || 0,
      students: 0,
      yearsAvg: 1,
      emoji: newInst.emoji,
      gradient: 'linear-gradient(135deg, #64748b, #334155)',
      overview: `${newInst.name} is a newly added coaching center in ${newInst.area}.`,
      programs: [{ name: 'Regular Batch', desc: 'Standard classroom program.', duration: '1 Year', btnColor: 'teal' }],
      faculty: [{ name: 'Admin Added', role: 'Main Faculty', exp: '10+ Yrs', initials: 'AD' }],
      status: 'Pending'
    }

    try {
      await addInstitute(createdInst)
      setIsAdding(false)
      setNewInst({ name: '', area: '', location: '', fee: '', subjects: '', successRate: 90, emoji: '🏢' })
      showToast('Institute request added successfully', 'success')
    } catch (err) {
      showToast('Failed to add institute', 'error')
    }
  }

  const handleDelete = async (id: string | number) => {
    if (confirm('Are you sure you want to permanently delete this institute? This action cannot be undone.')) {
      try {
        await deleteInstitute(id.toString())
        showToast('Institute deleted from records', 'success')
      } catch (err) {
        showToast('Failed to delete institute', 'error')
      }
    }
  }

  const handleSeedData = async () => {
     if (confirm('Push initial 4 institutes to Firestore?')) {
        try {
            for (const inst of INSTITUTES) {
                const { id, ...data } = inst;
                await addInstitute(data);
            }
            showToast('Initial data seeded successfully', 'success')
        } catch (err) {
            showToast('Failed to seed data', 'error')
        }
     }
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

      <div style={{ display: 'flex', gap: 16, marginBottom: 24, padding: '0 4px', borderBottom: '1px solid var(--border-main)' }}>
        <button 
          style={{ 
            background: 'none', border: 'none', padding: '12px 16px', fontSize: 16, fontWeight: 700,
            cursor: 'pointer', color: activeTab === 'Institutes' ? 'var(--teal)' : 'var(--text-muted)',
            borderBottom: activeTab === 'Institutes' ? '3px solid var(--teal)' : '3px solid transparent'
          }}
          onClick={() => setActiveTab('Institutes')}
        >
          Manage Institutes
        </button>
        <button 
          style={{ 
            background: 'none', border: 'none', padding: '12px 16px', fontSize: 16, fontWeight: 700,
            cursor: 'pointer', color: activeTab === 'AssignRoutes' ? 'var(--teal)' : 'var(--text-muted)',
            borderBottom: activeTab === 'AssignRoutes' ? '3px solid var(--teal)' : '3px solid transparent'
          }}
          onClick={() => setActiveTab('AssignRoutes')}
        >
          Assign Routes
        </button>
      </div>

      {activeTab === 'AssignRoutes' ? (
        <AssignRoutes 
          workers={workers || []} setWorkers={setWorkers || (() => {})} 
          places={places || []} setPlaces={setPlaces || (() => {})} 
          routes={routes || []} setRoutes={setRoutes || (() => {})} 
        />
      ) : (
        <>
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
          {(['All', 'Active', 'Pending', 'Paused', 'Declined'] as const).map(f => (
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

        <button className="btn-primary" onClick={() => setIsAdding(true)}>
          <PlusIcon /> Add New Institute
        </button>

        <button className="btn-outline" onClick={handleSeedData} style={{ fontSize: 12 }}>
          Seed Initial Data
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="admin-modal-overlay">
            <motion.div 
              className="admin-modal glass-panel"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)' }}>Add New Institute</h2>
                <button onClick={() => setIsAdding(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '20px' }}>✕</button>
              </div>

              <form onSubmit={handleAddInstitute} style={{ display: 'grid', gap: '16px' }}>
                <div className="form-group-admin">
                  <label>Institute Name *</label>
                  <input required placeholder="e.g. Physics Wallah" value={newInst.name} onChange={e => setNewInst({...newInst, name: e.target.value})} />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group-admin">
                    <label>Area *</label>
                    <input required placeholder="e.g. Janakpuri" value={newInst.area} onChange={e => setNewInst({...newInst, area: e.target.value})} />
                  </div>
                  <div className="form-group-admin">
                    <label>City/Location</label>
                    <input placeholder="e.g. West Delhi" value={newInst.location} onChange={e => setNewInst({...newInst, location: e.target.value})} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group-admin">
                    <label>Estimated Fee</label>
                    <input placeholder="e.g. ₹1,20,000" value={newInst.fee} onChange={e => setNewInst({...newInst, fee: e.target.value})} />
                  </div>
                  <div className="form-group-admin">
                    <label>Success Rate (%)</label>
                    <input type="number" value={newInst.successRate} onChange={e => setNewInst({...newInst, successRate: Number(e.target.value)})} />
                  </div>
                </div>

                <div className="form-group-admin">
                  <label>Subjects (comma separated)</label>
                  <input placeholder="JEE, NEET, CUET" value={newInst.subjects} onChange={e => setNewInst({...newInst, subjects: e.target.value})} />
                </div>

                <div className="form-group-admin">
                  <label>Emoji Icon</label>
                  <select value={newInst.emoji} onChange={e => setNewInst({...newInst, emoji: e.target.value})}>
                    <option value="🏢">🏢 Default Building</option>
                    <option value="📗">📗 Books</option>
                    <option value="🎓">🎓 Graduation</option>
                    <option value="🚀">🚀 Fast Growth</option>
                    <option value="🩺">🩺 Medical</option>
                    <option value="🏛️">🏛️ Civil Services</option>
                  </select>
                </div>

                <div style={{ marginTop: '12px', display: 'flex', gap: '12px' }}>
                  <button type="submit" className="btn-primary" style={{ flex: 1 }}>Submit Request</button>
                  <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setIsAdding(false)}>Cancel</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
                      {inst.status === 'Pending' && (
                        <>
                          <button className="admin-action-btn approve" title="Approve" onClick={() => updateStatus(inst.id, 'Active')}>
                            ✅
                          </button>
                          <button className="admin-action-btn decline" title="Decline" onClick={() => updateStatus(inst.id, 'Declined')}>
                            ❌
                          </button>
                        </>
                      )}
                      {inst.status === 'Active' && (
                        <button className="admin-action-btn pause" title="Pause" onClick={() => updateStatus(inst.id, 'Paused')}>
                          ⏸️
                        </button>
                      )}
                      {inst.status === 'Paused' && (
                        <button className="admin-action-btn approve" title="Resume" onClick={() => updateStatus(inst.id, 'Active')}>
                          ▶️
                        </button>
                      )}
                      {inst.status === 'Declined' && (
                        <button className="admin-action-btn status" title="Review" onClick={() => updateStatus(inst.id, 'Pending')}>
                          🔄
                        </button>
                      )}
                      <button className="admin-action-btn edit" title="Edit" onClick={() => navigate('detail', { institute: inst })}>
                        ✏️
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
      </>
      )}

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
          background: var(--bg-card);
          border-radius: var(--radius-lg);
          padding: 20px;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border-main);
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
          background: var(--bg-card);
          padding: 10px 16px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-main);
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
          background: var(--bg-card);
          color: var(--teal);
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }

        .admin-table-container {
          background: var(--bg-card);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-main);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .admin-table th {
          background: var(--bg-main);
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

        .status-active { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .status-pending { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
        .status-paused { background: rgba(148, 163, 184, 0.1); color: #64748b; }
        .status-declined { background: rgba(239, 68, 68, 0.1); color: #ef4444; }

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
          border: 1px solid var(--border-main);
          background: var(--bg-card);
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

        .admin-modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }

        .admin-modal {
          width: 100%;
          max-width: 500px;
          padding: 32px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.5);
        }

        .form-group-admin {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group-admin label {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-muted);
        }

        .form-group-admin input, .form-group-admin select {
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid var(--border-main);
          background: var(--bg-main);
          color: var(--text-main);
          font-family: var(--font);
          font-size: 14px;
        }
      `}</style>
    </div>
  )
}
