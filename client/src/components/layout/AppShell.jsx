import Sidebar from './Sidebar';
import Topbar from './Topbar';
import MobileNav from './MobileNav';

const AppShell = ({ children }) => (
  <div className="app-shell pb-20 lg:pb-8">
    <div className="mx-auto flex min-h-screen max-w-7xl">
      <Sidebar />
      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10">
        <Topbar />
        <div className="mt-6">{children}</div>
      </main>
    </div>
    <MobileNav />
  </div>
);

export default AppShell;
