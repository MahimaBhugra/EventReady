//all paths will be defined here
//all the links should have entries inside Route
import { BrowserRouter, Route, Routes } from "react-router-dom"
import App from "./App.jsx"
import AdminLogin from "./components/admin/AdminLogin.jsx"
import Contact from "./components/common/Contact.jsx"
import Feedback from "./components/user/Feedback.jsx"
import User_Registeration from "./components/user/User_Registeration.jsx"
import UserEditProfile from "./components/user/UserEditProfile.jsx"
import UserHome from "./components/user/UserHome.jsx"
import UserLogin from "./components/user/UserLogin.jsx"
import AllContacts from "./components/admin/AllContacts.jsx"
import AdminHome from "./components/admin/AdminHome.jsx"
import AllFeedbacks from "./components/admin/AllFeedbacks.jsx"
import EventTemplate from "./components/user/EventTemplate.jsx"
import AboutUs from "./components/common/AboutUs.jsx"
import AddEvent from "./components/admin/AddEvent.jsx"
import TemplateCards from "./components/common/TemplateCards.jsx"
import ViewCustomEvent from "./components/user/ViewCustomEvent.jsx"
import UserCustomization from "./components/user/UserCustomization.jsx"
import EventTemplateCards from "./components/user/EventTemplateCards.jsx"
import Checklist from "./components/user/Checklist.jsx"
import Mylists from "./components/user/Mylists.jsx"
import ViewSharedLists from "./components/user/viewSharedLists.jsx"
import SharedList from "./components/user/SharedList.jsx"

function RoutePath() {

    return (
        <>
            <BrowserRouter>
                <Routes> 
                    <Route path="/" element={<App/>}></Route>
                    <Route path="/contact" element={<Contact/>}></Route>
                    <Route path="/UserLogin" element={<UserLogin/>}></Route>
                    <Route path="/feedback" element={<Feedback/>}></Route>
                    <Route path="/Aboutus" element={<AboutUs/>}></Route>
                    <Route path="/user_Registeration" element={<User_Registeration/>}></Route>
                    <Route path="/UserHome" element={<UserHome/>}></Route>
                    <Route path="/createEvent" element={<AddEvent/>}></Route>
                    <Route path="/viewCustomEvent" element={<ViewCustomEvent/>}></Route>
                 
                    <Route path="/userCustomization" element={<UserCustomization/>}></Route>

                    <Route path="/UserEditProfile" element={<UserEditProfile/>}></Route>
                    <Route path="/myLists" element={<Mylists/>}></Route>


                    <Route path="/viewSharedLists" element={<ViewSharedLists/>}></Route>

                    <Route path="/adminLogin" element={<AdminLogin/>}></Route>
                    <Route path="/AdminHome" element={<AdminHome/>}></Route>
                    <Route path="/allContacts" element={<AllContacts/>}></Route>
                    <Route path="/allFeedbacks" element={<AllFeedbacks/>}></Route>
                    <Route path="/eventTemplates" element={<EventTemplate/>}></Route>
                    <Route path="/eventTemplateCards" element={<EventTemplateCards/>}></Route>
                    <Route path="/checklist" element={<Checklist/>}></Route>
                    <Route path="/sharedList" element={<SharedList/>}></Route>
                    

                </Routes>

            </BrowserRouter>
        </>
    )
}

export default RoutePath