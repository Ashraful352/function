

// convert inc to feet with int and flot number ;

function inchTofeetconver (masarment){
    const convertfeet = masarment / 12;
    const convertint = parseInt(convertfeet);
    const convertflot = masarment % 2;
    const result = convertint + ' ft ' + convertflot + ' inc ';
    return result;
}

//const finalResult = inchTofeetconver(323);
//console.log(finalResult);

// find out leipiar check

function islipyear (year){
    if( (year % 100 !== 0) && year % 4 === 0 ){
        return true;
    }
    else if( year % 100 === 0 && year % 400 === 0){
        return true;
    }
    else{
        return false;
    }

}
    
//const finalresult = islipyear(2020);
//console.log ( 'Final result = ', finalresult);

// Find avarage odd or even number from a array 

function evenNumber(numbers){
    let even = [];
    for(const num1 of numbers){
        if(num1 % 2 === 0){
            even.push(num1);  
        }
    }

    let sum = 0;
    for(const num2 of even){
        sum = sum + num2;
    }

    const count = even.length;
    const avg = sum / count;
    return avg;

}

//const number = [26,40,57,24,7,60,21, 200004]
//const totalevenNumber = evenNumber(number);
//console.log('Avarage Number: ',  totalevenNumber);

// Duplicat element Remove of a rray 

function dublicatElementRemove (array){
    let finalarray = [];
    for(const item of array){
        if(finalarray.includes(item) === false){
            finalarray.push(item)

        }
    }
    return finalarray;

}

const array = ['kabol', 'ashraful','imran','shakib','ashraful','kabol','imran'];
const finalResult = dublicatElementRemove(array);
console.log('uniq Element of array', finalResult);