import { useEffect } from "react";
import { enableVisualEditing } from "@sanity/visual-editing";
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import ScrollToTop from "@/components/ScrollToTop";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Offerings from "@/pages/Offerings";
import Shop from "@/pages/Shop";
import Cart from "@/pages/Cart";
import MoonMasterclass from "@/pages/MoonMasterclass";
import Contact from "@/pages/Contact";
import NatalChart from "@/pages/NatalChart";
import { SanityThemeSync } from "@/components/SanityThemeSync";
import NotFound from "@/pages/not-found";

function App() {
  useEffect(() => {
    const disable = enableVisualEditing();
    return () => {
      if (typeof disable === "function") {
        disable();
      }
    };
  }, []);

  return (
    <TooltipProvider>
      <SanityThemeSync />
      <ScrollToTop />
      <Toaster />
      <Layout>

        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/offerings" component={Offerings} />
          <Route path="/shop" component={Shop} />
          <Route path="/cart" component={Cart} />
          <Route path="/moon-masterclass" component={MoonMasterclass} />
          <Route path="/natal-chart" component={NatalChart} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </Layout>
    </TooltipProvider>
  );
}

export default App;
