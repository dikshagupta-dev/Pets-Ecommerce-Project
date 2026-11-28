import React from "react";

import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from "./component/Header";
import Footer from "./component/Footer";
import About from "./pages/About";
import Index from "./pages/Index";
import Service from "./pages/Service";
import Service_details from "./pages/Service_details";
import Product_detail from "./pages/Product_detail";
import Product from "./pages/Product";
import Blog from "./pages/Blog";
import Blog_details from "./pages/Blog_details";
import Contect_us from "./pages/Contect_us";
import Login from "./pages/Login";
import Sign_up from "./pages/Sign_up";
import Term_condition from "./pages/Term_condition";
import Privacy from "./pages/Privacy";
import Faq from "./pages/Faq";
import Dog_food from "./pages/Dog_food";
import Test from "./pages/Test";





function App() {
  return (
    
    <Router>

    <Header/>
      <Switch>
        {/* Define your routes here */}
        
        <Route path="/about" component={About} />
      
        <Route path="/service" component={Service} />
        <Route path="/service-details" component={Service_details} />
        
        <Route path="/index" component={Index} />
        <Route path="/product" component={Product} />
        <Route path="/product-detail" component={Product_detail} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog-details" component={Blog_details} />
        <Route path="/contect-us" component={Contect_us} />
        <Route path="/login" component={Login} />
        <Route path="/sign-up" component={Sign_up} />
        <Route path="/term-condition" component={Term_condition} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/faq" component={Faq} />
        <Route path="/dog-food" component={Dog_food} />
        <Route path="/test" component={Test} />
       
        
        

      </Switch>
      <Footer/>

    </Router>
    
  );
}

export default App;

