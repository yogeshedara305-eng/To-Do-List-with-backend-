const btn = document.querySelector(".btn");
btn.addEventListener("click", async () => {
    const texts = document.querySelector(".texts");

    if (texts.value.trim() === "") return;
    const response = await fetch("/storedata", {
        method:"POST",
        headers:{
            "content-type":"application/json",
        },
        body:JSON.stringify({
                text:texts.value,
                message:"data send"
            })
        }
    )

     display(texts.value);

    texts.value = "";
});
async function display() {
    const data=await fetch("/getdata")
    const res=await data.json()
    const arr=Object.values(res)
    getmessages(arr)
    
}
    
document.querySelector(".content").addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {

        e.target.parentElement.parentElement.remove();

    }

    if (e.target.classList.contains("edit")) {

        const text = e.target.parentElement
            .querySelector(".textss").textContent;

        document.querySelector(".texts").value = text;

        e.target.parentElement.parentElement.remove();

    }

});
display()
function getmessages(arr){
    arr.forEach((data)=>{
        const newpara = document.createElement("div");
        newpara.className = "para";

        newpara.innerHTML = `
            <div class="innerclass">
                <p class="textss">${data.message}</p>
                <button class="delete">Delete</button>
                <button class="edit">Edit</button>
            </div>
        `;

        const content = document.querySelector(".content");

        content.appendChild(newpara);
})
}
