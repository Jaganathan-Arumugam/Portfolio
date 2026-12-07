var projects=[
{name:"Event Photo Sharing Platform",when:"Dec 2025 to Apr 2026",
stack:["HTML5","CSS3","JavaScript","Firebase Auth","Realtime Database","Face API.js"],
summary:"A platform for photo studios to share event photos with clients securely.",
flow:["Client scans QR code","Face search finds their photos","Gallery unlocks after payment","Batch ZIP download"],
points:["Built a full-stack event photo sharing platform with QR code client access, face recognition photo search and a responsive admin dashboard for managing multiple events.","Added gallery-level access control with lock states, payment enforcement and admin-controlled upload and delete workflows to protect studio assets.","Enabled bulk uploads with live progress, a client deletion request workflow, and ZIP batch downloads using JSZip and FileSaver.js."]},
{name:"Donation Mediator System",when:"Jul 2025 to Oct 2025",
stack:["HTML","CSS","JavaScript","Firebase Auth","Realtime Database","REST API"],
summary:"A food donation platform that connects donors, trusts and volunteers.",
flow:["Donor creates request","Trust approves","Volunteer is assigned pickup","Status updates live"],
points:["Built a role-based platform for Donors, Trusts and Volunteers, handling end-to-end donation management for several user types at once.","Implemented role-based access control (RBAC) with Firebase Authentication so each role sees only the data and features it is allowed to use.","Designed the full donation workflow: request creation, approval, pickup assignment and live status tracking with Firebase Realtime Database."]},
{name:"Product Recommendation System",when:"Jan 2024 to Apr 2024",
stack:["Python","Pandas","NumPy","HTML","CSS","JavaScript"],
summary:"A recommendation and price comparison engine for online shoppers.",
flow:["Collect user behavior","Score with collaborative and content-based filtering","Compare Amazon and Flipkart prices","Show ranked picks"],
points:["Developed a recommendation and price comparison engine using collaborative filtering and content-based filtering to deliver personalized results.","Did data preprocessing and feature engineering with Pandas and NumPy to study user behavior and compute product similarity scores.","Compared prices across Amazon and Flipkart data sources and returned ranked, personalized product recommendations."]}
];
var tabs=document.getElementById("tabs"),panel=document.getElementById("panel");
function show(i){
var p=projects[i];
[].forEach.call(tabs.children,function(b,j){b.setAttribute("aria-selected",j===i)});
panel.innerHTML="";
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
panel.appendChild(el("h3","",p.name));
panel.appendChild(el("p","when",p.when));
panel.appendChild(el("p","",p.summary));
var ch=el("ul","chips");p.stack.forEach(function(s){ch.appendChild(el("li","",s))});panel.appendChild(ch);
var fl=el("ol","flow");p.flow.forEach(function(s){fl.appendChild(el("li","",s))});panel.appendChild(fl);
var ul=el("ul","points");p.points.forEach(function(s){ul.appendChild(el("li","",s))});panel.appendChild(ul);
}
projects.forEach(function(p,i){
var b=document.createElement("button");b.type="button";b.className="tab";b.setAttribute("role","tab");b.textContent=p.name;
b.onclick=function(){show(i)};
b.onkeydown=function(e){var n=e.key==="ArrowRight"?i+1:e.key==="ArrowLeft"?i-1:-1;if(n>=0&&n<projects.length){show(n);tabs.children[n].focus()}};
tabs.appendChild(b)});
show(0);

var root=document.documentElement,tb=document.getElementById("theme");
try{var s=localStorage.getItem("theme");if(s)root.setAttribute("data-theme",s)}catch(e){}
tb.onclick=function(){
var dark=root.getAttribute("data-theme")?root.getAttribute("data-theme")==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
var next=dark?"light":"dark";root.setAttribute("data-theme",next);
try{localStorage.setItem("theme",next)}catch(e){}};

var cp=document.getElementById("copy");
cp.onclick=function(){
var done=function(){cp.textContent="Copied";setTimeout(function(){cp.textContent="Copy email"},1800)};
try{navigator.clipboard.writeText("jaganathaa4@gmail.com").then(done,function(){})}catch(e){}};
