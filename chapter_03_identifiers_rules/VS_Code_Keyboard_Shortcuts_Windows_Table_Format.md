# VS Code Keyboard Shortcuts for Windows

A quick-reference guide to commonly used Visual Studio Code keyboard
shortcuts.

**Key notation:** `Ctrl` = Control, `Shift` = Shift, `Alt` = Alt.\
**Sequential shortcuts:** Press the first key combination, release it,
then press the second (for example, `Ctrl + K`, then `Ctrl + O`).

## 1. General

  Action                              Windows shortcut
  ----------------------------------- -----------------------------
  Show Command Palette                `Ctrl + Shift + P`
  Quick Open (find and open a file)   `Ctrl + P`
  New File                            `Ctrl + N`
  Open File                           `Ctrl + O`
  Open Folder                         `Ctrl + K`, then `Ctrl + O`
  Save                                `Ctrl + S`
  Save As                             `Ctrl + Shift + S`
  Close Editor                        `Ctrl + W`
  Reopen Closed Editor                `Ctrl + Shift + T`
  New Window                          `Ctrl + Shift + N`
  Open Settings                       `Ctrl + ,`
  Open Keyboard Shortcuts             `Ctrl + K`, then `Ctrl + S`

## 2. Editing and Formatting

  Action                                 Windows shortcut
  -------------------------------------- -----------------------------
  Cut Line (when no text is selected)    `Ctrl + X`
  Copy Line (when no text is selected)   `Ctrl + C`
  Move Line Up                           `Alt + Up`
  Move Line Down                         `Alt + Down`
  Copy Line Up                           `Shift + Alt + Up`
  Copy Line Down                         `Shift + Alt + Down`
  Delete Line                            `Ctrl + Shift + K`
  Insert Line Below                      `Ctrl + Enter`
  Insert Line Above                      `Ctrl + Shift + Enter`
  Indent Line                            `Ctrl + ]`
  Outdent Line                           `Ctrl + [`
  Format Document                        `Shift + Alt + F`
  Format Selection                       `Ctrl + K`, then `Ctrl + F`
  Undo                                   `Ctrl + Z`
  Redo                                   `Ctrl + Y`
  Find in Current File                   `Ctrl + F`
  Replace in Current File                `Ctrl + H`
  Find in Files                          `Ctrl + Shift + F`
  Replace in Files                       `Ctrl + Shift + H`

## 3. Comments

  Action                 Windows shortcut
  ---------------------- -------------------
  Toggle Line Comment    `Ctrl + /`
  Toggle Block Comment   `Shift + Alt + A`

### JavaScript comment examples

**Single-line comment:**

``` javascript
// This is a single-line comment
let name = "Alex";
```

**Multi-line comment:**

``` javascript
/*
 This is a multi-line comment.
 It can span several lines.
*/
let age = 25;
```

## 4. Selection and Navigation

  Action                           Windows shortcut
  -------------------------------- -----------------------
  Select All                       `Ctrl + A`
  Expand Selection                 `Shift + Alt + Right`
  Shrink Selection                 `Shift + Alt + Left`
  Go to Line                       `Ctrl + G`
  Go to Beginning of File          `Ctrl + Home`
  Go to End of File                `Ctrl + End`
  Go to Definition                 `F12`
  Peek Definition                  `Alt + F12`
  Rename Symbol                    `F2`
  Select Next Occurrence           `Ctrl + D`
  Add Cursor Above                 `Ctrl + Alt + Up`
  Add Cursor Below                 `Ctrl + Alt + Down`
  Add Cursor at Clicked Position   `Alt + Click`

## 5. Terminal

  -----------------------------------------------------------------------------------------------------------------------------------------------------------
  Action                              Windows shortcut or command
  ----------------------------------- -----------------------------------------------------------------------------------------------------------------------
  Show or Hide Integrated Terminal    ``` Ctrl + \`` | | Create a New Terminal | ```Ctrl + Shift +
                                      \``| | Clear PowerShell or Command Prompt | Type`cls`, then press`Enter`| | Run a JavaScript File with Node.js |`node
                                      filename.js\`

  -----------------------------------------------------------------------------------------------------------------------------------------------------------

## 6. Explorer, Search, and Panels

  Action                        Windows shortcut
  ----------------------------- --------------------
  Show Explorer                 `Ctrl + Shift + E`
  Show Search                   `Ctrl + Shift + F`
  Show Source Control           `Ctrl + Shift + G`
  Show Run and Debug            `Ctrl + Shift + D`
  Show Extensions               `Ctrl + Shift + X`
  Toggle Sidebar                `Ctrl + B`
  Toggle Panel                  `Ctrl + J`
  Split Editor                  `Ctrl + \\`
  Switch Between Open Editors   `Ctrl + Tab`

## 7. Coding Assistance

  Action                        Windows shortcut
  ----------------------------- ------------------------
  Trigger Suggestions           `Ctrl + Space`
  Trigger Parameter Hints       `Ctrl + Shift + Space`
  Quick Fix / Code Actions      `Ctrl + .`
  Rename Variable or Function   `F2`
  Go to Definition              `F12`
  Format JavaScript Document    `Shift + Alt + F`
  Toggle Comment                `Ctrl + /`

## 8. Useful JavaScript and npm Terminal Commands

  Purpose                        Command
  ------------------------------ -------------------------------
  Check Node.js version          `node -v`
  Check npm version              `npm -v`
  Run a JavaScript file          `node app.js`
  Install a package locally      `npm install package-name`
  Install a package globally     `npm install -g package-name`
  Install project dependencies   `npm install`

## 9. Top 10 Shortcuts to Learn First

  --------------------------------------------------------------------------------------------------------------
                           No. Action                Windows shortcut
  ---------------------------- --------------------- -----------------------------------------------------------
                             1 Open Command Palette  `Ctrl + Shift + P`

                             2 Quick Open            `Ctrl + P`

                             3 Save File             `Ctrl + S`

                             4 Toggle Line Comment   `Ctrl + /`

                             5 Format Document       `Shift + Alt + F`

                             6 Find                  `Ctrl + F`

                             7 Replace               `Ctrl + H`

                             8 Show or Hide Terminal ``` Ctrl + \`` | | 9 | Select Next Occurrence | ```Ctrl +
                                                     D`| | 10 | Rename Symbol |`F2\`
  --------------------------------------------------------------------------------------------------------------

## 10. How to Find or Change a Shortcut

    Step What to do
  ------ --------------------------------------------------------
       1 Open Visual Studio Code.
       2 Press `Ctrl + K`, then `Ctrl + S`.
       3 Search for an action, such as **Toggle Line Comment**.
       4 View the shortcut assigned to that action.
       5 Select the pencil icon to change the shortcut.

**Note:** These are the default Windows shortcuts in VS Code. Shortcuts
can vary if you use a different keyboard layout, change keybindings, or
install extensions. You can always check the current binding in
**Keyboard Shortcuts**.
