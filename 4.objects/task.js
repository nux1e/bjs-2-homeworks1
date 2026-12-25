function Student(name, gender, age) {

this.name = name;

this.gender = gender;

this.age = age;

this.marks = [];

}

Student.prototype.setSubject = function (subjectName) {
    this.subject = subjectName;
}

Student.prototype.addMarks = function (...marksToAdd) {

  if (Array.isArray(this.marks)) {
    this.marks.push(...marksToAdd);
  }
}

Student.prototype.getAverage = function (average) {
  
     if (!this.marks || this.marks.length === 0) {
        return 0;
    }

    let sum = 0;

    for (let i = 0; i < this.marks.length; i++) {
        sum += this.marks[i];
    }

    return sum / this.marks.length;
    
}

Student.prototype.exclude = function (reason) {
    delete this.subject;
    delete this.marks;
    this.excluded = reason;
}

let student1 = new Student("Maya", "female", "18");

student1.setSubject("Math");

student1.addMarks(4, 4, 5, 4);

console.log(student1.getAverage());

console.log(student1);

let student2 = new Student("Yan", "male", "20");

student2.setSubject("Biology");


student2.exclude('плохая учёба');

console.log(student2);


