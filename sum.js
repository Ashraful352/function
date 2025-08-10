function totalNumbers (number){
    const gon = number * 20;
    return gon;
}

const totalgon = totalNumbers(60);
//console.log(totalgon);

function condition (numbers){
    if(numbers % 2 === 0){
        return true;
    }
    else{
        return false;
    }
}

let even = condition(5);
//console.log (even);


function doMath (num1, num2){
    const add = num1 + num2;
    const subcription = num1 - num2;
    const maldiplicaction = num1 * num2;
    const division = maldiplicaction / add;
    return division;
}

const total = doMath(30, 70);
//console.log(total);


function oddeven (numbers, ashraful){
    if(ashraful === true){
        const result ='even number';
        return result;
    }
    else{
        console.log()
    
    }
}

// sum of arry using function 

function sumOfNumbers (numbers){
    let sum = 0;
    for(const number of numbers){
        console.log(number);
        sum = sum+number;
    }
    return sum;
}

const num1 = [40, 50, 60, 30]
// const sum = sumOfNumbers(num1);
// console.log('total number of sum: ', sum);

// find of even number from a array

function evenNumber (numbers){
    let even = [];
    for (const number of numbers){
        if(number % 2 === 0){
            console.log(number);
            even.push(number);
        }
        
    }
    return even;
    
}

const arry = [3,5,6,8,9];
const sum = evenNumber(arry);
//console.log(sum);

// sum find using by function 

//  task 1 

function multipolNumber (a,b,c,d){
    const totalNumber = a*b*c*d;
    return totalNumber;
}

const multipl  = multipolNumber(4,7,9,10);
//console.log('Total Multipol Number = ' + multipl);



// task - 2 

function conditionpractice (numbers){
    let total;
    if( numbers % 2 !== 0){
        total = numbers * 2;
    }
    else{
        total = numbers/2;
        
    }
    return total;
}

//const result = conditionpractice(13);
//console.log('Toral Result = ' + result);


// task - 3 

function make_avg(numbers){

    let sum = 0;
    for (const num of numbers){
        sum += num;
        
    }
   const total = sum / numbers.length;
   console.log(total);
   return total;
}

//const arry2 = [10,10,10,10,10,10];
//const result = make_avg(arry2);
//console.log(result);

function arrytotalsum (num2){
    let total = 0;
    for(const num1 of num2){
        total += num1;
    }
    return total;
}
const totalarry =[30,40,60,70];
const totalsum = arrytotalsum(totalarry);
console.log(totalsum);