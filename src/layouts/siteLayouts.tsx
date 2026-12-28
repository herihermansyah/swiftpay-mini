import React from "react";
import Header from "./header";
import Footer from "./footer";

const SiteLayouts = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="container mx-auto flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 px-2">
        <Header />
      </header>
      <main className="grow mt-5 px-2">{children}</main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default SiteLayouts;
