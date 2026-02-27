let thrivingList =[];
let strugglingList =[];


let total = document.getElementById('total');
let thrivingCount = document.getElementById('thrivingCount');
let strugglingCount = document.getElementById('strugglingCount');

    // 3 ta button k dorte hobe - all, thriving, struggling
const allFilterBtn = document.getElementById("all-filter-btn");
const thrivingFilterBtn = document.getElementById("thriving-filter-btn");
const strugglingFilterBtn = document.getElementById("struggling-filter-btn");

const allCardSection = document.getElementById('allCard');
const filterSection = document.getElementById("filtered-section")

const mainContainer = document.querySelector('main');

function calculateCounts() {
    total.innerText = allCardSection.children.length;
    thrivingCount.innerText = thrivingList.length;
    strugglingCount.innerText = strugglingList.length;
}
calculateCounts(); // it will show the total count when the page loads

function toggleStyle(id){
    // adding gray bg for all btn
    allFilterBtn.classList.remove("bg-black", "text-white");
    thrivingFilterBtn.classList.remove("bg-black", "text-white");
    strugglingFilterBtn.classList.remove("bg-black", "text-white");

    // if any button has black then remove 

    allFilterBtn.classList.add("bg-gray-300", "text-black");
    thrivingFilterBtn.classList.add("bg-gray-300", "text-black");
    strugglingFilterBtn.classList.add("bg-gray-300", "text-black");

    console.log(id);

    const selected = document.getElementById(id);
    console.log(selected);
    
    //adding black bg for current button 
    selected.classList.remove("bg-gray-300", "text-black");
    selected.classList.add("bg-black", "text-white");

}

mainContainer.addEventListener('click',function(event){
    console.log(event.target.classList.contains('thriving-btn'))
    if(event.target.classList.contains("thriving-btn")){
        // console.log(event.target);
    const parenNode = event.target.parentNode.parentNode;
    const plantName = parenNode.querySelector('.plantName').innerText;
    const light = parenNode.querySelector('.light').innerText;
    const water = parenNode.querySelector('.water').innerText;
    const status = parenNode.querySelector('.status').innerText;
    

    const cardInfo ={
        plantName,
        light,
        water,
        status
    }
    
    const plantExist = thrivingList.find(item => item.plantName == cardInfo.plantName)

    if (!plantExist){
        thrivingList.push(cardInfo);
    }
    renderThriving()
    }
})

function renderThriving (){
    filterSection.innerHTML = ''
    for (let thrive of thrivingList){
        console.log(thrive)
        let div = document.createElement('div');
        div.className = "flex justify-between border p-8"
        div.innerHTML = `
         <div>
                                <p class="plantName text-4xl">Plant Name 1</p>
                                <p class="latinName">Latin Name</p>
                            </div>

                            <div class="flex gap-2">
                                <p class="light bg-gray-200 px-5">Bright Indicate</p>
                                <p class="water bg-gray-200 px-5">Weekly</p>
                            </div>

                            <p class="status">Not Applicable</p>
                            <p>New leaf unfurling by the east window</p>

                            <div class="flex gap-5">
                                <button class="thriving-btn bg-green-200 px-4 py-2">Thrive</button>
                                <button class="struggling-btn bg-red-200 px-4 py-2 ">Struggle</button>
                            </div>
        `
    }
}

