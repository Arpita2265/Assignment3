document.getElementById('btn-greet').addEventListener('click', function() {
    const name = document.getElementById('name').value;
    
greetUser(name);


});


function greetUser(name) {
    document.getElementById('greeting-msg').innerText = `Hello, ${name}`  ;

}

function colorChange(color) {
    document.getElementById(color).style.backgroundColor = color;
    if (color === 'yellow') {
        document.getElementById(color).style.color = 'black';
        return;
    }
    else{
    document.getElementById(color).style.color = 'white';
    }
}

