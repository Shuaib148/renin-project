const Placeholder = ({ title }) => (
  <div className="container-custom section-spacing">
    <h1 className="text-4xl font-display font-bold mb-4">{title}</h1>
    <p className="text-neutral-600">This page is under construction.</p>
  </div>
);
export default () => <Placeholder title="404 - Not Found" />;
