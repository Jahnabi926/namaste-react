// a functional component is a normal javascript function and
// a class based component is a normal javascript class. render method returns some jsx

import React from "react"; //it is a class

class UserClass extends React.Component {
  constructor(props) {
    //receiving props using constructor
    //In JavaScript, super() is used to call the constructor of the parent class.
    // In our code, UserClass is a child of React.Component.
    //In JavaScript, you cannot use the this keyword in a constructor until you have called super().
    //Since you need this to access this.props or this.state later, super() must be the very first thing you write inside the constructor.

    //Loading/mounting a class based component means creating an instance of that class, first constructor and then render is called
    super(props);
    console.log(props);
    this.state = {
      count: 0,
      userInfo: {
        user: "Dummy ",
        place: "Default",
      },
    };
    console.log(this.props.name + "Child Constructor");
  }
  //creating a state

  async componentDidMount() {
    console.log(this.props.name + "Child Component Did Mount");

    const data = await fetch(
      "https://corsproxy.io/?https://namastedev.com/api/v1/listRestaurants",
    );
    const json = await data.json();
    this.setState({
      userInfo: json,
    });

    console.log(json);
  }

  componentDidUpdate() {
    console.log("Component Did Update");
  }
  componentWillUnmount() {
    console.log("Component Will Unmount");
  }

  render() {
    console.log(this.props.name + "Child Render");
    const { user, place } = this.state.userInfo;

    //props destructuring
    const { name, location, contact } = this.props;
    const { count } = this.state;
    return (
      <div className="user-card">
        <h1>Count = {count}</h1>
        <button
          onClick={() => {
            //never update state variables directly
            //re-renders ui after state variable updates
            this.setState({
              count: this.state.count + 1,
            });
          }}
        >
          Count Increase
        </button>
        <h2>Name: {user}</h2>
        <h3>Location: {place}</h3>
        <h4>Contact: {contact}</h4>
      </div>
    );
  }
}

export default UserClass;

/*

How the whole lifecycle method works?

*** MOUNTING PHASE -- 
Constructor(dummy)
Render(dummy)
<HTML Dummy>
Component Did Mount
<API Call>
<this.setState> -- State variable is updated


----- UPDATE PHASE ---

render (API data)
<HTML (new API data)
Component Did Update
*/

// 1. Render Phase (Pure and fast)
// Parent Constructor
// Parent Render
// Child 1 Constructor
// Child 1 Render
// Child 2 Constructor
// Child 2 Render
//
// 2. Commit Phase(DOM updates and side effects)
// Child 1 ComponentDidMount
// Child 2 ComponentDidMount
// Parent ComponentDidMount

// Child 1 ComponentDidMount (starts) -- triggers the API call
// Child 2 ComponentDidMount (starts)
// Parent ComponentDidMount
// ... (Wait for API) ...
// Child 1 API Data Logged --- this.setState
// Child 2 API Data Logged
// Re-render using render()

// The Parent doesn't wait for the Child's API call to finish; it only waits for the Child's mounting to finish.
// ComponentWillUnmount cleans up things like timers when we switch pages

//ComponentDidMount is called once but after every render ComponentDidUpdate is called.
//ComponentDidMount looks similar to useEffect but they are diifferent.
// a return function inside a useEffect acts like componentWillUnmount and anything inside this return is called when we change/switch pages.
//Using react we make SPAs (single page applications), where we only change components and not the entire page when we switch between pages.
