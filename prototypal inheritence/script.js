
function User(name, email) {
    this.name = name;
    this.email = email;
}
User.prototype.login = function () {
    console.log(this.name + " logged in");
};
function Student(name, email, rollNo) {
    User.call(this, name, email);
    this.rollNo = rollNo;
}
Student.prototype = Object.create(User.prototype);
Student.prototype.constructor = Student;
Student.prototype.registerEvent = function () {
    console.log(this.name + " registered for event");
};
function Organizer(name, email, department) {
    User.call(this, name, email);
    this.department = department;
}
Organizer.prototype = Object.create(User.prototype);
Organizer.prototype.constructor = Organizer;

Organizer.prototype.createEvent = function () {
    console.log(this.name + " created an event");
};
let s1 = new Student("Sandeep", "sandeep@gmail.com", 101);
let o1 = new Organizer("Chandhini", "chandhu@gmail.com", "CSE");
console.log("Student Details:");
console.log(s1.name);
console.log(s1.email);
console.log(s1.rollNo);
s1.login();
s1.registerEvent();
console.log("\nOrganizer Details:");
console.log(o1.name);
console.log(o1.email);
console.log(o1.department);
o1.login();
o1.createEvent();
