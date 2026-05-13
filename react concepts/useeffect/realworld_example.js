// REAL WORLD — fetch data on mount & re-fetch when userId changes

function fakeAPI(userId) {
    const users = {
      1: { name: "Ravi",  role: "Developer" },
      2: { name: "Priya", role: "Designer"  },
      3: { name: "Arjun", role: "Manager"   }
    };
    return users[userId] || null;
  }
  
  function UserProfile(userId) {
    let loading = true;
    let user = null;
    let cancelled = false;  // for cleanup
  
    // useEffect with [userId] — runs on mount AND when userId changes
    function fetchUser() {
      loading = true;
      cancelled = false;
      console.log("Fetching user", userId, "...");
  
      const data = fakeAPI(userId);
  
      if (!cancelled) {  // only update if component still mounted
        user = data;
        loading = false;
        console.log("Got user:", JSON.stringify(user));
      }
    }
  
    // Cleanup — cancels the request if userId changes fast
    function cleanup() {
      cancelled = true;
      console.log("Cleanup: cancelled request for userId", userId);
    }
  
    fetchUser();
    return cleanup;
  }
  
  console.log("=== Mounting with userId=1 ===");
  const clean1 = UserProfile(1);
  
  console.log("\n=== userId changed to 2 ===");
  clean1();            // cleanup previous
  const clean2 = UserProfile(2);
  
  console.log("\n=== userId changed to 3 ===");
  clean2();
  const clean3 = UserProfile(3);
  
  console.log("\n=== Component unmounts ===");
  clean3();