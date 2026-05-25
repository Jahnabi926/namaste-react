# Namaste React

# Parcel

- dev build
- local server
- automatic refresh of page ( HMR = HOT MODULE REPLACEMENT ) by using File watching algorithm written in c++
- caching - faster builds( next builds develop faster) - parcel-cache..
- Image optimization
- Minification
- Bundling
- Compress
- Consistent Hashing - Content-based file naming for smarter browser caching.
  It's a way to name files based on their content so the browser only re-downloads the parts of your app you actually changed.
- Code Spliting
- Differential Bundling - support older browsers.
- provides HTTPs - Command: npx parcel index.html --https
  Parcel will instantly generate a self-signed certificate for you. SSL certificate - Secure Sockets Layer
  Result: Your app will run at https://localhost:1234.
- Tree Shaking - remove unused code
- Different dev and prod bundles / builds

# Namaste Food

/\*\*FOOD ORDERING APP

-
- HEADER
- - LOGO
- - NAV ITEMS
- BODY
- -SEARCH
- -RESTAURANTcONTAINER
- --RESTAURANTcARD
- ---Image
- ---name of restaurant, star rating, cuisines etc
- FOOTER
- -COPYRIGHT
- -LINKS
- -ADDRESS
- -CONTACT
  \*/

# React Hooks (Core Algorithm of React)

(Normal JS utility functions, used to create state variables. They are called state variable because it maintains the state of our component)

-- useState()
-- useEffect()

When we call the useState() , it gives us a state variable which we store in an array.
let [listOfRestaurants] = useState(); Inside the brackets we give its default value.

let list = []; //creating a normal variable.

SetListOfRestaurants is used to update the list , by calling it and passing the updated list .
let list = [listOfRestaurants,SetListOfRestaurants]; //Array Destructuring

or we can write ,
const arr = useState(resList);
const [listOfRestaurants,SetListOfRestaurants] = arr;
const listOfRestaurants = aar[0];
const SetListOfRestaurants = arr[1];

SetListOfRestaurants is the trigger of ui update. Finds difference between the virtual doms and automatically updates the UI.
So, Whenever a state variable updates (here listOfRestaurants), React re-renders the component (UI).

# Routing in web apps

There are two types of routing -

1. Client side routing -- switching between pages by clicking on Home , about etc , no network calls, just loads the necessary component. Single page application via client side routing.
2. Server side routing -- network calls to server to get the data, api calls

# Dynamic Routing

Creating a restaurant menu page, path: "/restaurant/:resId"

# REDUX Toolkit

-- Install @reduxjs/toolkit and react-redux
-- Build our store
---Connect our store to our app
---Slice (cartSlice)
---Dispatch (action)
---Read the data using selector

# Types of Testing ( developer )

1. Manual testing
2. Unit testing ( testing each component in isolation )
3. Integration testing (testing the integration of the components)
4. End to End testing - e2e testing (simulating how the user will flow throughout the application. Starting from user entering the page to user leaving the page)

## React Testing library uses JEST (delightful javascript testing framework). Jest uses Babel.

# Setting up testing in our app

1. Install React Testing Library
2. Install Jest
3. Install Babel dependencies
4. Configure Babel. -- babel.config.js
5. Configure Parcel Config file to disable default babel transpilation. (Parcel also uses Babel, has its own configuration for babel so we will change parcel's configuration(behaviour) for babel, to use babel with jest to avoid conflict. We will create a .parcelrc file)
6. Jest configuration -- jest init
7. Install jsdom library
8. Install @babel/preset-react - to make JSX work in test cases
9. Include @babel/preset-react inside my babel config file
   Babel preset helps react in converting jsx to html
10. Install @testing-library/jest-dom and @types/jest
11. For ReferenceError - TextEncoder is not defined related to <Link> tag do npm install --save-dev jest-fixed-jsdom AND Open your jest.config.js file and change testEnvironment: "jest-fixed-jsdom",

What happens with this -- jest-fixed-jsdom Intentionally grabs Node.js's native TextEncoder and injects it directly into the JSDOM window object before Jest compiles a single line of your code. So the tests cases pass.

# npm run watch-test instaed of npm run test to run tests automatically

# Test Report --

Go to coverage folder , then lcov-report folder, right click on the index.html to open it using a live server. We can check our test coverage, check the "red and yellow" lines to see where we need to add test cases.
