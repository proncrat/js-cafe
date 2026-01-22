// -- JAVASCRIPT CAFE! -- //

function display(element,thing){
    document.getElementById(element).innerHTML = thing;
}

let initialstock = 20

let cash = 0

//Size of order
let minOrderSize = 1
let maxOrderSize = 5


function refreshcash() {
    display('cash','Cash: ' + cash)
}

let products = {

    whiteCoffee: {
        display_name: 'White Coffee',
        stock: 0,
        price: 4,
        restock_price: 1
    },

    blackCoffee: {
        display_name: 'Black Coffee',
        stock: 0,
        price: 4,
        restock_price: 1
    },

    sandwich: {
        display_name: 'Sandwich',
        stock: 0,
        price: 4,
        restock_price: 1
    },

    muffin: {
        display_name: 'Muffin',
        stock: 0,
        price: 4,
        restock_price: 1
    },

    eggs: {
        display_name: 'Eggs',
        stock: 0,
        price: 4,
        restock_price: 1
    }

}

function checkstock() {
    for (i of Object.keys(products)){
        if ( products[i].stock == 0){
            document.getElementById(i).style.color = 'red'
        }else if ( products[i].stock < 5){
            document.getElementById(i).style.color = 'purple'
        }else{
            document.getElementById(i).style.color = 'black'
        }
    }
}

function refreshproducts(){
    for (i of Object.keys(products)){
        display(i, products[i].display_name + " : " + products[i].stock)
        //console.log(i)
    }
}

function refreshproductsstock(){
    for (i of Object.keys(products)){
        products[i].stock = initialstock
        //console.log(i)
    }
}

function refresh_all() {
  refreshproducts()
  checkstock()
  refreshcash()
}

refreshproductsstock()
refresh_all()

//Object.keys(products).length
//display("whiteCoffee","White Coffee: " + products.whiteCoffee.stock)
//display("blackCoffee","Black Coffee: " + products.blackCoffee.stock)


// -- customers -- //

let order_history = []

let customer = {
    order: []
}

function generateCustomerOrder() {
    let orderSize = randomIntFromInterval(minOrderSize,maxOrderSize)
    let temp_order = []
    let productNames = Object.keys(products)
    for (let i = 0; i<= orderSize; i++){
        let productIndex = randomIntFromInterval(0,productNames.length - 1)
        let productName = productNames[productIndex]
        temp_order.push(productName)
        //console.log(productName)
    }
    customer.order = temp_order
    displayCustomerOrder()
}

function displayCustomerOrder() {
 display('customerOrder','Customer order: ' + customer.order)
}


document.getElementById('customerButton').onclick = generateCustomerOrder

function fillorder() {
    let saletotal = 0

    for (let i = 0; i < customer.order.length; i++) {
        let productName = customer.order[i]
        if ( products[productName].stock > 0){
            products[productName].stock--
            saletotal += products[productName].price
        }else{
            notification('Out of stock ' + productName,'','yes')
        }
    }

    cash += saletotal
    order_history.push(customer.order)


    customer.order = []
    refresh_all()
    displayCustomerOrder()
}



document.getElementById('fillorder').onclick = fillorder




function randomIntFromInterval(min, max) { // min and max included 
  return Math.floor(Math.random() * (max - min + 1) + min);
}

//const rndInt = randomIntFromInterval(1, 6);
//console.log(rndInt);





const buttons = document.querySelectorAll('button');

temp_index = 0

for(const [index, value] of Object.entries(products)) {
  //console.log(index);
  buttons[temp_index].onclick = function() {
    //console.log('This button is index: ' + index); // Correctly logs the specific index
    //console.log(products[index].stock)

    if (products[index].restock_price <= cash){
      products[index].stock += 1
      cash -= products[index].restock_price
    } else {
      notification('Not enough moneys','','yes')
    }
    
    refresh_all()

  }

  temp_index += 1
}











/*

I want a feature where customers have a random amount of money, and their order is rejected if they don't have enough for the total price of the products they want to order.

I want a feature where if customers order eggs, they have to specify how they want them cooked: scrambled, fried, poached, etc- and then they must be given the correct kind of eggs.

I want a feature where if you are out of one item in the customers order, they leave without paying!

I want a system where there is a small chance that customers will request a refund for their order, and a passive aggressive alert pops up about the quality of your products.

I want ambient busy cafe background sounds to play while you're on the webpage
*/


//notification('Out of stock','','yes')

//notification system
var notification_text_container = document.getElementById("notification_text");
var notification_container = document.getElementById("notification_div");
var notification_loader_container = document.getElementById("notification_loader");
var timed_fade_var
var timed_fade_var2
var notification_system_status = "down"


function notification(text,loader,autofade){
  if (notification_system_status == "up"){
    clearTimeout(timed_fade_var);
    clearTimeout(timed_fade_var2);
    $("#notification_div").addClass("hide");
    setTimeout(myFunction, 300)
    function myFunction(){
      $("#notification_div").removeClass("hide");
      notification_system_status = "up"
      notification_text_container.innerHTML = text
      if (loader == "yes"){
        notification_loader_container.style.display = "block"
      } else {
        notification_loader_container.style.display = "none"
      }
      if (autofade == "yes"){
        timed_fade_var = setTimeout(myFunction, 2000)
        function myFunction(){
          clearTimeout(timed_fade_var);
          $("#notification_div").addClass("hide");
          timed_fade_var2 = setTimeout(myFunction, 300)
        function myFunction(){
          notification_loader_container.style.display = "none"
        }
          notification_system_status = "down"
        }
      }
    }
  }else{
    clearTimeout(timed_fade_var);
    clearTimeout(timed_fade_var2);
    $("#notification_div").removeClass("hide");
    notification_system_status = "up"
    notification_text_container.innerHTML = text
    if (loader == "yes"){
      notification_loader_container.style.display = "block"
    }else{
      notification_loader_container.style.display = "none"
    }
    if (autofade == "yes"){
      timed_fade_var = setTimeout(myFunction, 2000)
      function myFunction(){
        clearTimeout(timed_fade_var);
        $("#notification_div").addClass("hide");
        timed_fade_var2 = setTimeout(myFunction, 300)
        function myFunction(){
          notification_loader_container.style.display = "none"
        }
        notification_system_status = "down"
      }
    }
  }
}


function force_fade(){
  clearTimeout(timed_fade_var);
  clearTimeout(timed_fade_var2);
  $("#notification_div").addClass("hide");
  timed_fade_var2 = setTimeout(myFunction, 300)
  function myFunction(){
    notification_loader_container.style.display = "none"
  }
  notification_system_status = "down"
}
