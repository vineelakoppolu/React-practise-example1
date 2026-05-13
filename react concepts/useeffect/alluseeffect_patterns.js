// ALL useEffect patterns in one place
// (simulated without real React)

function showAllPatterns() {

    // PATTERN 1 — Mount only (empty [])
    function mountOnly() {
      console.log("PATTERN 1 — Mount only []");
      console.log("  Runs once. Fetch user data, connect websocket.");
    }
  
    // PATTERN 2 — Update when dependency changes
    function onDependencyChange(count) {
      console.log("PATTERN 2 — Update [count]");
      console.log("  count changed to:", count);
      console.log("  Update document title or fetch new data.");
    }
  
    // PATTERN 3 — Cleanup on unmount
    function withCleanup() {
      console.log("PATTERN 3 — With cleanup");
      console.log("  Timer started on mount.");
      return function cleanup() {
        console.log("  CLEANUP ran: timer cleared on unmount!");
      };
    }
  
    // PATTERN 4 — Runs after every render (no array)
    function everyRender() {
      console.log("PATTERN 4 — Every render (no array)");
      console.log("  Runs each time. Use sparingly!");
    }
  
    // --- Simulating lifecycle ---
    console.log("=== Component Mounts ===");
    mountOnly();
    const cleanup = withCleanup();
    everyRender();
  
    console.log("\n=== State Updates ===");
    onDependencyChange(1);
    everyRender();
    onDependencyChange(2);
    everyRender();
  
    console.log("\n=== Component Unmounts ===");
    cleanup();
  }
  
  showAllPatterns();