import { Outlet } from "react-router"
import Navigation from "./components/Navigation.jsx";

import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    < div className="min-h-screen bg-gray-600">
      <ToastContainer />
      <Navigation />
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default App