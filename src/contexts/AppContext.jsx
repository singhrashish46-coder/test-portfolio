import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  const [drawerProject, setDrawerProject] = useState(null)
  const [activeFilter, setActiveFilter] = useState('all')

  const openDrawer  = useCallback(project => setDrawerProject(project), [])
  const closeDrawer = useCallback(() => setDrawerProject(null), [])

  return (
    <AppContext.Provider value={{
      drawerProject, openDrawer, closeDrawer, isDrawerOpen: Boolean(drawerProject),
      activeFilter, setActiveFilter,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be inside AppProvider')
  return ctx
}

export default AppContext
