import { motion } from 'framer-motion'
import { BookmarkIcon } from '../components/Icons'

interface ProfilePageProps {
  user: { name: string; email: string; role: string } | null
  onLogout: () => void
}

export default function ProfilePage({ user, onLogout }: ProfilePageProps) {
  if (!user) return <div style={{ padding: 24 }}>Please log in to view your profile.</div>

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ 
            width: 72, height: 72, borderRadius: '50%', 
            background: 'linear-gradient(135deg, var(--teal), var(--teal-dark))', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            color: 'white', fontSize: 28, fontWeight: 'bold',
            boxShadow: '0 8px 16px rgba(13, 148, 136, 0.2)'
          }}>
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>{user.name}</h2>
            <p style={{ color: 'var(--gray-500)', margin: '4px 0 0' }}>{user.email}</p>
            <div style={{ 
              display: 'inline-block', marginTop: 8, padding: '4px 12px', 
              background: 'var(--teal-50)', color: 'var(--teal)', 
              borderRadius: 20, fontSize: 11, fontWeight: 700, textTransform: 'uppercase' 
            }}>
              {user.role} Account
            </div>
          </div>
        </div>
        
        <button 
          onClick={onLogout}
          style={{ 
            padding: '10px 20px', borderRadius: 12, border: '1px solid #fee2e2', 
            background: '#fef2f2', color: '#ef4444', fontWeight: 600, fontSize: 13, cursor: 'pointer'
          }}
        >
          Log Out
        </button>
      </div>
      
      <div className="grid-2" style={{ gap: 20 }}>
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ padding: 32, background: 'var(--bg-card)', borderRadius: 24, border: '1px solid var(--border-main)', boxShadow: 'var(--shadow-sm)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <BookmarkIcon />
            <h3 style={{ margin: 0 }}>Saved Institutes</h3>
          </div>
          <p style={{ color: 'var(--gray-500)', fontSize: 13, lineHeight: 1.6 }}>You haven't saved any institutes yet. Browse and save your favorites to view them here.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ padding: 32, background: 'var(--bg-card)', borderRadius: 24, border: '1px solid var(--border-main)', boxShadow: 'var(--shadow-sm)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ color: 'var(--teal)' }}>🎓</div>
            <h3 style={{ margin: 0 }}>My Admissions</h3>
          </div>
          <p style={{ color: 'var(--gray-500)', fontSize: 13, lineHeight: 1.6 }}>Track your free demo class bookings and active admissions here.</p>
        </motion.div>
      </div>
    </div>
  )
}
