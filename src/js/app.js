let daneshAmoz = {
  amoozan: [],
  name: document.querySelector(".name"),
  lname: document.querySelector(".lname"),
  age: document.querySelector(".age"),
  homme: document.querySelector(".home"),
  addBtn: document.querySelector(".addBtn"),
  search: document.querySelector(".search"),
  result: document.querySelector(".result"),
  addStudent: () => {
    const st = {
  name: daneshAmoz.name.value.trim(),
 lname: daneshAmoz.lname.value.trim(),
   age: daneshAmoz.age.value.trim(),
     home: daneshAmoz.homme.value.trim()
  };
   if (Object.values(st).some(v => !v)) {
     alert("لطفاً همه‌ی فیلدها را پر کنید");
      return;}
   daneshAmoz.amoozan.push(st);
   daneshAmoz.showamoozan(daneshAmoz.amoozan);
  daneshAmoz.infoessse();},
  showamoozan: (list) => {
    daneshAmoz.result.innerHTML = "";
    list.forEach((s, i) => {
      daneshAmoz.result.innerHTML += `${i + 1}. ${s.name} ${s.lname} (${s.age} ساله از ${s.home})<br>`;
    });
  },
  infoessse: () => {
    daneshAmoz.name.value = "";
    daneshAmoz.lname.value = "";
    daneshAmoz.age.value = "";
    daneshAmoz.homme.value = "";
  },
  searchamoozan: () => {
const text = daneshAmoz.search.value.toLowerCase();
    const filtered = daneshAmoz.amoozan.filter(s =>
s.name.toLowerCase().includes(text) ||
s.lname.toLowerCase().includes(text) ||
s.home.toLowerCase().includes(text)
);
daneshAmoz.showamoozan(filtered);
  },
init:()=>{
    daneshAmoz.addBtn.addEventListener("click", daneshAmoz.addStudent);
    daneshAmoz.search.addEventListener("input", daneshAmoz.searchamoozan);
  }
};daneshAmoz.init();