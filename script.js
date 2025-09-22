var parentEle = document.querySelector('#parent')
var btn1 = document.querySelector('#btn')
var iconEle = document.querySelector('#icon')

btn1.addEventListener('click',()=>{
    if(btn1.innerHTML === "ON"){
        parentEle.classList.remove('light-off')
        parentEle.classList.add('light-on')
        btn1.innerHTML = "OFF"
        iconEle.classList.remove('fa-regular')
        iconEle.classList.add('fa-solid') 
    }
    else{
        parentEle.classList.remove('light-on')
        parentEle.classList.add('light-off')
        btn1.innerHTML = "ON"
        iconEle.classList.remove('fa-solid')
        iconEle.classList.add('fa-regular')
    }
})