function ProfileCard({ name, age, bio }) {
  return (
    <div className="profile-card">
      <h2 className="profile-name">{name}</h2>
      <p className="profile-age">Age: {age}</p>
      <p className="profile-bio">{bio}</p>
    </div>
  );
}

export default ProfileCard;
