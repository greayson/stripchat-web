import { useState } from 'react'
import styles from './Sidebar.module.css'

interface Channel {
  id: string
  name: string
  avatar: string
  viewers: number
  isLive: boolean
  category: string
}

const mockChannels: Channel[] = [
  { id: '1', name: '主播小明', avatar: '🎮', viewers: 12500, isLive: true, category: '英雄联盟' },
  { id: '2', name: '游戏达人', avatar: '🎯', viewers: 8900, isLive: true, category: '绝地求生' },
  { id: '3', name: '音乐小屋', avatar: '🎵', viewers: 5600, isLive: true, category: '音乐' },
  { id: '4', name: '电竞选手', avatar: '🏆', viewers: 15200, isLive: true, category: 'CS:GO' },
  { id: '5', name: '聊天室', avatar: '💬', viewers: 3200, isLive: true, category: '聊天' },
]

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false)

  const formatViewers = (viewers: number): string => {
    if (viewers >= 10000) {
      return `${(viewers / 10000).toFixed(1)}万`
    }
    return `${(viewers / 1000).toFixed(1)}k`
  }

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.header}>
        {!collapsed && <h3 className={styles.title}>推荐频道</h3>}
        <button 
          className={styles.toggleButton}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      <div className={styles.channelList}>
        {mockChannels.map((channel) => (
          <div key={channel.id} className={styles.channelItem}>
            <div className={styles.channelInfo}>
              <div className={styles.avatar}>{channel.avatar}</div>
              {!collapsed && (
                <div className={styles.channelDetails}>
                  <div className={styles.channelName}>{channel.name}</div>
                  <div className={styles.category}>{channel.category}</div>
                </div>
              )}
            </div>
            {!collapsed && channel.isLive && (
              <div className={styles.viewers}>
                <span className={styles.liveDot}></span>
                {formatViewers(channel.viewers)}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar
