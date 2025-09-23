import React from 'react';
import Header from './Header';
import Footer from './Footer';
interface LayoutProps {
  children: React.ReactNode;
  cartItemsCount?: number;
}
const Layout = ({
  children,
  cartItemsCount = 0
}: LayoutProps) => {
  return <div className="flex flex-col min-h-screen">
      <Header cartItemsCount={cartItemsCount} />
      <main className="flex-grow pt-20">{children}</main>
      <Footer />
    </div>;
};
export default Layout;