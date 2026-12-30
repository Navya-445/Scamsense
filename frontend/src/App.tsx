
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import MessageScanner from './pages/MessageScanner'
import EmailScanner from './pages/EmailScanner'
import URLScanner from './pages/URLScanner'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/message-scanner" element={<MessageScanner />} />
          <Route path="/email-scanner" element={<EmailScanner />} />
          <Route path="/url-scanner" element={<URLScanner />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
