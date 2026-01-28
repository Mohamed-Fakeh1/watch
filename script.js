setInterval( function(){
    let m=new Date()
    let hour=m.getHours()
    let minutes=m.getMinutes()
    let seconds=m.getSeconds()

    if(hour<=12){
        document.getElementById(`clock`).innerHTML=`${hour} : ${minutes} : 
        ${seconds} AM`
    }
    else{
        hour-=12
        document.getElementById(`clock`).innerHTML=`${hour} : ${minutes} : 
        ${seconds} PM`
    }
} )