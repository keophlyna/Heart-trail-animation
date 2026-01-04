const bodyEL = document.
querySelector('body');
// create x and y variable (event.offset), then create span
// element to create whenever the mouse move, style the span to fit with the axis. after that append the child to the bodyEl variable.
bodyEL.addEventListener("mousemove", (event) => { 
    const Xpos = event.offsetX;
    const Ypos = event.offsetY;
    const spanEl = document.createElement("span");
    spanEl.style.left = Xpos + "px";
    spanEl.style.top = Ypos + "px";
    const size = Math.random()*100;
    spanEl.style.width = size + "px"; 
    spanEl.style.height = size + "px"; 
    bodyEL.appendChild(spanEl);
    setTimeout(() => { 
        spanEl.remove();},3000);
})
