import { createFileRoute, Navigate } from '@tanstack/react-router'
import ProtectedRoute from '../../components/ProtectedRoute'

export const Route = createFileRoute('/protected/')({
  component: ()=>(
    <ProtectedRoute allowGuest>
      <Navigate to={"/protected/dashboard"}/>
    </ProtectedRoute>
  ),
})

