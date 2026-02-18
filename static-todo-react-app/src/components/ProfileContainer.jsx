import ProfileCard from "./ProfileCard";

function ProfileContainer() {
  const profiles = [
    {
      id: 1,
      name: "Kimi",
      age: 33,
      bio:
        "IT Product Admin Lead by day, LaunchCode student by night. Enjoys React, spamming the class Zoom chat, and introducing her cat Mia to anyone who will listen.",
    },
    {
      id: 2,
      name: "Lindsay",
      age: 21,
      bio:
        "Kimi's Launchcode BFF. Has definitely admitted to being a PM in her past life. Total baddie with good music taste. Age entirely falsified to avoid side-eye.",
    },
    {
      id: 3,
      name: "Cartee",
      age: 55,
      bio:
        "Kimi's day-job colleague and close friend. Fan of tolerance, folk music, Jira, and a really good wine.",
    },
  ];

  return (
    <div className="profile-container">
      {profiles.map(({ id, ...profile }) => ( // Keeps ids out of props/only passes necessary items.
        <ProfileCard key={id} {...profile} />
        ))}
    </div>
  );
}

export default ProfileContainer;
