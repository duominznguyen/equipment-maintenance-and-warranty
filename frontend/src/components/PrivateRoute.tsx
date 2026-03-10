import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/auth.store'

interface Props {
  children: React.ReactNode
  roles?: string[]
}

const PrivateRoute = ({ children, roles }: Props) => {
  const { token, user } = useAuthStore()

  if (!token) return <Navigate to="/login" replace />

  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/403" replace />
  }

  return <>{children}</>
}

export default PrivateRoute