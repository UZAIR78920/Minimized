let cart=[],tot=0;
function showL(){
    document.getElementById('ls').classList.toggle('hidden');
    document.getElementById('cs').classList.add('hidden');
}
function login(){
    let u=document.getElementById('u').value,
        p=document.getElementById('p').value;
    if(u==="user"&&p==="pass"){
        alert("Login Successful!");
        document.getElementById('ls').classList.add('hidden');
    }else{
        alert("Invalid Credentials!");
    }
    return false;
}
function add(item,price){
    cart.push({item,price});
    tot+=price;
    upd();
}
function upd(){
    document.getElementById('cc').innerText=cart.length;
    document.getElementById('cl').innerHTML=cart.map(c=>
        `<li>${c.item} - $${c.price}</li>`
    ).join('');
    document.getElementById('ct').innerText=tot;
}
function showC(){
    document.getElementById('cs').classList.toggle('hidden');
    document.getElementById('ls').classList.add('hidden');
}
function checkout(){
    alert("Checkout successful! Total: $"+tot);
    cart=[];
    tot=0;
    upd();
    showC();
}