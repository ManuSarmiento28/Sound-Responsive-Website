## Sound Responsive Website


The website uses the microphone as input. When the user makes sound, the image reacts by changing size, rotation, and brightness.
Files
- index.html = webpage structure
- style.css = webpage design
- script.js = microphone input and animation


How it works
The project uses the Web Audio API.

When the user clicks the button:
1. the browser asks for microphone permission
2. the microphone audio is captured
3. the sound level is analyzed
4. the image and other page elements react in real time

Visual reaction
- the image gets bigger
- the image rotates a little
- the image becomes brighter
- the background color changes
- the bars move up and down


What I learned
I learned how to use microphone input in JavaScript and connect sound data to visual changes on a webpage.

Challenges
One challenge was making sure the microphone permission worked correctly. Another challenge was making the sound reaction visible but still smooth.

Future improvements
In the future, I would like to add more visual effects, more than one image, and different reactions depending on the type of sound.