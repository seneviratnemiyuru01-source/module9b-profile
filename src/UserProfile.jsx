function UserProfile() {
  const name = "Miyuru";
  const bio = "Computer Science student who enjoys coding and learning React enthusiastically.";

  return (
    <div
      style={{
        width: "320px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "15px",
        textAlign: "center",
        backgroundColor: "#f4f4f4",
        fontFamily: "Arial",
      }}
    >
      <img
        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300"
        alt="Profile"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />

      <h1>{name}</h1>

      <p>{bio}</p>
    </div>
  );
}

export default UserProfile;