function initBadge() {
    console.log("1️⃣ Start");
  
    fetch("https://jsdemo-3f387-default-rtdb.europe-west1.firebasedatabase.app/notifications/new.json")
      .then(response => {
        console.log("2️⃣ Got response (not data yet):", response);
  
        const jsonPromise = response.json();
        console.log("3️⃣ After calling response.json():", jsonPromise);
  
        return jsonPromise;
      })
      .then(data => {
        console.log("4️⃣ Final data received:", data);
  
        const span = document.querySelector("span");
        span.innerText = data;
      });
  
    console.log("5️⃣ End (this runs before data comes)");
  }

  initBadge();