
// if else

let temp = Number(prompt('Inserisci la temperatura'));

if(temp < -10){
    console.log(`copriti...ancora ti raffreddi`);
    
}else if(temp < 0){
    console.log(`non è tanto il freddo quanto l'umidità`);
    
}else if(temp < 20){
    console.log(`Non ci sono più le mezze stagioni`);
    
}else if(temp < 30){
    console.log(`mi dia una peroni sudata`);
    
}else if(temp >= 30){
    console.log(`lu mare, lu sole, li ientu`);
    
}


// switch

let temperatura = Number(prompt('Inserisci la temperatura per lo switch'));

switch(true){

    case temperatura < -10:
        console.log(`copriti...ancora ti raffreddi`);
        break;

    case temperatura < 0:
        console.log(`non è tanto il freddo quanto l'umidità`);
        break;

    case temperatura < 20:
        console.log(`Non ci sono più le mezze stagioni`);   
        break;

    case temperatura < 30:
        console.log(`mi dia una peroni sudata`);    
        break;
        
    default:
        console.log(`lu mare, lu sole, li ientu`);
        break;
}



