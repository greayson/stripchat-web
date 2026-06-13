import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Home.module.css'

interface Stream {
  id: string
  title: string
  streamer: string
  avatar: string
  category: string
  viewers: number
  thumbnail: string
  tags: string[]
  isLive: boolean
}

const mockStreams: Stream[] = [
  {
    id: '1',
    title: '英雄联盟排位赛，冲击大师段位！',
    streamer: '主播小明',
    avatar: '🎮',
    category: '英雄联盟',
    viewers: 12500,
    thumbnail: '🎮',
    tags: ['排位赛', '中文'],
    isLive: true,
  },
  {
    id: '2',
    title: '绝地求生吃鸡之路，今晚必吃鸡！',
    streamer: '游戏达人',
    avatar: '🎯',
    category: '绝地求生',
    viewers: 8900,
    thumbnail: '🎯',
    tags: ['FPS', '吃鸡'],
    isLive: true,
  },
  {
    id: '3',
    title: '深夜音乐电台，陪你度过美好夜晚',
    streamer: '音乐小屋',
    avatar: '🎵',
    category: '音乐',
    viewers: 5600,
    thumbnail: '🎵',
    tags: ['音乐', '聊天'],
    isLive: true,
  },
  {
    id: '4',
    title: 'CS:GO 竞技比赛，精彩对决！',
    streamer: '电竞选手',
    avatar: '🏆',
    category: 'CS:GO',
    viewers: 15200,
    thumbnail: '🏆',
    tags: ['竞技', 'FPS'],
    isLive: true,
  },
  {
    id: '5',
    title: '聊天室，和大家聊聊天',
    streamer: '聊天室',
    avatar: '💬',
    category: '聊天',
    viewers: 3200,
    thumbnail: '💬',
    tags: ['聊天', '互动'],
    isLive: true,
  },
  {
    id: '6',
    title: '王者荣耀上分直播',
    streamer: '手游达人',
    avatar: '📱',
    category: '王者荣耀',
    viewers: 9800,
    thumbnail: '📱',
    tags: ['手游', '排位'],
    isLive: true,
  },
  {
    id: '7',
    title: 'DOTA2 国际邀请赛解说',
    streamer: '解说员',
    avatar: '🎙️',
    category: 'DOTA2',
    viewers: 22000,
    thumbnail: '🎙️',
    tags: ['解说', '赛事'],
    isLive: true,
  },
  {
    id: '8',
    title: '绘画直播，今日画一幅风景画',
    streamer: '画师小美',
    avatar: '🎨',
    category: '绘画',
    viewers: 2100,
    thumbnail: '🎨',
    tags: ['绘画', '艺术'],
    isLive: true,
  },
]

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const categories = ['全部', '英雄联盟', '绝地求生', 'CS:GO', '音乐', '聊天', '王者荣耀', 'DOTA2', '绘画']

  const formatViewers = (viewers: number): string => {
    if (viewers >= 10000) {
      return `${(viewers / 10000).toFixed(1)}万`
    }
    return `${(viewers / 1000).toFixed(1)}k`
  }

  const filteredStreams = selectedCategory === '全部' 
    ? mockStreams 
    : mockStreams.filter(stream => stream.category === selectedCategory)

  return (
    <div className={styles.home}>
      <div className={styles.featured}>
        <div className={styles.featuredBanner}>
          <div className={styles.featuredContent}>
            <h2 className={styles.featuredTitle}>🔥 热门推荐</h2>
            <p className={styles.featuredDesc}>发现精彩直播内容</p>
          </div>
        </div>
      </div>

      <div className={styles.categories}>
        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.categoryButton} ${selectedCategory === category ? styles.active : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.streamGrid}>
        {filteredStreams.map((stream) => (
          <Link to={`/room/${stream.id}`} key={stream.id} className={styles.streamCard}>
            <div className={styles.thumbnail}>
              <div className={styles.thumbnailIcon}>{stream.thumbnail}</div>
              {stream.isLive && (
                <div className={styles.liveBadge}>
                  <span className={styles.liveDot}></span>
                  直播中
                </div>
              )}
              <div className={styles.viewersBadge}>
                👁 {formatViewers(stream.viewers)}
              </div>
            </div>
            <div className={styles.streamInfo}>
              <div className={styles.streamerAvatar}>{stream.avatar}</div>
              <div className={styles.streamDetails}>
                <h3 className={styles.streamTitle}>{stream.title}</h3>
                <p className={styles.streamerName}>{stream.streamer}</p>
                <div className={styles.streamMeta}>
                  <span className={styles.categoryTag}>{stream.category}</span>
                  <div className={styles.tags}>
                    {stream.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home
