let name = 'Daniil'
let age = 23
console.log('Меня зовут ' + name + ", мне " + age + 'лет')
let hours = 14 
if(hours < 12){
  console.log("Доброе утро воин")
}
else if(hours < 18) {
  console.log("День в разгаре, пора кодить ")
}
else{
  console.log("Вечер, но работа не ждет")
}
function greet(name){
  console.log("Привет "+ name + '!' + " Ты сегодня молодец!")
}
greet("Vergil")
greet("Daniil")
function power(name, level){
  if(level > 9000){
    console.log(name + '- это монстр')
  }
  else if(level > 5000){
    console.log(name + '- это серьезный боец')
  }
  else {
    console.log(name + '- еще только учится ')
  }
 
}
power("Vergil", 15000)
power("Dante", 7000)
power("Ты", 1)