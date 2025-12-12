var popbtn=document.getElementById(".pop-btn")
var hid=document.querySelector(".hid")
var popbox=document.querySelector(".popbox")
function show(){
    hid.style.display="block"
    popbox.style.display="block"
 
}
function del(){
    hid.style.display="none"
    popbox.style.display="none"

}
var bname=document.querySelector(".bname")
var aname=document.querySelector(".aname")
var pname=document.querySelector(".pname")
var addbtn=document.querySelector(".addbtn")
var container=document.querySelector(".container")
function add(){
    var div=document.createElement("div")
    div.setAttribute("class","seruda")
    div.innerHTML=`<h2>${bname.value}</h2>
            <h4>${aname.value}</h4>
            <p>${pname.value}</p>
            <button class="btn" onclick="erase(event)">delete</button>`
    container.append(div)
    hid.style.display="none"
    popbox.style.display="none"

}
function erase(event){
    event.target.parentElement.remove()

}