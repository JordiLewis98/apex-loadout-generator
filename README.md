1. Install Node.js
Node.js is what lets you run the app on your computer.

Go to https://nodejs.org
Click the big "LTS" download button (the one on the left)
Open the downloaded file and follow the install steps — just keep clicking Next

2. Install Git
Git is what lets you download the project from GitHub.

Go to https://git-scm.com
Click "Download for Windows" (or Mac if you're on one)
Open the downloaded file and follow the install steps — the default options are fine
----------------------------------------------------------------------------------------------
Downloading the Project

Open Command Prompt on Windows
   cd Desktop

Then type this and press Enter to download the project (replace the URL with the actual GitHub link):

   git clone https://github.com/jordi/apex-loadout-generator

Move into the project folder:

   cd apex-loadout-generator

Installing the App

Still in the same window, type this and press Enter:

npm install

This downloads everything the app needs to run. You'll only ever need to do this once.
----------------------------------------------------------------------------------------------

Running the App
Type this and press Enter:

node server.js
You should see:
Server running at http://localhost:3000
Now open your browser and go to http://localhost:3000 — the app will be there!