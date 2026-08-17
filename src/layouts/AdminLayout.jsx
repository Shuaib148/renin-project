import { Outlet, Link } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <aside className="fixed left-0 top-0 h-full w-64 bg-neutral-800 text-white p-6">
        <h2 className="text-xl font-bold mb-8">Admin Panel</h2>
        <nav>
          <Link to="/admin" className="block py-2 hover:text-primary-300">Dashboard</Link>
          <Link to="/admin/products" className="block py-2 hover:text-primary-300">Products</Link>
          <Link to="/admin/orders" className="block py-2 hover:text-primary-300">Orders</Link>
          <Link to="/admin/bookings" className="block py-2 hover:text-primary-300">Bookings</Link>
          <Link to="/admin/customers" className="block py-2 hover:text-primary-300">Customers</Link>
          <Link to="/admin/coupons" className="block py-2 hover:text-primary-300">Coupons</Link>
        </nav>
      </aside>
      <div className="ml-64 p-8">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
