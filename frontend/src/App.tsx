import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './routes/AppRoutes'
import { useRealtimeNotifications } from './hooks/useRealtimeNotifications'

const App = () => {
  useRealtimeNotifications()

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
