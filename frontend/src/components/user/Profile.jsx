import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../api";
import "./profile.css";
import Navbar from "../Navbar";
import { UnderlineNav, Button } from "@primer/react";
import { BookIcon, RepoIcon, PencilIcon, TrashIcon } from "@primer/octicons-react";
import HeatMapProfile from "./HeatMap";
import { useAuth } from "../../authContext";

const Profile = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({ username: "username", email: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ username: "", email: "" });
  const { setCurrentUser } = useAuth();

  useEffect(() => {
    const fetchUserDetails = async () => {
      const userId = localStorage.getItem("userId");

      if (userId) {
        try {
          const response = await axios.get(
            `${API_BASE_URL}/userProfile/${userId}`
          );
          setUserDetails(response.data);
          setEditForm({ username: response.data.username, email: response.data.email });
        } catch (err) {
          console.error("Cannot fetch user details: ", err);
        }
      }
    };
    fetchUserDetails();
  }, []);

  const handleUpdateProfile = async () => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    try {
      await axios.put(`${API_BASE_URL}/updateProfile/${userId}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUserDetails(editForm);
      setIsEditing(false);
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  };

  const handleDeleteProfile = async () => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    if (window.confirm("Are you sure you want to delete your profile?")) {
      try {
        await axios.delete(`${API_BASE_URL}/deleteProfile/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        setCurrentUser(null);
        navigate("/auth");
      } catch (err) {
        console.error("Error deleting profile:", err);
      }
    }
  };

  return (
    <>
      <Navbar />
      <UnderlineNav aria-label="Repository">
        <UnderlineNav.Item
          aria-current="page"
          icon={BookIcon}
          sx={{
            backgroundColor: "transparent",
            color: "white",
            "&:hover": {
              textDecoration: "underline",
              color: "white",
            },
          }}
        >
          Overview
        </UnderlineNav.Item>

        <UnderlineNav.Item
          onClick={() => navigate("/repo")}
          icon={RepoIcon}
          sx={{
            backgroundColor: "transparent",
            color: "white",
            "&:hover": {
              textDecoration: "underline",
              color: "white",
            },
          }}
        >
          Starred Repositories
        </UnderlineNav.Item>
      </UnderlineNav>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("userId");
          setCurrentUser(null);

          window.location.href = "/auth";
        }}
        style={{ position: "fixed", bottom: "50px", right: "50px" }}
        id="logout"
      >
        Logout
      </button>

      <div className="profile-page-wrapper">
        <div className="user-profile-section">
          <div className="profile-image"></div>

          {isEditing ? (
            <div className="edit-profile-form">
              <input
                type="text"
                value={editForm.username}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                placeholder="Username"
                className="form-input"
              />
              <input
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                placeholder="Email"
                className="form-input"
              />
              <Button onClick={handleUpdateProfile} variant="primary">Save</Button>
              <Button onClick={() => setIsEditing(false)} variant="outline">Cancel</Button>
            </div>
          ) : (
            <>
              <div className="name">
                <h3>{userDetails.username}</h3>
                <Button onClick={() => setIsEditing(true)} variant="invisible" size="small">
                  <PencilIcon /> Edit Profile
                </Button>
              </div>

              <button className="follow-btn">Follow</button>

              <div className="follower">
                <p>10 Follower</p>
                <p>3 Following</p>
              </div>

              <Button onClick={handleDeleteProfile} variant="danger" size="small" className="delete-profile-btn">
                <TrashIcon /> Delete Profile
              </Button>
            </>
          )}
        </div>

        <div className="heat-map-section">
          <HeatMapProfile />
        </div>
      </div>
    </>
  );
};

export default Profile;