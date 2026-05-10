import {Route,Routes} from "react-router-dom";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ChatShow from "./Pages/ChatShow/ChatShow";
import Navbar from "./components/Navbar/Navbar";

const App = () => {
  return (
    <div>
    <Routes>
    <Route
      path="/"
      element={<ChatShow />}
    />
  </Routes>
      <ToastContainer
        position="top-center"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default App;


