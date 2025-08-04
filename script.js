

document.body.addEventListener("click", (event) =>{
    const circle = document.createElement("div");
    const x = event.clientX;
    const y = event.clientY;
    document.body.appendChild(circle);
    circle.id = "circle";
    circle.style.left = `${x-25}px`;
    circle.style.top = `${y-25}px`;
    const colors = ['red','yellow','green','lightgreen','pink','orange','wheat','aqua'];
    const text = ["🥱", "😡", "🥸", "👽" , "🤤","😊","😴","🫠","😎","😍"]
    circle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    circle.innerHTML = text[Math.floor(Math.random() * text.length)]

})
