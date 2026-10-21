First create the TS file and use use the command for merging and jointing the TS and JS file Which used to worktogeter.
THIS IS THE CODES OR COMMANDS FOR INSTALLING THE FILE MANUALLY IN THE REQUIRED FILES

The Command prompt becomes ------------------->
<!-- tsc -init -->
<!-- tsc ./(tsFileName) -->
This is for install the package.json file in the folder
<!-- npm init -y -->
This is used for installing the axios files in the required file 
<!-- npm init axios  -->
This command is used for install ExpressJS
<!-- npm i express -->

By default the teconfig.json is set "tadrget" to es-2016 so convert it to the "ES6" for the arrow function latest

And Bydefault it compile all the file at a time 

If we want to compile a perticular file at a time the process becomes -------------------->

open the tsconfig.json then add that file which you want to compile in the forat of 

<!-- "files": ["TSfilename"] -->
This is used for compiling the TS file which is pladced inside the src folder.
<!-- "include" : ["src/**/*"] -->
This is used for Ignoring the file which we don't want to compile at that time 
<!-- "exclude" : ["src/(tsFilename)"] -->
This is used for compile files which is placed inside the disc folder 
<!-- "outDir": "./dist" -->