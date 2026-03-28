/**
 * 练习 04：JavaScript 异步编程
 *
 * 使用方法：node practice/04-js-async.js
 */

// ============================================
// 练习 1：模拟 API 请求
// ============================================

// 这是一个模拟的异步函数（假装从服务器获取数据）
function mockFetch(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === '/api/user') {
        resolve({ id: 1, name: '小明', age: 20 })
      } else if (url === '/api/posts') {
        resolve([
          { id: 1, title: '学习 JavaScript' },
          { id: 2, title: '学习 React' },
        ])
      } else {
        reject(new Error(`404: ${url} not found`))
      }
    }, 500)
  })
}

// 用 async/await 写一个 getUserInfo 函数：
// 1. 请求 /api/user 获取用户信息
// 2. 请求 /api/posts 获取文章列表
// 3. 返回 { user, posts }
// 4. 用 try/catch 处理错误

// TODO(human): 实现 getUserInfo

async function getUserInfo() {
  try {
    const user = await mockFetch('/api/user')
    const posts = await mockFetch('/api/posts')
  
    return {
      user,
      posts
    }
  } catch (err) {
    console.error(err)
  }
}


// 测试
async function test1() {
  const result = await getUserInfo()
  console.log('用户:', result.user.name)      // 小明
  console.log('文章数:', result.posts.length)  // 2
}
test1()


// ============================================
// 练习 2：并行请求
// ============================================

// 练习1中两个请求是串行的（一个完成后才发下一个）
// 用 Promise.all 改写，让两个请求并行执行，提高效率

// TODO(human): 实现 getUserInfoFast

async function getUserInfoFast() {
  try {
    const [user, posts] = await Promise.all([
      mockFetch('/api/user'),
      mockFetch('/api/posts')
    ])

    return {user, posts}
  } catch (err) {
    console.error(err)
  } 
}

async function test2() {
  console.time('并行')
  const result = await getUserInfoFast()
  console.timeEnd('并行')  // 应该约 500ms，而非 1000ms
  console.log('快速获取:', result.user.name, result.posts.length)
}
setTimeout(() => test2(), 1500) // 等test1完成后再跑
