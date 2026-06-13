import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Header.module.css'

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoggedIn] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>📺</span>
          <span className={styles.logoText}>直播平台</span>
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>首页</Link>
          <Link to="/category/gaming" className={styles.navLink}>游戏</Link>
          <Link to="/category/entertainment" className={styles.navLink}>娱乐</Link>
          <Link to="/category/music" className={styles.navLink}>音乐</Link>
        </nav>
      </div>

      <div className={styles.center}>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="搜索直播间..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          <button className={styles.searchButton}>🔍</button>
        </div>
      </div>

      <div className={styles.right}>
        {isLoggedIn ? (
          <>
            <button className={styles.iconButton}>🔔</button>
            <div className={styles.avatar}>U</div>
          </>
        ) : (
          <>
            <button className={styles.loginButton}>登录</button>
            <button className={styles.registerButton}>注册</button>
          </>
        )}
      </div>
    </header>
  )
}

export default Header
