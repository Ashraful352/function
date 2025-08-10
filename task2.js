function minNumber (numbers){

    let min = numbers[0];

    for(const num of numbers){
        if(num < min){
            min = num;
        }
    }
    return min;
}

//const elementarreay = [46,78,98,56,65,90,45,67]
//const minResult = minNumber(elementarreay);
//console.log('Min Number: ', minResult);


function maxfindNumber(numbers){
    let max = numbers[0];
    for(const num of numbers){
        if( num > max ){
            max = num;
        }
    }
    return max;

}


//const maxelement = [50,66,90,23,55,88,78]
//const maxfinalresult = maxfindNumber(maxelement);
//console.log('Final Max Number is : ', maxfinalresult);

// calculated total price 

function totalShopingprice (shirttotal, penttotal, showtotal){
    let pershirtprice = 300;
    let perpetprice = 500;
    let pershowprice = 700;

    const totalshirtprice = shirttotal * pershirtprice;
    const totalpetprice = penttotal * perpetprice;
    const totalshowprice = showtotal * pershowprice;

    const totalshopingcost = totalshirtprice + totalpetprice + totalshowprice;
    return totalshopingcost;
}

//const shpingcost = totalShopingprice(4, 12, 8);
//console.log("Your total shoping cost: ", shpingcost );

const mobilephone = [

    {name: 'Samsung Galaxy S24 Ultra', price: 18000, color: 'green', brand: 'Galaxy'},
    {name: 'iPhone 15 Pro Max ', price: 50000, color: 'green', brand: 'Apple'},
    {name: 'Google Pixel 8 Pro', price: 100000, color: 'green', brand: 'Google'},
    {name: 'OnePlus 12', price: 78000, color: 'green', brand: 'OnePlus'},
    {name: 'Xiaomi 14 Pro', price: 60000, color: 'green', brand: 'Xiaomi'},

]

function hightmobileprice (mobileprice){
    let max = mobileprice[0];
    for ( const mobile of mobileprice){
        if( mobile.price > max.price){
            max = mobile;
        }
        
    }
    return max;
}

//const hightprice = hightmobileprice(mobilephone);
//console.log('Hight Mobile price in the market: ', hightprice );


// shopin calculated math 

const products = [
    {name: 'shirt', price: 300},
    {name: 'shampo', price: 600},
    {name: 'book', price: 800},
    {name: 'pencil', price: 200},
]

function shopingcalculated (products){
    let total = 0;
    for ( const product of products){
        total = total + product.price;
        
    }
    return total;
    
}

//const totalshopcost = shopingcalculated(products);
//console.log('total price you can paid: ', totalshopcost);

const products2 = [
    {name: 'shirt', price: 300, quantity: 60},
    {name: 'shampo', price: 600, quantity: 50},
    {name: 'book', price: 800, quantity: 20},
    {name: 'pencil', price: 200, quantity: 10},
]

function totalshopingcost (products){
    let total = 0;
    for( const product of products){

        const totalcost = product.price * product.quantity;

        total = total + totalcost;
    }
    return total;
}

const shopingcost = totalshopingcost(products2);
console.log('Total shoping cost: ', shopingcost , "TK")
