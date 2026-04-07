import { motion } from 'framer-motion'
import { BookmarkIcon } from '../App'

export default function ProfilePage() {
  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, var(--teal), var(--teal-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 24, fontWeight: 'bold' }}>
          JS
        </div>
        <div>
          <h2 style={{ margin: 0 }}>John Student</h2>
          <p style={{ color: 'var(--gray-500)', margin: 0 }}>Class 11 Science • IIT-JEE Aspirant</p>
        </div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginTop: 24, padding: 32, background: 'white', borderRadius: 16, border: '1px solid var(--gray-200)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <BookmarkIcon />
          <h3 style={{ margin: 0 }}>Saved Institutes</h3>
        </div>
        <p style={{ color: 'var(--gray-500)', fontSize: 13 }}>You haven't saved any institutes yet. Browse and save your favorites to view them here.</p>
      </motion.div>
    </div>
  )
}
