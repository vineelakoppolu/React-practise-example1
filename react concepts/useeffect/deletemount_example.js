// UNMOUNT — cleanup when component is removed

// In real React:
// useEffect(() => {
//   const timer = setInterval(() => {
//     console.log("tick...");
//   }, 1000);
//
//   return () => {          <-- THIS is the cleanup
//     clearInterval(timer); <-- runs on unmount
//     console.log("Timer cleared! Component gone.");
//   };
// }, []);

function TimerComponent() {
    let timerRunning = false;
    let intervalId = null;
    let ticks = 0;
  
    // ON MOUNT — start timer
    function mount() {
      timerRunning = true;
      console.log("Component mounted. Timer started!");
      // Simulate 3 ticks
      for(let i = 1; i <= 3; i++) {
        ticks++;
        console.log("tick", ticks, "...");
      }
    }
  
    // ON UNMOUNT — cleanup (return function in useEffect)
    function unmount() {
      timerRunning = false;
      console.log("\nComponent unmounting...");
      console.log("Cleanup: timer cleared!");
      console.log("If we forgot this, timer would keep running");
      console.log("even after user left — causing memory leaks!");
    }
  
    mount();
    unmount();
  }
  
  TimerComponent();