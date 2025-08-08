const clock = document.querySelector('#clock');
setInterval(function(){
    let date = new Date();
    clock.innerHTML = date.toLocaleTimeString();
},1000)

document.addEventListener('DOMContentLoaded',function(){
    const logout = document.getElementById('logout');
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if(user){
        logout.onclick = function(){
            localStorage.removeItem('currentUser')

        }
    }
})
