import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header will go here */}
      <header className="bg-primary-500 text-white py-4">
        <div className="container-custom">
          <h1 className="text-2xl font-display font-bold">Rinen Corporation</h1>
          <p className="text-sm">Comfort in Every Thread</p>
        </div>
      </header>

      {/* Main content */}
      <main className="min-h-[calc(100vh-200px)]">
        <Outlet />
      </main>

      {/* Footer will go here */}
      <footer className="bg-neutral-100 py-8 mt-16">
        <div className="container-custom text-center text-neutral-600">
          <p>&copy; 2024 Rinen Corporation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
