import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider }  from '@contexts/AppContext'
import AmbientBg        from '@components/background/AmbientBg'
import MrOopsCursor     from '@components/cursor/MrOopsCursor'
import Navbar           from '@components/layout/Navbar'
import Footer           from '@components/layout/Footer'
import HomePage         from '@pages/HomePage'

const App = () => (
  <BrowserRouter>
    <AppProvider>
      <AmbientBg />
      <MrOopsCursor />
      <Navbar />
      <Routes>
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </AppProvider>
  </BrowserRouter>
)

export default App
