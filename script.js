const bigContainerDiv = document.querySelector(".flex-container");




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

createGrid(4, 4);


const createGridButton = document.querySelector('#grid-button');
createGridButton.addEventListener('click', () => {
    let gridDialog = document.querySelector('#grid-dialog');
    gridDialog.showModal();
})

const submitNumberButton = document.querySelector('#create-button');
submitNumberButton.addEventListener('click', ()=> {
    let numberOfRows = Number(document.querySelector('#rows-input').value);

    if (Number.isNaN(numberOfRows)) {
        let useValidNumber = alert('Please enter a valid number');
        return;
    }

    if (numberOfRows > 100) {
        let useLessThan100 = alert('Please enter a value less than or equal to 100');
        return;
    }

    bigContainerDiv.textContent = '';
    createGrid(numberOfRows, numberOfRows);
})

const closeDialogButton = document.querySelector('#no-btn');
closeDialogButton.addEventListener('click', ()=>
{
    let gridDialog = document.querySelector('#grid-dialog');
    gridDialog.close();
})





