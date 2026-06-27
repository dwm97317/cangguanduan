import {requestApi} from './request.js'
//登录
export function getUser(data) {
  return requestApi({
    url: 'user',
    method: 'post',
    data:data,
  })
}
