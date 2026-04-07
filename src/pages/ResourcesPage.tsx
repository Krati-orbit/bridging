import { motion } from 'framer-motion'

export default function ResourcesPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h2>📚 Study Resources</h2>
      <p style={{ color: 'var(--gray-500)', marginTop: 8 }}>Access premium mocks, past papers, and expert guides.</p>
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginTop: 24, padding: 32, background: 'white', borderRadius: 16, textAlign: 'center' }}
      >
        <h3>Unlocked Resources</h3>
        <p>You have been granted access to this premium area.</p>
      </motion.div>
    </div>
  )
}
