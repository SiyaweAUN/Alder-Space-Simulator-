const container = document.getElementById("container");
const credits = document.getElementById("credits");
const water = document.getElementById("water");
const vergies =document.getElementById("vergies");
const meat = document.getElementById("meat");
const strength = document.getElementById("strength");
const xp = document.getElementById("xp");
const text= document.getElementById("text");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");

let creditsValue = 100;
let waterValue = 200;
let vergiesValue =0;
let meatValue = 0;
let strengthValue=200;
let xpValue=0;
let growthIndex=0;
let huntIndex=0;
let unlockedFriends = [];
const friends = [
  {
    name: "Zylo the Healer",
    xpUnlock: 100,
    gift: () => {
      strengthValue += 50;
      strength.innerText = `Strength: ${strengthValue}`;
      text.innerText = "Zylo gave you a strength boost!";
    }
  },
  {
    name: "Mira the Farmer",
    xpUnlock: 250,
    gift: () => {
      vergiesValue += 10;
      vergies.innerText = `Vergies: ${vergiesValue}`;
      text.innerText = "Mira gave you 10 vergies!";
    }
  },
  {
    name: "Drogo the Hunter",
    xpUnlock: 500,
    gift: () => {
      meatValue += 3;
      meat.innerText = `Meat: ${meatValue}`;
      text.innerText = "Drogo gave you 3 portions of meat!";
    }
  },
  {
    name: "Kira the Alchemist",
    xpUnlock: 800,
    gift: () => {
      waterValue += 100;
      water.innerText = `Water: ${waterValue}`;
      text.innerText = "Kira gave you 100 gallons of water!";
    }
  }
];
const locations=[
    {
        name:"home",
        "button text":["Shop","Greenery","Hunt","Krea's Eatery"],
        "button functions":[goShop,goGreenery,goHunt,goKrea],
        text :"Welcome traveller!!!This is planet Alder your journey has brought you to the most peaceful planet in the Alderon Alliance enjoy your journey!!!",
        "background image": 'homepage.jpg'
    },
    {
        name:"shop",
        "button text":["Home","Sell Vergies","Buy water","Buy Meat"],
        "button functions":[goHome,sellVergies,buyWater,buyMeat],
        text :"*beep* *beep* Welcome to my shop friend ,I am Red ape intergalactic trader, go through my stock and buy what you need",
        "background image":'store.jpg'
    },
    {
        name:"greenery",
        "button text":["Home","Plant crops","Hunt","Krea's Eatery"],
        "button functions":[goHome,plantCrops,goHunt,goKrea],
        text :"Welcome to your greenery plant some crops and cultivate life and some intergalactic hersh on planet alder!!!",
        "background image":'greenery.jpg'
    },
    {
        name:"Hunt",
        "button text":["Home","Hunt","Greenery","Krea's Eatery"],
        "button functions":[goHome,hunt,goGreenery,goKrea],
        text :"Let the hunt begin!!! Gain enough energy and hunt the mystic blue alder deer!!!",
        "background image":'hunting.jpg'
    },
    {
        name:"Krea's Eatery",
        "button text":["Home","Find Friend","Eat","Greenery"],
        "button functions":[goHome,findFriend,eat,goGreenery],
        text :"Aahh the eatery the hotspot of alders social life!!,grab a bite unwind and socialise!!",
        "background image":'circuit.jpg'
    },
]

const update=(location)=>{
    btn1.innerText = location["button text"][0],
    btn2.innerText=location["button text"][1],
    btn3.innerText =location["button text"][2],
    btn4.innerText = location["button text"][3],
    btn1.onclick=location["button functions"][0],
    btn2.onclick=location["button functions"][1],
    btn3.onclick=location["button functions"][2],
    btn4.onclick=location["button functions"][3],
    text.innerText=location.text,
    container.style.background=`url(${location["background image"]})`
}
function goHome(){
    update(locations[0]);
    hideShopMenu();
}
function goShop(){
    update(locations[1]);
    showShopMenu();
}

function showShopMenu() {
    const shopMenu = document.getElementById('shopMenu');
    shopMenu.style.display = 'block';
    // Add entrance animation
    shopMenu.style.opacity = '0';
    shopMenu.style.transform = 'translateY(20px)';
    setTimeout(() => {
        shopMenu.style.transition = 'all 0.5s ease';
        shopMenu.style.opacity = '1';
        shopMenu.style.transform = 'translateY(0)';
    }, 100);
}

function hideShopMenu() {
    const shopMenu = document.getElementById('shopMenu');
    shopMenu.style.transition = 'all 0.3s ease';
    shopMenu.style.opacity = '0';
    shopMenu.style.transform = 'translateY(20px)';
    setTimeout(() => {
        shopMenu.style.display = 'none';
    }, 300);
}
function goGreenery(){
    update(locations[2]);
    hideShopMenu();
}
function goHunt(){
    update(locations[3]);
    hideShopMenu();
}
function goKrea(){
    update(locations[4]);
    hideShopMenu();
}

function sellVergies(){
    if(vergiesValue>=10){
        vergiesValue-=10;
vergies.innerText = `Vergies: ${vergiesValue}`;
creditsValue+=100;
credits.innerText=`Credits: ${creditsValue}`;
text.innerText=`You now have ${vergiesValue} vergies and you now have ${creditsValue} credits`;
xpValue+=50;
xp.innerText = `XP: ${xpValue}`;
    }else{
        text.innerText=`You do not have enough vergies to sell`;
    }
}
function buyWater(){
    if(creditsValue>=150){
        waterValue+=300;
        water.innerText=`Water: ${waterValue}`;
        creditsValue-=150;
        credits.innerText = `Credits: ${creditsValue}`;
        text.innerText=`You now have ${waterValue} gallons of water and ${creditsValue} credits`;
        xpValue+=50;
        xp.innerText = `XP: ${xpValue}`;
    }else{
        text.innerText=`Not enough credits!!!`
    }
}
function buyMeat(){
    if(creditsValue>=100){
        creditsValue-=100;
        meatValue+=1;
        meat.innerText=`Meat: ${meatValue}`;
        credits.innerText=`Credits: ${creditsValue}`;
        text.innerText=`You now have ${meatValue} meat portions and ${creditsValue} credits.`;
        xpValue+=50;
        xp.innerText = `XP: ${xpValue}`;
    }else{
        text.innerText=`${creditsValue} credits are not enough`;
    }

}
function plantCrops(){
    if(growthIndex===0 && creditsValue>=10 && strengthValue>=50 && waterValue>=150){
creditsValue-=10;
strengthValue-=50;
growthIndex+=1;
waterValue-=150;
credits.innerText =`Credits: ${creditsValue}`;
strength.innerText=`Strength: ${strengthValue}`;
water.innerText=`Water: ${waterValue}`
text.innerText=`You have just planted 25 vergies!!! wait for them to grow!!`
setTimeout(()=>{
    vergiesValue+=25;
    vergies.innerText = `Vergies: ${vergiesValue}`;
    growthIndex-=1;
    xpValue+=50;
    xp.innerText = `XP: ${xpValue}`;
    text.innerText = `Your vergies areready and have been harvested`;
},5000)
    }else{
        text.innerText=`You cannot plant vergies right now`;
    }
}

function hunt(){
    if(huntIndex===0 && strengthValue>=200){  
     huntIndex+=1;
    text.innerText=`You went for a hunt in the great alder forests. Happy hunting traveller!!!`
        setTimeout(()=>{
            huntIndex-=1;
            meatValue+=5;
            strengthValue-=200;
            strength.innerText=`Strength: ${strengthValue}`;
            meat.innerText=`Meat: ${meatValue}`;
            text.innerText=`You went for a hunt for some alderite elk and got ${meatValue} portions of elk meat!!!`;
        },5000)
    }else{
        text.innerText=`Not enough strength for a hunt eat and gain strength`;
    }
}
function findFriend() {
    let newFriends = friends.filter(friend => 
      xpValue >= friend.xpUnlock && !unlockedFriends.includes(friend.name)
    );
  
    if (newFriends.length > 0) {
      newFriends.forEach(friend => {
        unlockedFriends.push(friend.name);
        text.innerText = `You found ${friend.name}! They will send you gifts occasionally.`;
  
        // Start gift interval
        setInterval(() => {
          friend.gift();
          xpValue += 25;
          xp.innerText = `XP: ${xpValue}`;
        }, 5000); 
      });
    } else {
      text.innerText = "No new friends yet. Earn more XP to meet new ones!";
    }
  }

  function eat(){
    if(meatValue>=2){
        meatValue-=2;
        meat.innerText=`Meat: ${meatValue}`;
        strengthValue+=180;
        strength.innerText =`Strength: ${strengthValue}`;
        text.innerText= `You had a nice meal!! ${meatValue} portions of alder elk meat!!`
    }else if(vergiesValue>=15){
vergiesValue-=15;
strengthValue+=100;
vergies.innerText=`Vergies: ${vergiesValue}`;
strength.innerText =`Strenght: ${strengthValue}`;
text.innerText = `You had 15 vergies today!!! and gained ${strengthValue} strength`;
    }else{
        text.innerText="uh-oh You dont have enough meat or Vergies to eat here!!"
    }
  }

  // Initialize the display with current values
  function initializeDisplay() {
    credits.innerText = `Alderite Credits: ${creditsValue}`;
    water.innerText = `Water: ${waterValue}`;
    vergies.innerText = `Vergies: ${vergiesValue}`;
    meat.innerText = `Meat: ${meatValue}`;
    strength.innerText = `Strength: ${strengthValue}`;
    xp.innerText = `XP: ${xpValue}`;
  }

  // Initialize display when page loads
  window.addEventListener('DOMContentLoaded', function() {
    initializeDisplay();
    goHome();
  });