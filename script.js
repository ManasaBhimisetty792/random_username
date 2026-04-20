function showName() {
    let display = document.getElementById('prompt-text').value;
     let first = "@"
     let middle= "#"
     let count= display.length;
     let FullName = first.concat(display).concat(middle).concat(count);
    document.getElementById('demo').innerHTML = FullName;
}