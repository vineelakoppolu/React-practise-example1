function Profile() {
  const name="Vineela";
  const shoot = () =>{
    alert("Followed")
  }
  const role = "Frontend Developer";
  const changerole = () => (alert("Role Changed"))


  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <img
        src="public\images\girl.png"
        alt="profile"
        style={{ borderRadius: "50%", width: "150px", height: "150px" }}
      />
      
      <h1 style={{ color: "blue" }}>{name}</h1>
      {/* <h2>vineela</h2> */}
      
      <p style={{ fontSize: "18px" }}>
        {role}
      </p>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <button
          style={{
            width: "150px",
            height: "35px",
            padding: "2px",
            margin: "20px 0",
            cursor: "pointer",
            backgroundColor: "lightblue",
            border: "none"
          }}
          onClick={shoot}
        >
          Follow
        </button>
        <button
          style={{
            width: "150px",
            height: "35px",
            padding: "2px",
            cursor: "pointer",
            backgroundColor: "lightgreen",
            border: "none"
          }}
          onClick={changerole}
        >
          Role Changed
        </button>
      </div>
      </div>
  );
}

export default Profile;