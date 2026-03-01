// oop=>class=> object

// code structure ,security,access,hide
// class => blueprint=> reuse ,=>security,data access

// function : outside class access,outisde class create
// method=> inside class ,call inside class
// class=> blue print code
// property=> varaiable

// 4 pillar
// abstraction
// inheritance

///date,promise
// let person = [];
// let add = document.getElementById("add");
// let dept = document.getElementById("dept");

// let department = [{ name: "cs" }, { name: "it" }, { name: "se" }];

// let showdept = () => {
//   department.map((v, i) => {
//     dept.innerHTML += `<option value='${v.name}'>${v.name}</option>`;
//   });
// };

// showdept();

// add.addEventListener("click", () => {
//   let name = document.getElementById("name");
//   let age = document.getElementById("age");
//   let dept = document.getElementById("dept");
//   let role = document.getElementsByName("role");
//   let setrole = role[0].checked
//     ? "Worker"
//     : role[1].checked
//       ? "Student"
//       : "Not select";
//   if (setrole == "Not select") {
//     alert("select role");
//   } else if (setrole == "Worker") {
//     let p1 = new worker(name.value, age.value, dept.value,20000 );
//     p1.addPerson();
//     p1.getDetails();
//   } else if (setrole == "Student") {
//     let p1 = new student(name.value, age.value, dept.value, setrole,);
//     p1.addPerson();
//     p1.getDetails();
//   }
// });

// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
// }

//inheritance
// class worker extends Person {
//   constructor(name, age, department, salary) {
//     super(name, age); // parent ka varaiBLE ACCESS
//     this.department = department;
//     this.salary = salary;
//   }
//   getDetails() {
//     console.log(person);
//   }
//   addPerson() {
//     let obj = {
//       name: this.name,
//       age: this.age,
//       department: this.department,
//       role: "worker",
//      salary: this.salary,
//     };
//     person.push(obj);
//     this.getDetails();
//   }
// }
// class student extends Person {
//   constructor(name, age, department) {
//     super(name, age);
//     this.department = department;
//     this.fees = 1000;
//   }
//   getDetails() {
//     console.log(person);
//   }
//   addPerson() {
//     let obj = {
//       name: this.name,
//       age: this.age,
//       department: this.department,
//       role: "student",
//       fee: this.fees,
//     };
//     person.push(obj);
//     this.getDetails();
//   }
// }

// let p1 = new Person("ali", 20);
// let p2 = new Person("omer",20)

// p1.getDetails();
// p2.getDetails();



let add = document.getElementById("add");
let person = []

add.addEventListener("click", () => {
    let name = document.getElementById("name");
    let age = document.getElementById("age");
    let p1 = new Person(name.value, age.value);
    p1.addPerson();
    p1.getDetails();
})

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getDetails() {
        console.log(person)
    }
    addPerson(){
        let Obj={
            name:this.name,
            age:this.age,
        }
        person.push(Obj);
    }
}