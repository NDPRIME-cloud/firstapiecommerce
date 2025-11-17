import { useState, useEffect } from "react";
import axios from "axios";
import { NavLink, Link } from "react-router-dom";
import { useParams, useNavigate } from "react-router-dom";
import Welcome from "./Welcome";
const SinglePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [Singleproduct, SetSingleProduct] = useState(null);

  const Handelnext = () => {
    const nextId = parseInt(id) + 1;
    navigate(`/products/${nextId}`);
  };
  const Handleprev = () => {
    const prevId = parseInt(id) - 1;
    navigate(`/products/${prevId}`);
  };

  const Post = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      console.log(res);

      if (res.status !== 200) {
        throw new Error("Check internet connection. ");
      }
      SetSingleProduct(res.data);
    } catch (error) {
      if (error) {
        setError("lodad failed. Try again.");
      }
      console.log(error);
    }
  };
  useEffect(() => {
    Post();
  }, [id]);

  return (
    <div>
      {error && <p>{error}</p>}

      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "active" : "inactive")}
      >
        Home
      </NavLink>

      {Singleproduct ? (
        <div className="product-container">
          <div className="stock-holder"> <p></p>
                    <p className="inStock">{Singleproduct?.availabilityStatus}</p>

          </div>
          <img src={Singleproduct?.thumbnail} alt="" />
          <p>
            <strong> Title:</strong> <br />
            {Singleproduct?.title}
          </p>
          <p>
            <strong> Description:</strong> <br />
            {Singleproduct?.description}
          </p>

          <p> Height: {Singleproduct?.dimensions?.height} </p>
          <p> Price: ${Singleproduct?.price}</p>

          <div>
            <p>
              Reviews:{" "}
              {Singleproduct?.reviews?.[1]?.reviewerName || "NO reviewer"} :
              "{Singleproduct?.reviews?.[1]?.comment || "No comments Yet."} "
            </p>
            <p>
              Rating:
              {Array.from(
                { length: Singleproduct.reviews?.[1]?.rating || 0 },
                (_, i) => (
                  <span key={i} style={{ color: "gold" }}>
                    ⭐
                  </span>
                )
              )}
              {Array.from(
                { length: 5 - (Singleproduct?.reviews?.[1]?.rating ?? 0) },
                (_, i) => (
                  <span key={i} style={{ color: "#ccc" }}>
                    
                  </span>
                )
              )}
            </p>
          </div>
        </div>
      ) : (
        <div>
          <p>Loading Product, Please Wait....</p>
        </div>
      )}
      {Singleproduct && (
        <div>
          <button onClick={Handleprev}>Prev</button>
          <button onClick={Handelnext}>Next</button>
        </div>
      )}
    </div>
  );
};

export default SinglePost;
