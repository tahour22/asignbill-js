console.log("Welcome to Bright Store");
var riceqty=prompt("Enter the quantity of rice" + " in kg "  );
var ricerate=prompt("Enter the rate of rice"); 
console.log(riceqty*ricerate);
var total =riceqty*ricerate;
var chickenqty=prompt("Enter the quantity of chicken" + " in kg "  );
var chickenrate=prompt("Enter the rate of chicken"); 
console.log(chickenqty*chickenrate);
var total =chickenqty*chickenrate;
var beansqty=prompt("Enter the quantity of beans" + " in kg "  );
var beansrate=prompt("Enter the rate of beans"); 
console.log(beansqty*beansrate);
var total =beansqty*beansrate;
document.write("The total bill for rice is " + total);
var totalbill=(riceqty*ricerate)+(chickenqty*chickenrate)+(beansqty*beansrate);
document.write("<br>" + "The total bill is " + totalbill);

console.log("Thank you for shopping at Bright Store");
