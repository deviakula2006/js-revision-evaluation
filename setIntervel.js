function mySetIntervel(callback,delay){
     let timerId={}
     function run(){
        timerId.id=setTimeout(()=>{
            callback();
            run();
        },delay)
     }
     run();
     return timerId;
}
function myClearIntervel(timerObj){
    clearTimeout(timerObj,id);
}