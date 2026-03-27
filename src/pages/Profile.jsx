export default function Profile() {
  return (
    <div className="mobile-container profile-page">

      {/* HEADER */}
      <div className="profile-header">
        <h3>Account Settings</h3>
      </div>

      {/* USER INFO */}
      <div className="profile-info">
        <div className="profile-img-wrapper">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
          />
          <div className="camera-icon">📷</div>
        </div>

        <div className="profile-text">
          <h4>Marry Doe</h4>
          <p>Marry@gmail.com</p>
        </div>
      </div>

      {/* DESCRIPTION */}
      <p className="profile-desc">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>

      {/* DOTTED LINE */}
      <div className="divider"></div>

    </div>
  );
}