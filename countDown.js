function createCountdown(seconds,onTick,onComplete){
    let remaining = seconds;
    let timeId=null;
    let Paused=false;
    function start(){
        timeId=setInterval(()=>{
            if(!Paused){
                remaining--;
                onTick(remaining);

            }
            if(remaining<=0){
                clearInterval(timeId)
                onComplete();

            }
        },1000)
    }
    function pause(){
        Paused=true;

    }
    function resume(){
        paused=false;

    }
    start();
    return {
        pause,
        resume
    }
}
const timer= createCountdown(5,(time)=>console.log("Remaining,time"),
()=>console.log("Countdown Complete"));