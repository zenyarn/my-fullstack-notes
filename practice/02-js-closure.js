/**
 * 练习 02：JavaScript 闭包
 *
 * 使用方法：node practice/02-js-closure.js
 */

// ============================================
// 练习 1：计数器工厂
// ============================================

// 写一个 createCounter 函数，接收初始值 start（默认 0）
// 返回一个对象，包含三个方法：
//   increment() — 加1并返回当前值
//   decrement() — 减1并返回当前值
//   getCount()  — 返回当前值
//
// 关键：外部无法直接修改 count，只能通过这三个方法操作

// TODO(human): 实现 createCounter

const createCounter = (start = 0) => {
  let count = start
  return {
    increment() {
      return ++count
    },
    decrement() {
      return --count
    },
    getCount() {
      return count
    }
  }
}


const c = createCounter(10);
console.log(c.increment()); // 11
console.log(c.increment()); // 12
console.log(c.decrement()); // 11
console.log(c.getCount());  // 11


// ============================================
// 练习 2：修复闭包陷阱
// ============================================

// 下面的代码期望输出 0, 1, 2，但实际输出 3, 3, 3
// 用两种方式修复它（不要删除 setTimeout）

// 方式 A：只改一个关键字
// for (var i = 0; i < 3; i++) {
//   setTimeout(() => console.log('A:', i), 0);
// }
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log('A:', i), 0);
}

// 方式 B：用 IIFE（立即执行函数）包裹，保持 var 不变
// TODO(human): 改写下面的循环
for (var j = 0; j < 3; j++) {
  // setTimeout(() => console.log('B:', j), 0);
  ( function(index) {
    setTimeout(() => {
      // console.log('B:', j)
      console.log('B:', index)
    }, 0)
  })(j)
}

// ============================================
// 练习 3：缓存函数（实用闭包）
// ============================================

// 写一个 createCache 函数，返回一个带缓存的计算函数
// - 接收一个 computeFn 作为参数（耗时计算）
// - 返回的函数：如果同样的参数之前算过，直接返回缓存结果
// - 提示：用对象 {} 做缓存存储

// TODO(human): 实现 createCache
function createCache(fn) {
  const cache = new Map()

  return function(...args) {
    const key = args.toString()
    if (cache.has(key))
      return cache.get(key)
    const result = fn(...args)
    cache.set(key, result)
    return result
  }
}

// 测试
const slowSquare = createCache((n) => {
  console.log(`  计算 ${n} 的平方...`); // 相同参数只应打印一次
  return n * n;
});

console.log(slowSquare(4));  // 打印"计算..."，输出 16
console.log(slowSquare(4));  // 不打印"计算..."，直接输出 16（命中缓存）
console.log(slowSquare(5));  // 打印"计算..."，输出 25
console.log(slowSquare(5));  // 不打印"计算..."，直接输出 25
