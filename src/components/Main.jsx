const Main = () => (
  <main className="flex-grow-1 p-4 bg-light">
    <h2 className="mb-3">Welcome to my website</h2>

    <p className="text-secondary mb-4">This is my first React application</p>

    <div className="card shadow-sm rounded-3">
      <div className="card-body">
        <h3 className="card-title">My first React project</h3>

        <p className="card-text">
          This project is built with React, Vite and Bootstrap.
        </p>

        <button type="button" className="btn btn-primary">
          Click me
        </button>
      </div>
    </div>
  </main>
);

export default Main;
