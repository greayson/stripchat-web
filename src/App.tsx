import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import Home from './pages/Home/Home'
import LiveRoom from './pages/LiveRoom/LiveRoom'
import styles from './App.module.css'

function App() {
  return (
    <Router>
      <div className={styles.app}>
        <Header />
        <div className={styles.mainContainer}>
          <Sidebar />
          <main className={styles.content}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/room/:id" element={<LiveRoom />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App
