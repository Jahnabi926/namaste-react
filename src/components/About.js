import UserContext from "../utils/UserContext";
import UserClass from "./UserClass";
import { Component } from "react";

class About extends Component {
  constructor(props) {
    super(props);
    console.log("Parent Constructor");
  }
  //Life cycle of class components. Component did mount is used to make an api call just like useEffect and re-render the component.
  //LOAD the component => API CALL TO FILL THE DATA => RE-RENDER the component
  //Order of th elifecycle methods can be seen in the console
  //Constructor => Render => React will update the DOM(load) => COMPONENT DID MOUNT WILL BE CALLED.
  //Constructor and Render falls under "Render Phase". DOM Update (load) and component did mount falls under "Commit phase". This is optimization of react. React batches render phases together and commit phases together, because DOM Manipulation is costly.
  componentDidMount() {
    console.log("Parent Component Did Mount");
  }

  render() {
    console.log("Parent Render");

    return (
      <div className="about">
        <h1>About</h1>
        <h2>This is Namaste React Web Series</h2>
        <div>
          LoggedIn User
          <UserContext.Consumer>
            {({ loggedInUser }) => (
              <h1 className="text-xl font-bold">{loggedInUser}</h1>
            )}
          </UserContext.Consumer>
        </div>
        {/* passing prop name */}
        <UserClass name={"First "} location={"Jorhat"} contact={"@jimli_5"} />
        <UserClass name={"Second "} location={"Jorhat"} contact={"@jimli_5"} />
      </div>
    );
  }
}

export default About;

// Parent Constructor
// Parent Render
//  First Child Constructor
// First Child Render
//  Second Child Constructor
// Second Child Render
// - DOM updated in a single batch
//  First Child Component Did Mount
//  Second Child Component Did Mount
//  Parent Component Did Mount
