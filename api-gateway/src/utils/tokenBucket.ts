export class TokenBucket {

 tokens: number
 capacity: number

 constructor(capacity: number) {
  this.capacity = capacity
  this.tokens = capacity
 }

 consume() {

  if (this.tokens > 0) {
   this.tokens--
   return true
  }

  return false
 }
}