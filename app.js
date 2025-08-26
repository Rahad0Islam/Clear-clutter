const express=require('express');
const port =3000;
const fs=require('fs');
const app=express();

//Get the current script directory
let dir_path=__dirname;
//Read all files and folders in this directory
let files=fs.readdirSync(dir_path);

for (let index = 0; index < files.length; index++) {
    const element = files[index];
    let extall=element.split('.');
    let ext=extall[Math.max(extall.length-1,1)];
  
    if(ext){
      let currdir=`${dir_path}//${ext}`;
      //Create a folder for each file extension (if not js/json)
      if(!fs.existsSync(currdir) && ext!='js' && ext!='json')fs.mkdirSync(currdir);
       
      //Move the file into its corresponding folder
      let Old=`${dir_path}//${element}`;
      let New =`${currdir}//${element}`;
      if(fs.existsSync(currdir))
      fs.renameSync(Old,New);
    }
  }


 console.log("Files have been arranged by extension!");
