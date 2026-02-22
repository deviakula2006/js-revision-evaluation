async function runSequential(tasks,delay){
const results =[];
for(let i=0;i<tasks.length;i++){
    try{
        const result =await tasks[i]();
        results.push(result);
      if(i<tasklength-1){
        await new Promise(resolve=> setTimeout(resolve.delay))
      }
    }
    catch(error){
        console.error("Task failed",error)
        break;
    }
}
return result;
}