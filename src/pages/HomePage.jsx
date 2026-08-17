const HomePage = () => {
  return (
    <div className="container-custom section-spacing">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-display font-bold text-gradient mb-4">
          Welcome to Rinen Corporation
        </h1>
        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
          Direct manufacturers of premium linens. Luxury bedsheets, soft bath linens, 
          and cozy duvets for hotels, hospitals, and homes.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="card p-8 text-center card-hover">
          <h3 className="text-2xl font-semibold mb-4">Premium Quality</h3>
          <p className="text-neutral-600">Made in India with the finest materials</p>
        </div>
        <div className="card p-8 text-center card-hover">
          <h3 className="text-2xl font-semibold mb-4">Direct Factory Prices</h3>
          <p className="text-neutral-600">No middlemen, just quality and value</p>
        </div>
        <div className="card p-8 text-center card-hover">
          <h3 className="text-2xl font-semibold mb-4">Trusted Service</h3>
          <p className="text-neutral-600">Serving since 2019 with excellence</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
