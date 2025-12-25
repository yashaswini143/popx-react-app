import BottomNav from "../components/BottomNav";
const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Marry Doe",
    email: "marry@gmail.com",
  };

  return (
    <div className="profile">
      <h1>Account Settings</h1>

      <div className="profile-card">
        <img
          src="https://i.pravatar.cc/150?img=47"
          alt="profile"
          className="profile-img"
        />

        <div className="profile-info">
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      </div>

      <p className="profile-desc">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
        Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
        Erat, Sed Diam
      </p>

      <BottomNav step={4} />
    </div>
  );
};

export default Profile;
