
// const btn = document.getElementById("btn");
// const info = document.getElementById("info");

// btn.addEventListener("click", function(e) {
//   info.textContent = `You clicked on: ${e.target.tagName}, Event type: ${e.type}`;
// });
let btn = document.getElementById("btn" );
let p = document.getElementById("p");
        btn.addEventListener("click",function(Event){
            p.textContent = `Clicked: ${Event.target.tagName}, Even type: ${Event.type}`;
        });
   
