const bigContainerDiv = document.querySelector(".flex-container");


let rowAmount = 4;
let columnAmount = 4;


/**
 Create grid with for loops
 */


function createGrid(rowAmount, columnAmount) {

    for (let i =0; i < rowAmount; i++) {
    
        let divName = 'row' + (i+1).toString();

        let row = document.createElement('div');
        row.id = divName;
        row.classList.add('row');


        for (let j = 0; j< columnAmount; j++) {

            let columnDivName = 'block' + (i+1).toString();
        
            let block = document.createElement('div');
            block.id = columnDivName;
            block.classList.add('block');

            row.appendChild(block);

            block.addEventListener('mouseout', () => {
                block.style.backgroundColor = 'black';
        })
        
    }


    bigContainerDiv.appendChild(row);
}

    
}


const createGridButton = document.querySelector('#grid-button');
createGridButton.addEventListener('click', () => {
    let gridDialog = document.querySelector('#grid-dialog');
    gridDialog.showModal();
})



