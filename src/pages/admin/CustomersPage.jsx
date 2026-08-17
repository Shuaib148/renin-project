const Placeholder = ({ title }) => (
  <div>
    <h1 className="text-3xl font-display font-bold mb-6">{title}</h1>
    <div className="card p-6">
      <p className="text-neutral-600">Admin page under construction.</p>
    </div>
  </div>
);
export default () => <Placeholder title="Manage Customers" />;
