import { RouterProvider } from 'react-router-dom'
import { EditBufferProvider } from './state/EditBufferProvider'
import { router } from './router'

function App() {
  return (
    <EditBufferProvider>
      <RouterProvider router={router} />
    </EditBufferProvider>
  )
}

export default App
