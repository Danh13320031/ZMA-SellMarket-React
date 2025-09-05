// ** Zalo SDK & Zalo UI
import { getSystemInfo } from "zmp-sdk";
import {
  AnimationRoutes,
  App,
  Route,
  SnackbarProvider,
  ZMPRouter,
} from "zmp-ui";

// ** Toast Notifies
import { Bounce, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ** Sliders
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

// ** Components
import About from "../pages/about/About";
import AccountUpdate from "../pages/account-update/AccountUpdate";
import Account from "../pages/account/Account";
import Cart from "../pages/cart/Cart";
import Contact from "../pages/contact/Contact";
import NotFound from "../pages/error/NotFound";
import Home from "../pages/home/Home";
import Login from "../pages/login/Login";
import ProductDetail from "../pages/product-detail/ProductDetail";
import Register from "../pages/register/Register";
import Setting from "../pages/setting/Setting";
import Footer from "./footer/Footer";
import Header from "./header/Header";
import Scroll from "./scroll/Scroll";

const Layout = () => {
  return (
    <App theme={getSystemInfo().zaloTheme}>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
      <SnackbarProvider>
        <ZMPRouter>
          <Header />
          <Scroll />
          <AnimationRoutes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/about" element={<About />}></Route>
            <Route path="/products/:id" element={<ProductDetail />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
            <Route path="/cart" element={<Cart />}></Route>
            <Route path="/account" element={<Account />}></Route>
            <Route path="/account-update" element={<AccountUpdate />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/setting" element={<Setting />}></Route>
            <Route path="*" element={<NotFound />}></Route>
          </AnimationRoutes>
          <Footer />
        </ZMPRouter>
      </SnackbarProvider>
    </App>
  );
};
export default Layout;
