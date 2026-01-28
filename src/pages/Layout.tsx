import { Outlet } from '@tanstack/react-router';
import { Header } from '../components/Header';

const Layout = () => {
  return (
    <>
      <Header />
      <main className="pt-16 pb-6 container flex-1 flex flex-col">{<Outlet />}</main>
    </>
  );
};

export default Layout;
