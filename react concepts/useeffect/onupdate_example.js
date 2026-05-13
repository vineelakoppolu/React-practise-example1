// UPDATE — runs when a dependency value changes

// In real React:
// useEffect(() => {
//   console.log("count changed to:", count);
//   document.title = "Count: " + count;
// }, [count]);  <-- runs every time 'count' changes

function Counter() {
    let count = 0;
  
    // Simulating setState + useEffect
    function setCount(newVal) {
      count = newVal;
      onCountChange(count);
    }
  
    // This runs whenever count changes (like useEffect with [count])
    function onCountChange(value) {
      console.log("Update! count is now:", value);
      // In React you might: update document title,
      // fetch new data, save to localStorage, etc.
      if (value === 3) {
        console.log("Count reached 3! Showing special message.");
      }
    }
  
    console.log("=== Component mounted, count =", count);
    setCount(1);
    setCount(2);
    setCount(3);
    setCount(4);
  }
  
  Counter();