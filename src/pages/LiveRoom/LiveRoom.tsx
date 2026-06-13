import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import styles from './LiveRoom.module.css'

interface ChatMessage {
  id: string
  username: string
  color: string
  message: string
  timestamp: Date
}

interface Gift {
  id: string
  name: string
  icon: string
  price: number
}

const mockGifts: Gift[] = [
  { id: '1', name: '小心心', icon: '❤️', price: 1 },
  { id: '2', name: '棒棒糖', icon: '🍭', price: 5 },
  { id: '3', name: '啤酒', icon: '🍺', price: 10 },
  { id: '4', name: '火箭', icon: '🚀', price: 100 },
]

const LiveRoom = () => {
  const { id } = useParams<{ id: string }>()
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [messageInput, setMessageInput] = useState('')
  const [showGiftPanel, setShowGiftPanel] = useState(false)
  const [balance] = useState(1000)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [chatMessages])

  useEffect(() => {
    const interval = setInterval(() => {
      const mockMessages = [
        '主播好厉害！',
        '666666',
        '这个操作太秀了',
        '哈哈哈，笑死我了',
        '加油加油！',
        '学到了学到了',
        '主播玩的是什么游戏？',
        '太厉害了，佩服佩服',
      ]
      const mockUsers = ['观众A', '观众B', '观众C', '观众D', '观众E']
      const mockColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7']
      
      const randomIndex = Math.floor(Math.random() * mockMessages.length)
      const userIndex = Math.floor(Math.random() * mockUsers.length)
      
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        username: mockUsers[userIndex],
        color: mockColors[userIndex],
        message: mockMessages[randomIndex],
        timestamp: new Date(),
      }
      
      setChatMessages(prev => [...prev.slice(-50), newMessage])
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        username: '我',
        color: '#bf94ff',
        message: messageInput.trim(),
        timestamp: new Date(),
      }
      setChatMessages(prev => [...prev, newMessage])
      setMessageInput('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleSendGift = (gift: Gift) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      username: '我',
      color: '#bf94ff',
      message: `送出了 ${gift.icon} ${gift.name}`,
      timestamp: new Date(),
    }
    setChatMessages(prev => [...prev, newMessage])
    setShowGiftPanel(false)
  }

  return (
    <div className={styles.liveRoom}>
      <div className={styles.mainContent}>
        <div className={styles.videoContainer}>
          <div className={styles.videoPlaceholder}>
            <div className={styles.videoIcon}>📺</div>
            <p className={styles.videoText}>直播间 {id} - 视频播放器</p>
            <p className={styles.videoSubtext}>实际项目中这里会集成 HLS/WebRTC 播放器</p>
          </div>
          <div className={styles.videoOverlay}>
            <div className={styles.liveBadge}>
              <span className={styles.liveDot}></span>
              直播中
            </div>
            <div className={styles.viewersCount}>👁 12,500</div>
          </div>
        </div>

        <div className={styles.streamInfo}>
          <div className={styles.streamerInfo}>
            <div className={styles.streamerAvatar}>🎮</div>
            <div className={styles.streamerDetails}>
              <h2 className={styles.streamTitle}>英雄联盟排位赛，冲击大师段位！</h2>
              <p className={styles.streamerName}>主播小明</p>
              <div className={styles.streamTags}>
                <span className={styles.tag}>英雄联盟</span>
                <span className={styles.tag}>排位赛</span>
                <span className={styles.tag}>中文</span>
              </div>
            </div>
          </div>
          <div className={styles.actionButtons}>
            <button className={styles.followButton}>+ 关注</button>
            <button className={styles.subscribeButton}>订阅</button>
          </div>
        </div>
      </div>

      <div className={styles.chatContainer}>
        <div className={styles.chatHeader}>
          <h3 className={styles.chatTitle}>直播间聊天</h3>
          <button 
            className={styles.giftButton}
            onClick={() => setShowGiftPanel(!showGiftPanel)}
          >
            🎁 礼物
          </button>
        </div>

        {showGiftPanel && (
          <div className={styles.giftPanel}>
            <div className={styles.giftPanelHeader}>
              <h4>选择礼物</h4>
              <span className={styles.balance}>余额: {balance} 币</span>
            </div>
            <div className={styles.giftList}>
              {mockGifts.map((gift) => (
                <button
                  key={gift.id}
                  className={styles.giftItem}
                  onClick={() => handleSendGift(gift)}
                >
                  <span className={styles.giftIcon}>{gift.icon}</span>
                  <span className={styles.giftName}>{gift.name}</span>
                  <span className={styles.giftPrice}>{gift.price} 币</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={styles.chatMessages} ref={chatContainerRef}>
          {chatMessages.map((msg) => (
            <div key={msg.id} className={styles.chatMessage}>
              <span 
                className={styles.username}
                style={{ color: msg.color }}
              >
                {msg.username}:
              </span>
              <span className={styles.messageText}>{msg.message}</span>
            </div>
          ))}
        </div>

        <div className={styles.chatInputContainer}>
          <input
            type="text"
            placeholder="发送消息..."
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className={styles.chatInput}
          />
          <button 
            className={styles.sendButton}
            onClick={handleSendMessage}
          >
            发送
          </button>
        </div>
      </div>
    </div>
  )
}

export default LiveRoom
