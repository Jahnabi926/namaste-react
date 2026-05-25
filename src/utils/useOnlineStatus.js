//we are creating a hook that shows the online status of the user.
//before creating a hook we should know what is the input and what is the output

import { useEffect, useState } from "react";

//caller is the one that is or will be using this hook
const useOnlineStatus = () => {
  //check if online using an event listener "online". it is given by browser to check the internet connection of the user
  const [onlineStatus, setOnlineStatus] = useState(true);
  useEffect(() => {
    window.addEventListener("offline", () => {
      setOnlineStatus(false);
    });
    window.addEventListener("online", () => {
      setOnlineStatus(true);
    });
  }, []);
  //return a boolean value
  return onlineStatus;
};
export default useOnlineStatus;
