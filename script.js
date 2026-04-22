let students = JSON.parse(localStorage.getItem("students")) || [];

/* INPUTS */
const nameEl = document.getElementById("name");
const rollEl = document.getElementById("roll");
const courseEl = document.getElementById("course");
const emailEl = document.getElementById("email");
const mobileEl = document.getElementById("mobile");
const stateEl = document.getElementById("state");

/* SAVE */
function save(){
    localStorage.setItem("students", JSON.stringify(students));
}

/* ADD STUDENT */
function addStudent(){
    let name=nameEl.value;
    let roll=rollEl.value;
    let course=courseEl.value;
    let email=emailEl.value;
    let mobile=mobileEl.value;
    let state=stateEl.value;

    if(!name||!roll||!course||!email||!mobile||!state){
        alert("Fill all fields!");
        return;
    }

    if(!/^[6-9]\d{9}$/.test(mobile)){
        alert("Invalid mobile number");
        return;
    }

    students.push({name,roll,course,email,mobile,state});
    save();
    display();
    updateStats();

    /* CLEAR INPUT */
    nameEl.value=rollEl.value=courseEl.value=emailEl.value=mobileEl.value="";
    stateEl.value="";

    /* SUCCESS */
    showSuccess(name);
}

/* DISPLAY TABLE */
function display(list=students){
    let box=document.getElementById("data");
    box.innerHTML="";

    list.forEach((s,i)=>{
        box.innerHTML+=`
        <tr>
        <td>${s.name}</td>
        <td>${s.roll}</td>
        <td>${s.course}</td>
        <td>${s.email}</td>
        <td>${s.mobile}</td>
        <td>${s.state}</td>

        <td>
            <div class="menu">
                <i class="fa-solid fa-ellipsis-vertical" onclick="toggleMenu(${i})"></i>
                
                <div class="dropdown" id="menu-${i}">
                    <p onclick="viewStudent(${i})">👁️ View</p>
                    <p onclick="editStudent(${i})">✏️ Edit</p>
                    <p onclick="del(${i})">🗑️ Delete</p>
                </div>
            </div>
        </td>

        </tr>`;
    });
}

/* DELETE */
function del(i){
    students.splice(i,1);
    save();
    display();
    updateStats();
}

/* SEARCH */
function searchStudent(){
    let val=document.getElementById("search").value.toLowerCase();
    let filtered=students.filter(s=>s.name.toLowerCase().includes(val));
    display(filtered);
}

/* STATS */
function updateStats(){
    document.getElementById("total").innerText=students.length;
    document.getElementById("courses").innerText=new Set(students.map(s=>s.course)).size;
    document.getElementById("emails").innerText=students.length;
}

/* NAVBAR TOGGLE */
function toggleNav(){
    let nav = document.getElementById("navLinks");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

/* 3 DOT MENU */
function toggleMenu(i){
    let all = document.querySelectorAll(".dropdown");

    all.forEach(d => d.classList.remove("show"));

    let menu = document.getElementById("menu-"+i);

    menu.classList.toggle("show");
}

/* CLICK OUTSIDE CLOSE */
document.addEventListener("click", function(e){
    if(!e.target.closest(".menu")){
        document.querySelectorAll(".dropdown")
        .forEach(d => d.style.display="none");
    }
});

/* VIEW */
function viewStudent(i){
    let s = students[i];
    alert(`Name: ${s.name}
Roll: ${s.roll}
Course: ${s.course}
Email: ${s.email}
Mobile: ${s.mobile}
State: ${s.state}`);
}

/* EDIT */
function editStudent(i){
    let s = students[i];

    nameEl.value = s.name;
    rollEl.value = s.roll;
    courseEl.value = s.course;
    emailEl.value = s.email;
    mobileEl.value = s.mobile;
    stateEl.value = s.state;

    del(i);
}

/* SUCCESS POPUP */
function showSuccess(name){
    let box = document.getElementById("successBox");

    box.innerText = `✅ ${name} added successfully`;
    box.style.display = "block";

    setTimeout(()=>{
        box.style.display = "none";
    },3000);
}

/* INIT */
display();
updateStats();