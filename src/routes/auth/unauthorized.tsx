import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/unauthorized')({
  component: RouteComponent,
})

function RouteComponent() {
  return(
    <>
    <h1>UnAuthorized Access</h1>
    <p>You do not have permission to access this page</p>
    <Link to={"/auth/login"}>Go to Login</Link>
    <Link to={"/protected/dashboard"}>Go to Dashboard</Link>
    </>
  )
}
