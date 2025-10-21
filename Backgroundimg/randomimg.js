function randomBackgrond(){
    const number=Math.floor(Math.random()*10);
    console.log(number);
    const images={
        0 :'./0.jpg',
        1 :'./1.jpg',
        2 :'./2.jpg',
        3 :'./3.jpg',
        4 :'./4.jpg',
        5 :'./5.jpg',
        6 :'./6.jpg',
        7 :'./7.jpg',
        8 :'./8.jpg',
        9 :'./9.jpg',

    };
    const randomIMG=images[number];
    document.body.style.backgroundImage='url('+randomIMG+')'
    
}







