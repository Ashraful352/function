const min = Math.min(3,7,9,12,3,5,6,3,8,14,34,7,);
const max = Math.max(30,56,23,555,1222,677,22223,4533,122,);
const pi = Math.PI;
const round = Math.round(3.856);
const floor = Math.floor(2.999);
const ceil = Math.ceil(3.56);
const random = Math.random()*10;


//console.log(min);
//console.log(max);
//console.log(pi);
//console.log(round);
//console.log(floor);
//console.log(ceil);
//console.log(random);

// Date and time 

//const today = new Date()
//const date = new Date ('2041 , 9 , 19')

//console.log(today)
//console.log(date.toLocaleDateString())


const date = new Date(2041, 9, 19);
const fullFormat = date.toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

//console.log(fullFormat); // Sunday, October 19, 2041

for (var i = 0; i < 5; i++) {
 	 setTimeout(function () {
 	console.log(i);
  }, 100);
}

function tempacherMasarment (tempacher){
  const farahanhit = (tempacher * 9/5) + 32;
  return farahanhit;
}

const inputitme = 5

//const finalResult = tempacherMasarment(inputitme);
//console.log(inputitme , "Celsius" , "=" , finalResult ,"Fahrenheit " )


  let newarray = [];
  let repetated = [];

  let array = [4,5,12,5,6,8];

  for (const num of array){
    if(!newarray.includes(num)){
      newarray.push(num);
      
    }
    else{
     repetated.push(num)
    }
  }
  console.log("newarray:", newarray);
console.log("repetated:", repetated);



