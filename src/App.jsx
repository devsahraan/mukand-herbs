import Navbar from "./components/Main/Navbar";
import Routing from "./routes/Routing.jsx";
import LoadingBar from "react-top-loading-bar";
import { useState } from "react";
import Footer from "./components/Main/Footer.jsx";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
   const [progress, setProgress] = useState(0);

  return (
    <>
     <LoadingBar
        color="green"
        progress={progress}
        loaderSpeed={800}
        onLoaderFinished={() => setProgress(0)}
      />
      <Navbar setProgress={setProgress}></Navbar>
      <Routing setProgress={setProgress}></Routing>
      <ToastContainer />
      <Footer></Footer>
    </>
  );
}

export default App;
