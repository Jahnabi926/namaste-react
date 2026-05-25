//for props drilling we need react context. it is a central global object.
// But only the data that will be used or is used in multiple places is kept inside context , for rest we use props.

import { createContext } from "react";

const UserContext = createContext({
  loggedInUser: "Default User",
});

export default UserContext;
