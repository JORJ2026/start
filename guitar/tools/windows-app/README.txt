ManicRulesGuitar 1.0 (Official Release 1) for Windows - local server
Produced by Jack Orville Rose Jr.

HOW TO INSTALL OR RUN
1. Right-click the zip and choose "Extract All...", then open the extracted folder.
   (Do not run anything from inside the zip.)
2. Double-click Install-ManicRulesGuitar.bat and pick a number:
     1  Run now, without installing (portable - runs from this folder)
     2  Install for this user (copies to %LOCALAPPDATA%\Programs\ManicRulesGuitar,
        adds Desktop and Start menu shortcuts - no administrator rights needed)
     3  Install, then run
     4  Run the installed copy
     5  Open the app in the browser (if it is already running)
     6  Open Theta (3D) in the browser
     7  Uninstall (removes the program folder and shortcuts)
     8  Exit
   You can also just double-click ManicRulesGuitar.exe to run it without installing.

WHAT HAPPENS WHEN IT RUNS
A small ManicRulesGuitar window opens and your browser opens the app at http://127.0.0.1:8642/
  Beta:   http://127.0.0.1:8642/beta/
  Theta:  http://127.0.0.1:8642/theta/  (3D instruments, Beta menu, inspection & setup, MP4/FLV video)
Click OK in the small window to stop the app. Everything runs on this computer only.

IF WINDOWS BLOCKS IT
The exe is not code-signed. If "Windows protected your PC" appears, click "More info" > "Run anyway".
The .bat removes the downloaded-file block automatically. Some antivirus programs ask the first time.
If port 8642 is already in use (the app is already running), the exe just opens the browser.

NOTES
Cross-built on Linux from the Go source in tools/windows-app of the repository; the server was tested
on Linux with the same code. It has not been run on a Windows machine here.
