const Placeholder = ({ title }) => (
  <div className="container-custom section-spacing">
    <div className="max-w-md mx-auto card p-8">
      <h1 className="text-3xl font-display font-bold mb-4 text-center">{title}</h1>
      <p className="text-neutral-600 text-center">Form coming soon...</p>
    </div>
  </div>
);
export default () => <Placeholder title="Forgot Password" />;
