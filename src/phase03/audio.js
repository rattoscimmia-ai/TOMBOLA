T.audio=(()=>{
 function play(number,settings){if(settings.sound){try{const Audio=window.AudioContext||window.webkitAudioContext;if(Audio){let ctx=new Audio(),osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=660;gain.gain.setValueAtTime(.04,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.2);osc.onended=()=>ctx.close()}}catch(_){}}
 if(settings.voice){try{const synth=window.speechSynthesis,Voice=window.SpeechSynthesisUtterance;if(!synth||!Voice)return;const voice=synth.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith('it'));if(!voice)return;const utterance=new Voice(String(number));utterance.voice=voice;synth.speak(utterance)}catch(_){}}}
 return {play};
})();
