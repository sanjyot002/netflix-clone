import { Fragment } from "react";

// default import
//import NetfixSeries from "./components/NetfixSeries";

//named export 
import NetfixSeries,{ Footer, Header } from "./components/NetfixSeries";
import Profile from "./components/Profile";
const App = () => {
  return (
    // [ <NetfixSeries key="1" /> , <NetfixSeries key="2" />]
    <Fragment>
      <Header />
      <Profile />
      <NetfixSeries />
      <Footer />
    </Fragment>
  );
};



export default App;
