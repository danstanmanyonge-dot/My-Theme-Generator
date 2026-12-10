//My color theme generator 🪄🖍️🌈
/*===DOM Content loaded to prevent JavaScript null before html has been loaded*/

document.addEventListener("DOMContentLoaded", () =>{
  
  //Background color toggle
  let bgToggleBtn = document.getElementById("bg-switch");
  //trial
  let copyThemeBtn = document.getElementById("copy-color-themes");//Copy color themes assistant button.
  let exportIndicatorBtn = document.querySelector(".export");//Export indicator either Tailwind,CSS or JSON.
  let fixToAABtn = document.getElementById("one");
  let brand = document.querySelector(".variant");
  const header = document.querySelector("header");
  let isbgToggled = true;

  
  bgToggleBtn.addEventListener("click", () =>{
    if(isbgToggled === true){
      document.documentElement.style.setProperty("--bg", "#f3f2fa");
      document.documentElement.style.setProperty("--card-bg", "#ffffff");
      document.documentElement.style.setProperty("--foreground", "#000000");
      header.style.backgroundColor = "rgba(255,255,255,0.9)";
      bgToggleBtn.textContent = "Dark";
    }else{
      document.documentElement.style.setProperty("--bg", "#000000");
      document.documentElement.style.setProperty("--foreground", "#ffffff");
      document.documentElement.style.setProperty("--card-bg", "#323232");
      bgToggleBtn.textContent = "Light";
      header.style.backgroundColor = "rgba(0,0,0,0.9)";
    }
    isbgToggled = !isbgToggled;
  });

  //large Color Swatch

  const random = document.querySelector(".color-switch");
  let largeColorWindow = document.getElementById("large-swatch");
  let colorInput  = document.querySelector(".color-input"); //Color input just beside swatch to indicate Swatch value.
  
  //One function to do work of many - apply color everywhere
  function applyColor(color) {
    largeColorWindow.value = color;
    colorInput.value = color;
    bgToggleBtn.style.backgroundColor = color;
    exportIndicatorBtn.style.background = color;
    copyThemeBtn.style.background = color;
    fixToAABtn.style.background = color;
    brand.style.background = color;
  }

  function colorGenerator(){
   let letters = "0123456789ABCDEF"; //We use all these since hex uses [0-9] digits and [a-f] letters.
   let hex = "#"; //We will later assign values to this.
    
     for(let i = 0; i < 6; i++){
       //Looping characters to maximum of not more than 6 characters.
       hex += letters[Math.floor(Math.random() * 16)];
     }
    
    applyColor(hex);
    return hex;
  };
 random.addEventListener("click", colorGenerator);//Random button we are listenung to.

 

//Small Color Swatches
const subWindows = document.querySelector(".sub-windows");
const presets = ["#1fff23","#1fa6ff","#d21fff","#ff1f84", "#ff8f1f","#fbff1f"];
presets.forEach(colorPletes => {
  const btn = document.createElement("button");
  btn.className = "small-window";
  btn.style.backgroundColor = colorPletes;
  btn.value = colorPletes;
  btn.addEventListener("click", ()=>{
    applyColor(colorPletes);
  });
 subWindows.appendChild(btn);
});

 //Color input to change and alter the system color instantly.
  function changeToggleBtnBackground(){
    applyColor(largeColorWindow.value);
  }

  largeColorWindow.addEventListener("input", changeToggleBtnBackground);

  //Color input for color placement
  colorInput.addEventListener("input", () =>{
    applyColor(colorInput.value);
  });

  //button color going head to head with selected color.
  applyColor(largeColorWindow.value);

  
//Readable text validation
  const textWindow = document.querySelector(".text-window");//Text hex color swatch.
  const backgroundPaint = document.getElementById("background-paint");//Background color swatch.
  const textHex = document.getElementById("text-hex");//Text hex code input.
  const backgroundHex = document.getElementById("background-hex");//Background hex Code input.
  let writingPad = document.querySelector(".lab-window");//Demo view of selected colors.
  const headings = document.querySelector(".headings");//Headings color view.
  const paragraphs = document.querySelector(".paragraphs");//Text or paragraphs color view.

  //Demo view
  writingPad.style.backgroundColor = backgroundPaint.value;
  headings.style.color = textWindow.value;
  paragraphs.style.color = textWindow.value;

  //Text & Background color swatches;
  
  //One function to sync text and background - both ways
  const syncTextAndBackground = () =>{
    //If hex inputs changed, update swatches
    textWindow.value = textHex.value;
    backgroundPaint.value = backgroundHex.value;
    //Update demo view
    headings.style.color = textWindow.value;
    paragraphs.style.color = textWindow.value;
    writingPad.style.background = backgroundPaint.value;
  };

  const syncSwatchesToHex = () => {
    textHex.value = textWindow.value;
    backgroundHex.value = backgroundPaint.value;
    headings.style.color = textWindow.value;
    paragraphs.style.color = textWindow.value;
    writingPad.style.background = backgroundPaint.value;
  };

  textHex.addEventListener("input", syncTextAndBackground);
  backgroundHex.addEventListener("input", syncTextAndBackground);

  //Dynamic color switcher
  textWindow.addEventListener("input", syncSwatchesToHex);
  backgroundPaint.addEventListener("input", syncSwatchesToHex);






  
  
});
