/**
 * Project settings
 */

export default {
  title: '欧比特后台管理系统',
  baseRequestUrl: 'http://192.168.1.136:8086/',
  // baseRequestUrl: getCurrentUrl(),
}

/**
 * 获取当前URL，仅支持#模式
 */
function getCurrentUrl() {
  let origin = location.origin
  let path = location.pathname

  path =
    '/' +
    path
      .split('/')
      .filter((p) => p && p.trim() && p.trim() !== 'index.html')
      .join('/')
  path = path.endsWith('/') ? path : path + '/'

  return origin + path
}
