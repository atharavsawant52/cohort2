let btn = document.querySelector('.btn');
let main = document.querySelector('main');

btn.addEventListener('click',()=>{
    let x= Math.floor(Math.random()*100);
    let y= Math.floor(Math.random()*80);
    let c1 = Math.floor(Math.random()*256);
    let c2 = Math.floor(Math.random()*256);
    let c3 = Math.floor(Math.random()*256);
    let r = Math.floor(Math.random()*361);

    let div = document.createElement('div');
    div.style.width = '100px';
    div.style.height = '100px';
    div.style.position = 'absolute';
    div.style.left = x + '%';
    div.style.top = y + '%';
    div.style.rotate= r + 'deg';
    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
    
    main.appendChild(div);

})