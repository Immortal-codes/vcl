// import SadhanaForm from './component/BooksTracker'
// import New from './component/NeoPhyteSadhanaFormcopy'
// import Initiated from './component/InitiatedShadhanaForm copy'
// import Hearing from './component/HearingTracker'
// import Home from './component/Home'
// import { Navbar } from './component/Navbar'
// import { Footer } from './component/Footer'
// import BookDistributionTracker from './component/BookDistributionTracker'
// import BuyBook from './component/BooksTab'


// const App = () => {
//   return (
//     <div>
//       <BuyBook/>
//        <Navbar/>
//       <BookDistributionTracker/>
//       <Footer/>
//       <Hearing/>
//       <SadhanaForm />
//       <New/>
//       <Initiated />
//       <Home/>

//     </div>
//   )
// }

// export default App


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./component/Navbar";
// import { Footer } from "./component/Footer";
import Home from "./component/Home";
import BuyBook from "./component/BooksTab";
import AllTracker from "./component/AllTracker";
import ComingSoon from "./component/ComingSoon";
import NeoPhyteSadhanaForm from './component/NeoPhyteSadhanaForm'
import InitiatedShadhanaForm from './component/InitiatedShadhanaForm'
import BookTracker from './component/BooksTracker'
import HearingTracker from './component/HearingTracker'
import BookDistributionTracker from './component/BookDistributionTracker'
import Preaching from './component/Preaching'
import ChantingTracking from "./component/ChantingTracking";
import TimeSpendTracekr from "./component/TimeSpendTracekr";



const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Navbar */}
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BuyBook />} />
        <Route path="/tracker" element={<AllTracker />} />
  <Route path="/offerings" element={<ComingSoon message={"Our Offerings - Coming Soon"} />} />



        {/* all tracker routes */}
        <Route path="/neophyte" element={<NeoPhyteSadhanaForm />} />
        <Route path="/booktracker" element={<BookTracker />} />
        <Route path="/initiated" element={<InitiatedShadhanaForm />} />
        <Route path="/reading" element={<BookTracker />} />
        <Route path="/hearing" element={<HearingTracker />} />
        <Route path="/distribution" element={<BookDistributionTracker />} />
        <Route path="/preaching" element={<Preaching />} />
        <Route path="/chantingtracker" element={<ChantingTracking />} />
         <Route path="/timespendtracker" element={<TimeSpendTracekr />} />

      </Routes>

      {/* <Footer /> */}
    </Router>
  );
};

export default App;