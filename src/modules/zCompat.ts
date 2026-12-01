/**
 * Zotero 8+ 移除了 Zotero.Promise，此模块提供等价的原生实现，
 * 让基于 Zotero 6/7 的插件代码可在 Zotero 8/9/10 上运行。
 */

/** 等价于 Zotero.Promise.delay(ms) */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/** 等价于 Zotero.Promise.defer()，返回 { promise, resolve, reject } */
export function defer<T = any>() {
  let resolve!: (value: T | PromiseLike<T>) => void
  let reject!: (reason?: any) => void
  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

/** 等价于 Zotero.Promise.coroutine(generatorFn) */
export function coroutine<T = any>(generatorFn: (...args: any[]) => Generator<any, T, any>) {
  return function (this: any, ...args: any[]): Promise<T> {
    return new Promise((resolve, reject) => {
      const gen = generatorFn.apply(this, args)
      function step(key: 'next' | 'throw', value?: any) {
        let result: IteratorResult<any, T>
        try {
          result = gen[key](value)
        } catch (e) {
          reject(e)
          return
        }
        if (result.done) {
          resolve(result.value)
        } else {
          Promise.resolve(result.value).then(
            v => step('next', v),
            e => step('throw', e)
          )
        }
      }
      step('next')
    })
  }
}

export default { delay, defer, coroutine }
