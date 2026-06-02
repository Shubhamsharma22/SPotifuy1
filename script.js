let currentsong = new Audio()
let pp = document.getElementById("play");
let songs;
let songs1;
let folders = ["Bilal","Amrinder Gill","songs"]
let r; 
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}



// async function getsongs()
// {
// let a = await fetch("http://127.0.0.1:3000/songs/")
// let response = await a.text()
// let div = document.createElement("div")
// div.innerHTML= response
// let songs = []
// console.log(songs)
// let as = div.getElementsByTagName("a")

// for (let index = 0; index < as.length; index++) {
//     const element = as[index];
//         if(element.href.endsWith(".mp3")){
// songs.push(element.href.split("%5Csongs%5C")[1])
    
// }
// }
// return songs



// }

async function getsongs(folder)
{
// r=folder[0]    

let a = await fetch(`./${folder}/info.json`);

let response = await a.json()
console.log(response)
// let div = document.createElement("div")
// div.innerHTML= response

// let as = div.getElementsByTagName("a")
songs = []
for (let index = 0; index < response.length; index++) {
//     const element = as[index];
//         if(element.href.endsWith(".mp3")){
// // // console.log(element.href)
            // songs.push(element.href.split("%20HD%20")[1])
songs.push(`./${folder}/${response[index]}`);
 console.log(songs)         
}




return songs

}






const playMusic = (track,ispaused=false)=>{
    // currentsong.src="/Bilal/"+track
currentsong.pause()
    currentsong.src=track
    currentsong.load()
    // console.log(currentsong.src)
    document.querySelector(".circle").style.left="0%"
    if(!ispaused){
        currentsong.play()
        pp.src="pause.svg"
    }

    else{
        currentsong.pause()
        pp.src="play.svg"
    }
    
    let displayName = track.split("/").pop().replaceAll("%20", " ");
document.querySelector(".songnaam").innerHTML= displayName
document.querySelector(".duration").innerHTML= "00:00/00:00"

}







async function main() {
     songs = await getsongs("Amrinder Gill")
     UI(songs)
    playMusic(songs[0],pause=true)
 
 function UI(params) {
    
 
    let diy = document.querySelector(".songname").getElementsByTagName("ul")[0]
    diy.innerHTML=""
for (const song of songs) {
let params = song.split("/").pop().replaceAll("%20", " ");
    diy.innerHTML=diy.innerHTML+`            <li>
<div class="songie" data-url="${song}">
            <div class="songinfo">${params}</div>
            <div class="artistinfo">Shubham</div>
            
          <img class="hom" src="play.svg">  
          </div>
          </li>`    
}

    
//     var audio = new Audio("/songs/"+songs[0])
// // audio.play()

// audio.addEventListener("loadedmetadata",()=>{
//     let duration = audio.duration
//     console.log(audio.src)
// })

Array.from(document.querySelector(".songname").getElementsByTagName("li")).forEach((e)=>{
    e.addEventListener("click",()=>{
let trackUrl = e.querySelector(".songie").getAttribute("data-url");

playMusic(trackUrl)

})
})
 }

pp.addEventListener("click",()=>{




    if(currentsong.paused)
{
    currentsong.play()
    pp.src="pause.svg"
}

else{
    currentsong.pause()
    pp.src = "play.svg"
}


})

currentsong.addEventListener("timeupdate",()=>{
    document.querySelector(".duration").innerHTML=`${secondsToMinutesSeconds(currentsong.currentTime)}/${secondsToMinutesSeconds(currentsong.duration)}`
})


document.querySelector(".seek").addEventListener("click",e=>{
 let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;  
 
    document.querySelector(".circle").style.left= percent+"%"
    currentsong.currentTime=((currentsong.duration)*percent)/100
})

previous.addEventListener("click",()=>{
    let ind = songs.indexOf(currentsong.src)
    if(ind>0){
playMusic(songs[ind-1])    
    }
})

next.addEventListener("click",()=>{
    let ind = songs.indexOf(currentsong.src.split("%5Csongs%5C")[1])
    if(ind<songs.length-1){
playMusic(songs[ind+1])    
    }
})


document.querySelector(".log").addEventListener("click",()=>{
    document.querySelector(".left").style.display ="block"
})


document.querySelector(".play").addEventListener("click",async()=>{
songs = await getsongs("Bilal"); // Fetch Bilal songs
                  // Update the sidebar list
    
                  playMusic(songs[0]);
                  UI(songs)
})

// document.querySelector(".play").addEventListener("click",async()=>{
//     // r: folders[2]   

//     songs=await getsongs("Songs")
// // console.log(songs)    
//     playMusic(songs[0])
// })
  document.querySelector(".play2").addEventListener("click",async()=>{
songs = await getsongs("songs"); // Fetch Bilal songs
                  // Update the sidebar list
    
                  playMusic(songs[0]);
                  UI(songs)
})
  document.querySelector(".hom").addEventListener("click",()=>{
    playMusic(songs)
  })

}
main()