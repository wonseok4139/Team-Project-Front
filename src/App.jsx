import { BrowserRouter } from "react-router-dom"
import Router from "@/router/Router.jsx"
import useAutoLogout from "@/hooks/useAutoLogout"

const App = () => {
  return (
    <BrowserRouter>
      <AppWithRouter />
    </BrowserRouter>
  )
}

const AppWithRouter = () => {
  useAutoLogout()
  return <Router />
}

export default App