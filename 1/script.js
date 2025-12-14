let g=document.getElementById("g"),p=[];
function upload(){
    [...document.getElementById("up").files].forEach(f=>{
        let r=new FileReader();
        r.onload=e=>{
            p.push({
                src:e.target.result,
                title:"Untitled",
                album:"General"
            });
            display()
        };
        r.readAsDataURL(f);
    });
}
function display(){
g.innerHTML=p.map((ph,i)=>
    `<div class="photo-card">
        <img src="${ph.src}">
            <div class="photo-info">
                <input value="${ph.title}" onchange="p[${i}].title=this.value">
                <input value="${ph.album}" onchange="p[${i}].album=this.value">
                <button class="delete-btn" onclick="p.splice(${i},1);display()">Delete</button>
            </div>
    </div>`).join('');
}