// MOUNT — runs once when component appears

// Simulating what happens in React:
// useEffect(() => {
//   console.log("Component mounted!");
//   fetchUserData();
// }, []);   <-- empty [] means "only on mount"

function UserProfile() {
    let userData = null;
  
    // This runs on MOUNT (once)
    function componentDidMount() {
      console.log("Component mounted on screen!");
      console.log("Now fetching user data from API...");
  
      // Simulate API call
      userData = { name: "Ravi", city: "Ongole", role: "Developer" };
      console.log("Data received:", JSON.stringify(userData));
      console.log("Screen updated with user data!");
    }
  
    componentDidMount();
  }
  
  UserProfile();
  console.log("\nKey point: mount runs ONCE — not again unless");
  console.log("the component is removed and added back.");