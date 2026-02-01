import "../css/NotFound.css";

const NotFound = () => {
  return (
    <div className="city-not-found">
      <img
        src="../../not-found.png"
        alt="City not found"
        loading="lazy"
      />
      <h2>City not found</h2>
      <p>Please check the spelling or try another city.</p>
    </div>
  );
};

export default NotFound;
