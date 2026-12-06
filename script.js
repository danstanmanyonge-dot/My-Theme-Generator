//My color theme generator 🪄🖍️🌈
/*===DOM Content loaded to prevent JavaScript null before html has been loaded*/

document.addEventListener("DOMContentLoaded", () =>{

  //Background color toggle
  const bgToggleBtn = document.getElementById("bg-switch");
  const header = document.querySelector("header");
  let isbgToggled = true;
  bgToggleBtn.addEventListener("click", () =>{
    if(isbgToggled === true){
      document.documentElement.style.setProperty("--bg", "#f3f2fa");
      document.documentElement.style.setProperty("--card-bg", "#ffffff");
      document.documentElement.style.setProperty("--foreground", "#000000");
      bgToggleBtn.textContent = "Light";
    }else{
      document.documentElement.style.setProperty("--bg", "#000000");
      document.documentElement.style.setProperty("--foreground", "#ffffff");
      document.documentElement.style.setProperty("--card-bg", "#323232");
      bgToggleBtn.textContent = "Dark";
    }
    isbgToggled = !isbgToggled;
  });



  
});