let flag=true;
function serverStatus(){
    const button= document.getElementById('serverButton')
    const serverP=document.getElementById('serverP')
    if(flag==true){
        document.getElementById('serverP').style.color='green'
        serverP.innerHTML='The server is running!!'
        button.innerHTML='Stop server';
        flag=false;
    }
    else{
        document.getElementById('serverP').style.color='red'
        serverP.innerHTML='The server is stoped!!'
        button.innerHTML='Start server';
        flag=true;
    }
}