// function mybutton(){
// document.getElementById("bulb").scr="bulb.jpg";
// }

// function mybutton(){
// document.getElementById("bulb").scr="bulb.jpg";
// }

// function prioritizeQueue(customerIds, statuses){
//    const vipQueue = [];
//    const regularQueue = [];

//     //seperate vip ane regular customers
//     for (let i = 0; i < customerIds.lenght; i++){
        
//         if (statuses[i].toLowerCase() === 'vip'){
//             vipQueue.push(customerIds[i]);
//         }else {
//             regularQueue.push(customerIds[i]);
//         }
//     }

//     const result = [];
//     let vipCount = 0;

//     while (vipQueue.length > 0 || regularQueue.length > 0){
//     // process up to 3 VIPs

//         for(let i = 0 ; i < 3 && vipQueue.length > 0; i ++){
//             result.push(vipQueue.shift());
//             vipCount++;

//         }
//         //Then 1 regular, if any{ 
//         if (regularQueue.length > 0 ){
//             result.push(regularQueue.shhift());
//         }

//     }

//     return result;

    
// }



function prioritizedQueue(customerIds, statuses) {
  const vipQueue = [];
  const regularQueue = [];

  // Separate VIP and regular customers
  for (let i = 0; i < customerIds.length; i++) {

    if (statuses[i].toLowerCase() === 'vip') {
      vipQueue.push(customerIds[i]);
    } else {
      regularQueue.push(customerIds[i]);
    }
  }

  const result = [];
  let vipCount = 0;

  while (vipQueue.length > 0 || regularQueue.length > 0) {
    // Process up to 3 VIPs
    for (let i = 0; i < 3 && vipQueue.length > 0; i++) {
      result.push(vipQueue.shift());
      vipCount++;
    }

    // Then 1 regular, if any
    if (regularQueue.length > 0) {
      result.push(regularQueue.shift());
    }
  }

  return result;
}



const ids = [101, 102, 103, 104, 105, 106];
const statuses = ['VIP', 'regular', 'VIP', 'VIP', 'regular', 'VIP'];

console.log(prioritizedQueue(ids, statuses));
// Output: [101, 103, 104, 102, 106, 105]
