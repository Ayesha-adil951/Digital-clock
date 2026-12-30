let hours = new Date().getHours();
let mins = new Date().getMinutes();
let secs = new Date().getSeconds();
setInterval(()=>{
    document.getElementById('clock').textContent = hours + ":" + mins + ":" + secs;
}, 1000);