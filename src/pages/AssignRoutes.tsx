import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LocationIcon, PlusIcon } from '../components/Icons'

interface AssignRoutesProps {
  workers: { id: string, name: string, status: string }[]
  setWorkers: React.Dispatch<React.SetStateAction<{ id: string, name: string, status: string }[]>>
  places: { id: string, name: string, type: string }[]
  setPlaces: React.Dispatch<React.SetStateAction<{ id: string, name: string, type: string }[]>>
  routes: { id: string, workerId: string, placeId: string, status: string }[]
  setRoutes: React.Dispatch<React.SetStateAction<{ id: string, workerId: string, placeId: string, status: string }[]>>
}

export default function AssignRoutes({ workers, setWorkers, places, setPlaces, routes, setRoutes }: AssignRoutesProps) {

  const [isAddingWorker, setIsAddingWorker] = useState(false)
  const [newWorkerName, setNewWorkerName] = useState('')

  const [isAddingPlace, setIsAddingPlace] = useState(false)
  const [newPlace, setNewPlace] = useState({ name: '', type: 'Restroom' })

  const [isAssigningRoute, setIsAssigningRoute] = useState(false)
  const [newRoute, setNewRoute] = useState({ workerId: '', placeId: '' })

  const handleAddWorker = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newWorkerName) return
    setWorkers([...workers, { id: Date.now().toString(), name: newWorkerName, status: 'Available' }])
    setNewWorkerName('')
    setIsAddingWorker(false)
  }

  const handleAddPlace = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPlace.name) return
    setPlaces([...places, { id: Date.now().toString(), name: newPlace.name, type: newPlace.type }])
    setNewPlace({ name: '', type: 'Restroom' })
    setIsAddingPlace(false)
  }

  const handleAssignRoute = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRoute.workerId || !newRoute.placeId) return
    setRoutes([...routes, { id: Date.now().toString(), workerId: newRoute.workerId, placeId: newRoute.placeId, status: 'Assigned' }])
    
    // Update worker status
    setWorkers(workers.map(w => w.id === newRoute.workerId ? { ...w, status: 'Assigned' } : w))
    
    setNewRoute({ workerId: '', placeId: '' })
    setIsAssigningRoute(false)
  }

  const completeRoute = (routeId: string) => {
    const route = routes.find(r => r.id === routeId)
    if (route) {
      setWorkers(workers.map(w => w.id === route.workerId ? { ...w, status: 'Available' } : w))
    }
    setRoutes(routes.filter(r => r.id !== routeId))
  }

  return (
    <div className="assign-routes-container">
      <div className="admin-controls" style={{ marginBottom: 24, padding: 16, background: 'var(--bg-card)', borderRadius: 12, display: 'flex', gap: 16 }}>
        <button className="btn-primary" onClick={() => setIsAddingWorker(true)}>
          <PlusIcon /> Add Worker
        </button>
        <button className="btn-primary" onClick={() => setIsAddingPlace(true)}>
          <PlusIcon /> Add Place
        </button>
        <button className="btn-primary" onClick={() => setIsAssigningRoute(true)}>
          <PlusIcon /> Assign Route
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {/* Workers List */}
        <div className="admin-table-container">
          <div style={{ padding: 16, borderBottom: '1px solid var(--border-main)', fontWeight: 700 }}>Workers</div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {workers.map(worker => (
                <tr key={worker.id}>
                  <td style={{ fontWeight: 600 }}>{worker.name}</td>
                  <td>
                    <span className={`admin-status-badge ${worker.status === 'Available' ? 'status-active' : 'status-pending'}`}>
                      {worker.status}
                    </span>
                  </td>
                </tr>
              ))}
              {workers.length === 0 && <tr><td colSpan={2} style={{ textAlign: 'center' }}>No workers added</td></tr>}
            </tbody>
          </table>
        </div>

        {/* Places List */}
        <div className="admin-table-container">
          <div style={{ padding: 16, borderBottom: '1px solid var(--border-main)', fontWeight: 700 }}>Places to Clean</div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Place</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {places.map(place => (
                <tr key={place.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <LocationIcon /> <span style={{ fontWeight: 600 }}>{place.name}</span>
                    </div>
                  </td>
                  <td>{place.type}</td>
                </tr>
              ))}
              {places.length === 0 && <tr><td colSpan={2} style={{ textAlign: 'center' }}>No places added</td></tr>}
            </tbody>
          </table>
        </div>

        {/* Active Routes */}
        <div className="admin-table-container">
          <div style={{ padding: 16, borderBottom: '1px solid var(--border-main)', fontWeight: 700 }}>Active Routes</div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Worker & Place</th>
                <th>Status / Action</th>
              </tr>
            </thead>
            <tbody>
              {routes.map(route => {
                const worker = workers.find(w => w.id === route.workerId)
                const place = places.find(p => p.id === route.placeId)
                return (
                  <tr key={route.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{worker?.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{place?.name}</div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span className="admin-status-badge status-pending">{route.status}</span>
                        <button className="btn-outline" style={{ padding: '4px 8px', fontSize: 12 }} onClick={() => completeRoute(route.id)}>Complete</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {routes.length === 0 && <tr><td colSpan={2} style={{ textAlign: 'center' }}>No routes assigned</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isAddingWorker && (
          <div className="admin-modal-overlay">
            <motion.div className="admin-modal glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                <h2>Add Worker</h2>
                <button className="modal-close" onClick={() => setIsAddingWorker(false)}>✕</button>
              </div>
              <form onSubmit={handleAddWorker} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group-admin">
                  <label>Worker Name</label>
                  <input required placeholder="E.g. Ramesh Kumar" value={newWorkerName} onChange={e => setNewWorkerName(e.target.value)} />
                </div>
                <button type="submit" className="btn-primary">Add Worker</button>
              </form>
            </motion.div>
          </div>
        )}

        {isAddingPlace && (
          <div className="admin-modal-overlay">
            <motion.div className="admin-modal glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                <h2>Add Place</h2>
                <button className="modal-close" onClick={() => setIsAddingPlace(false)}>✕</button>
              </div>
              <form onSubmit={handleAddPlace} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group-admin">
                  <label>Place Name</label>
                  <input required placeholder="E.g. Main Block Restrooms" value={newPlace.name} onChange={e => setNewPlace({ ...newPlace, name: e.target.value })} />
                </div>
                <div className="form-group-admin">
                  <label>Type</label>
                  <select value={newPlace.type} onChange={e => setNewPlace({ ...newPlace, type: e.target.value })}>
                    <option>Restroom</option>
                    <option>Hallway</option>
                    <option>Classroom</option>
                    <option>Cafeteria</option>
                    <option>Outdoor</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary">Add Place</button>
              </form>
            </motion.div>
          </div>
        )}

        {isAssigningRoute && (
          <div className="admin-modal-overlay">
            <motion.div className="admin-modal glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                <h2>Assign Route</h2>
                <button className="modal-close" onClick={() => setIsAssigningRoute(false)}>✕</button>
              </div>
              <form onSubmit={handleAssignRoute} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group-admin">
                  <label>Select Worker</label>
                  <select required value={newRoute.workerId} onChange={e => setNewRoute({ ...newRoute, workerId: e.target.value })}>
                    <option value="">-- Choose Worker --</option>
                    {workers.filter(w => w.status === 'Available').map(w => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group-admin">
                  <label>Select Place</label>
                  <select required value={newRoute.placeId} onChange={e => setNewRoute({ ...newRoute, placeId: e.target.value })}>
                    <option value="">-- Choose Place --</option>
                    {places.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.type})</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn-primary">Assign Route</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
