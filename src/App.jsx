import Navbar from "./components/Navbar";
import Home from "./pages/home";
import Routing from "./routes/Routing.jsx";
import LoadingBar from "react-top-loading-bar";
import { useState } from "react";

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
    </>
  );
}

export default App;
