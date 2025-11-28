let btn =document.querySelector("#btn")     
let content=document.querySelector("#content")
let voice=document.querySelector("#voice")


function speak(text){
let text_speak=new SpeechSynthesisUtterance(text)
text_speak.rate=1   //how fast the voice speaks.
text_speak.pitch=1  //how high/low the voice sounds.
text_speak.volume=2
text_speak.lang="en-GB"
window.speechSynthesis.speak(text_speak)//makes the computer speak.

}
function wishMe(){                   
     let day=new Date()             //Creates a new Date object,  *This contains the current date and time of your computer
     let hours=day.getHours()       //(getHours() gives the current hour (in 24-hour format).)
     if(hours>=0 && hours<12){
        speak("good morning,have a nice day ...thank you")
     }
     else if(hours>=12 && hours<16){
        speak("good afternoon")
     }else{
        speak("good evening")
     }
}
window.addEventListener('load',()=>{
    wishMe()                 //whenever you call wishMe(), your assistant will check the current time and greet you accordingly.
})


let speechRecognition= window.SpeechRecognition|| window.webkitSpeechRecognition   
let recognition =new speechRecognition();

//onresult is an event handler.
//It is triggered when the speech recognition API successfully converts your speech into text.
//The event object contains all the recognition results.

//This is for debugging. If Developer Tools are open in the browser, code execution will pause here.
//event.resultIndex → tells which recognition result is currently returned.
//[currentIndex] → selects the latest recognized sentence.
//[0] → first alternative (highest confidence).
//.transcript → actual text string of what you spoke.
 recognition.onresult = (event) => {
   debugger;
   let currentIndex = event.resultIndex
   let transcript = event.results[currentIndex][0].transcript
   content.innerText = transcript                    //Displays the recognized text inside the HTML element with id="content".
   takecommand(transcript.toLowerCase())
}



btn.addEventListener("click",()=>{     
   recognition.start();               //recognition.start() → Start listening||begins listening to your microphone.
   btn.style.display="none";
   voice.style.display="block";
});

//takecommand====
//UI Control → Show button again and hide the voice animation.
//Command Detection → Checks if the recognized text contains specific keywords (like "hello", "youtube", "time").

 function takecommand(message){         
   btn.style.display="flex";
   voice.style.display="none";

   if (message.includes("hello")||message.includes("hey")){
speak("hello sir, what can i help you?");
   }
   else if(message.includes("who are you")){
      speak("i am virtual assistant , created by Subodh sir")
   }
   else if(message.includes("youtube")){
      speak("opening  youtube by subodh sir")
      window.open("https://www.youtube.com")
   }
   else if(message.includes("instagram")){
      speak("opening instagram")
      window.open("https://www.instagram.com")
   }
   else if(message.includes("open google")){
      speak("opening google")
      window.open("https://www.google.com")
   }
   else if(message.includes("open sarkari result")){
      speak("opening sarkari result")
      window.open("https://www.sarkariresult.com")
   }
   else if(message.includes("open facebook")){
      speak("opening facebook")
      window.open("https://www.facebook.com")
   }
   else if(message.includes("open whatsapp")){
      speak("opening whatsapp")
      window.open("whatsapp://")
   }
   else if(message.includes("time")){
      let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
      speak(time)
   }
   else if(message.includes("date")){
      let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short"})
      speak(date)
   }
   else{
      let query = message.replace("shipra","").replace("shifra","")
let finalText = "this is what I found on internet regarding " + query;
speak(finalText)
window.open(`https://www.google.com/search?q=${query}`)
   }
 }


//What is document.querySelector?
// (It is a JavaScript DOM method used to select an HTML element.
// It returns the first element that matches the given CSS selector.)


 //What is SpeechSynthesisUtterance?
// ( SpeechSynthesisUtterance is a JavaScript Web Speech API interface.
// It is used to convert text into speech.
// When you create an object with it, you can control voice, pitch, rate, volume, and language.)


//What is window.speechSynthesis.speak()?
// (speechSynthesis is a Web Speech API provided by the browser.
// The method .speak() is used to make the computer speak aloud.
// It takes a SpeechSynthesisUtterance object as input (the text + settings).)

//What is window.addEventListener?
// addEventListener is a method in JavaScript used to attach an event handler to an element.
// When you use it with window, it listens for events on the whole browser window.
// Example events: "load", "resize", "scroll", "click", "keydown", etc.

//What is speechRecognition()?
// speechRecognition() (actually SpeechRecognition or webkitSpeechRecognition) is a constructor provided by the Web Speech API.
// When you write new speechRecognition(), it creates a new speech recognition object.
// This object can listen to the user’s voice and convert it into text.
  

//(*) .includes() is a JavaScript string method.
//It checks if a given substring (word/phrase) is present inside a bigger string.
//Returns:
//true → if the word exists.
//false → if the word does not exist.