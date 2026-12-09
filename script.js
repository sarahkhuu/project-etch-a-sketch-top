const bigContainerDiv = document.querySelector(".container");


for (let i =0; i < 16; i++) {
    
    let divName = 'block' + (i+1).toString();

    let block = document.createElement('div');
    block.id = divName;
    block.classList.add('block');

    bigContainerDiv.appendChild(block);
}



