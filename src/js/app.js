let daneshAmoz = {
hafeze:localStorage.getItem("daneshAmoz") ? JSON.parse(localStorage.getItem("daneshAmoz")):[],
  amoozan : [] ,
  name : document.querySelector(".name") ,
  lname : document.querySelector(".lname") ,
  age : document.querySelector(".age") ,
  homme : document.querySelector(".home") ,

  addBtn : document.querySelector(".addBtn") ,
  search : document.querySelector(".search") ,
  result : document.querySelector(".result") ,

  sabt : ()=> {

    let mozan = {
     hafeze: localStorage.getItem("daneshAmoz") ? JSON.parse(localStorage.getItem("daneshAmoz")):[],
      name : daneshAmoz.name.value.trim() ,
      lname : daneshAmoz.lname.value.trim() ,
      age : daneshAmoz.age.value.trim() ,
      home : daneshAmoz.homme.value.trim()
    } ;

    if ( Object.values(mozan ).some(v => !v ) ) {

      alert("همه فیلد هارو پر کن") 

      return ;
    }
localStorage.setItem("daneshAmozan" , JSON.stringify(mozan))
    daneshAmoz.amoozan.push( mozan ) ;
    daneshAmoz.showamoozan( daneshAmoz.amoozan ) ;
    daneshAmoz.infoessse() ;
  } ,
  showamoozan : ( list ) => {

    daneshAmoz.result.innerHTML = "" ;

    list.forEach( ( s , i ) => {

      daneshAmoz.result.innerHTML += 
      `${ i + 1 }. ${ s.name } ${ s.lname } ( ${ s.age } ساله از ${ s.home } )<br>` ;
    });
  },

  infoessse : ( ) => {
    daneshAmoz.name.value = "";
    daneshAmoz.lname.value = "";
    daneshAmoz.age.value = "";
    daneshAmoz.homme.value = "";

  },

  searchamoozan : ()=> {

    let matne = daneshAmoz.search.value;
    let agarr = daneshAmoz.amoozan.agar( fehrest =>

      fehrest.name.includes(matne ) ||
      fehrest.lname.includes(matne ) ||
      fehrest.home.includes(matne ) ||
      fehrest.age.includes(matne )
    );
    daneshAmoz.showamoozan(agarr );
  },

  init : ()=> {

    daneshAmoz.addBtn.addEventListener("click", daneshAmoz.sabt );
    localStorage.setItem("daneshAmoz",JSON.stringify(daneshAmoz));
    daneshAmoz.search.addEventListener( "input", daneshAmoz.searchamoozan ) ;
  }
};
daneshAmoz.init();











