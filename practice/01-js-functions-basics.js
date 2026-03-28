/**
 * 练习 01：JavaScript 函数基础
 *
 * 学习目标：熟悉三种函数定义方式和参数处理
 *
 * 使用方法：在终端运行 node practice/01-js-functions-basics.js
 * 每完成一个练习，取消对应 console.log 的注释来验证结果
 */

// ============================================
// 练习 1：函数声明
// ============================================

// 用「函数声明」写一个 greet 函数
// 接收 name 参数，返回 "你好，{name}！"
// 例如：greet("小明") 返回 "你好，小明！"

// TODO(human): 在这里写你的 greet 函数

// const greet = (name) => {
//   return `你好, ${name}！`
// }
function greet(name) {
  return `你好 ${name}！`
}

console.log(greet("小明"));    // 期望输出：你好，小明！
console.log(greet("Alice"));   // 期望输出：你好，Alice！


// ============================================
// 练习 2：箭头函数
// ============================================

// 用「箭头函数」写一个 multiply 函数（尽量用最简写的形式）
// 接收两个参数 a, b，返回它们的乘积

// TODO(human): 在这里写你的 multiply 函数

const multiply = (a, b) => {
  return a * b;
}

console.log(multiply(3, 4));   // 期望输出：12
console.log(multiply(-2, 5)); // 期望输出：-10


// ============================================
// 练习 3：默认参数 + 箭头函数
// ============================================

// 用箭头函数写一个 createUser 函数
// 接收 name 和 age（默认值 18）
// 返回一个对象 { name, age }
// 提示：箭头函数返回对象要用 () 包裹

// TODO(human): 在这里写你的 createUser 函数

// const createUser = (name, age = 18) => 
//   (
//     name,
//     age
//   )

const createUser = (name, age = 18) => ({name, age})

console.log(createUser("小红", 25));  // 期望输出：{ name: '小红', age: 25 }
console.log(createUser("小蓝"));      // 期望输出：{ name: '小蓝', age: 18 }


// ============================================
// 练习 4：理解提升（Hoisting）
// ============================================

// 不要运行！先用眼睛看，预测下面代码的输出结果
// 然后取消注释运行，看看你猜对了没有

console.log("--- 提升测试 ---");
console.log(typeof funcA);  // 预测：function
console.log(typeof funcB);  // 预测：function ×，正确答案：undefined

function funcA() { return "A"; }
var funcB = function() { return "B"; };


// ============================================
// 练习 5：综合 — 数组处理
// ============================================

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 5a. 用箭头函数 + filter，筛选出所有偶数
// TODO(human): const evens = ...
const evens = numbers.filter((num) => num % 2 === 0)

console.log(evens);  // 期望输出：[2, 4, 6, 8, 10]

// 5b. 用箭头函数 + map，把每个数字变成它的平方
// TODO(human): const squares = ...
const squares = numbers.map(num => num * num)

console.log(squares);  // 期望输出：[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

// 5c. 用箭头函数 + reduce，计算所有数字的总和
// TODO(human): const sum = ...
const sum = numbers.reduce((ret, num) => ret += num, 0)

console.log(sum);  // 期望输出：55
