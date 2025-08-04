import { useNavigate} from "react-router-dom";

function useProgressbar({setProgress}){
    let navigate = useNavigate()

    const handleprogress = (progress,url) => {
   
        setProgress(0)
        setProgress(progress)
        const timer = setTimeout(() => {
          setProgress(100);
          navigate(url);
        }, 1000);
    
      }

      return handleprogress
}

export default useProgressbar