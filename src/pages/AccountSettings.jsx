import { useNavigate } from "react-router-dom";

function AccountSettings() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const name = user?.name || "Marry Doe";
  const email = user?.email || "Marry@Gmail.Com";

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const localAvatar1x = "/Ellipse 114.png";
  const localAvatar2x = "/Ellipse 114@2x.png";

  return (
    <div className="account-page">
      <div className="account-header">Account Settings</div>

      <div className="account-card">
        <div className="profile-row">
          <div className="avatar">
            <img
              src={localAvatar1x}
              srcSet={`${localAvatar1x} 1x, ${localAvatar2x} 2x`}
              alt="avatar"
            />
            <span className="camera-badge">
              <img src="/Group 1585.svg" alt="camera" />
            </span>
          </div>

          <div className="account-info">
            <div className="account-name">{name}</div>
            <div className="account-email">{email}</div>
          </div>

        </div>

        <p className="account-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor
          Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <div className="dashed-divider" />

        <div className="account-empty" />

        <div className="dashed-divider" />

      </div>
    </div>
  );
}

export default AccountSettings;
