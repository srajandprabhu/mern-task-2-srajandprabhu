import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css"; // ✅ Import CSS file

export default function Home() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    fetch("http://localhost:3000/auth", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          navigate("/");
          return;
        }

        const data = await res.json();
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => {
        navigate("/");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (loading) return <h2 className="loading-text">Checking authentication...</h2>;

  return (
    <div className="home-container">
      <h1>Home Page</h1>
      <p>Welcome {user?.username}</p>
      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
