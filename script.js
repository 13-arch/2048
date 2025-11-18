let game = $("#game")
let cell
let mas
const rows = 4;
const cols = 4;
const matrix = [];
function tabl(){
    for (let i = 0; i < rows; i++) {
        matrix[i] = []; 
        for (let j = 0; j < cols; j++) {
            matrix[i][j] = ''
            cell = $("<p></p>" ,{class:'cell'})
            $(game).append(cell)
            game.add(cell.text(matrix[i][j]))
            // console.log(cell)
        }
    }
}
tabl()

function rand()
{
    let number1 = 2;
    let number2 = 4;
    let numbers = [number1, number2];
    mas = $('.cell') 
    let $randomIndex = Math.floor(Math.random() * numbers.length);
    let $randomNumber = numbers[$randomIndex];
    // console.log($randomNumber)
    let count = mas.length;
    let $randommIndex = Math.floor(Math.random() * count);
    let $randomCell = mas.eq($randommIndex);
    if ($randomCell.text() == "") 
    {
        $randomCell.text($randomNumber)
    }
    else
    {
        rand()
    }
    // console.log($randomCell)
}

function check_cells() 
{
    for (let i = 0; i < rows; i++) { 
        for (let j = 0; j < cols; j++) {
            console.log(mas[i + 4 * j].textContent)
        }
    }
}

function move_top()
{
    for (let i = 0; i < rows; i++) { 
        for (let j = 0; j < cols; j++) {
            if ((mas[i + 4 * j].textContent) != "")
            {
                mas[i].textContent = mas[i + 4 * j].textContent
                mas[i + 4 * j].textContent = ""
            }
        }
    }        
}

rand()
rand()
check_cells()

$(document).keydown(function(event){
    if(event.key == 'ArrowRight'){
        rand()
    }
    if(event.key == 'ArrowDown'){
        rand()
    }
    if(event.key == 'ArrowUp'){
        move_top()
        rand()
    }
    if(event.key == 'ArrowLeft'){
        rand()
    }
    console.log(event.key)
})

