function createRateLimiter(limit,interval){
    let callCount=0;
    setInterval(()=>{
           callCount=0;
    },interval);
    return function(){
        if(callCount<limit){
            callCount++
            console.log("call allowed")
            return true
        }
        else{
            console.log("Rate limit exceeded")
            returnfalse
        }
    }
}