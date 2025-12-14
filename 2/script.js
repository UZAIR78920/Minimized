let c=[],o=[];
function addC(){
    let n=document.getElementById("cn").value.trim(),
        e=document.getElementById("ce").value.trim();
    if(!n||!e)return alert("Please enter customer details.");
    c.push({id:Date.now(),name:n,email:e});
    document.getElementById("cn").value="";
    document.getElementById("ce").value="";
    updC();updCS();
}
function addO(){
    let cid=document.getElementById("cs").value,
        t=document.getElementById("bt").value.trim(),
        q=document.getElementById("bq").value;
    if(!cid||!t||q<=0)return alert("Please fill in all order details.");
    o.push({id:Date.now(),customerId:cid,bookTitle:t,qty:q});
    document.getElementById("bt").value="";
    document.getElementById("bq").value="";
    updO();
}
function updC(){
    document.getElementById("cl").innerHTML=c.map(x=>
        `<li>${x.name} (${x.email})<button class="delete-btn" onclick="delC(${x.id})">Delete</button></li>`
    ).join('');
}
function updO(){
    document.getElementById("ol").innerHTML=o.map(x=>{
        let cust=c.find(z=>z.id==x.customerId);
        return `<li>${x.bookTitle} (x${x.qty}) - for ${cust?cust.name:"Unknown"}<button class="delete-btn" onclick="delO(${x.id})">Delete</button></li>`;
    }).join('');
}
function updCS(){
    document.getElementById("cs").innerHTML="<option value=''>Select Customer</option>"+
        c.map(x=>`<option value="${x.id}">${x.name}</option>`).join('');
}
function delC(id){
    c=c.filter(x=>x.id!==id);
    o=o.filter(x=>x.customerId!=id);
    updC();updO();updCS();
}
function delO(id){
    o=o.filter(x=>x.id!==id);
    updO();
}