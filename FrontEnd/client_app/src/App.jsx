import Header from "./components/common/Header"
import "./css/custom_style.css"
import Footer from "./components/common/Footer"
import Feedback from "./components/common/Feedback"
import Carousel from "./components/common/Carousel"
import "../src/css/carousel.css"
import Icons from "./components/common/Icons"
import TemplateCards from "./components/common/TemplateCards"
import "../src/css/app.css"
import ChooseUs from "./components/common/ChooseUs"

function App() {

  return (
    <>
      <div className="main app" >
        <Header />
        <Carousel/>
        {/* <Icons/> */}
       <TemplateCards/>
       <ChooseUs/>
       <Feedback />
      
      </div>
     
    
      <Footer />
    </>
  )
}

export default App
