let currentSong=0;

const music= document.querySelector('#audio');
const seekbar= document.querySelector('.seek-bar');
const songname= document.querySelector('.song-name');
const artist= document.querySelector('.artist');
const boxdisk= document.querySelector('.box-disk');
const btnplay= document.querySelector('.btn-play');
const currenttime= document.querySelector('.current-time');
const musictime= document.querySelector('.music-time');
const controls= document.querySelector('.controls');
const btnback= document.querySelector('.btnback');
const btnnext= document.querySelector('.btnnext');
const volume= document.querySelector('.volume');

btnplay.addEventListener('click',()=>{
    if(btnplay.className.includes('pause')){
        music.play();
    }else{
        music.pause()
    }
    btnplay.classList.toggle('pause');
    boxdisk.classList.toggle('play');
});

const setSong=(i)=>{
    seekbar.value = 0;
    let song = songs[i];
    currentSong=i;
    music.src=song.path;
    songname.innerHTML= song.name;
    artist.innerHTML=song.artist;
    boxdisk.style.backgroundImage=`url('${song.image}')`;

    currenttime.innerHTML='00:00';
    setTimeout(()=>{
    seekbar.max=music.duration;
    musictime.innerHTML=formatTimes(music.duration);
    },300);
}
setSong(0);

const formatTimes=(time)=>{
    let min=Math.floor(time / 60);
    let sec= Math.floor(time % 60);
    if(min<10){
        min=`0${min}`;
    }
    if(sec<10){
        sec=`0${sec}`;
    }
    return `${min}:${sec}`
}
setInterval(()=>{
    seekbar.value=music.currentTime;
    currenttime.innerHTML= formatTimes(music.currentTime);
    if(Math.floor(music.currentTime)== Math.floor(seekbar.max)){
        btnnext.click();
        btnplay.classList.toggle('pause');
        boxdisk.classList.toggle('play');
        music.play();
    }
},500);

seekbar.addEventListener('change',()=>{
    music.currentTime=seekbar.value;
});

btnnext.addEventListener('click',()=>{
    if(currentSong>= songs.length-1){
        currentSong=0;
    }else{
        currentSong++;
    }
    setSong(currentSong);
    btnplay.click();
});

btnback.addEventListener('click',()=>{
    if(currentSong<= 0){
        currentSong=songs.length-1;
    }else{
        currentSong--;
    }
    setSong(currentSong);
    btnplay.click();
});

volumeSlider.addEventListener('input', function() {
    audio.volume = volumeSlider.value;
  });