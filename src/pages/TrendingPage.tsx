import { motion } from 'framer-motion'

export default function TrendingPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h2>🔥 Trending Institutes</h2>
      <p style={{ color: 'var(--gray-500)', marginTop: 8 }}>See what other students are exploring the most this week.</p>
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginTop: 24, padding: 32, background: 'white', borderRadius: 16, textAlign: 'center' }}
      >
        <h3>Trending Features Unlocked</h3>
        <p>You have been granted access to this premium area.</p>
      </motion.div>
    </div>
  )
}
