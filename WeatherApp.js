import readline from "readline";
import fs from "fs";
import chalk from "chalk";
import https from "https";

const rl= readline.createInterface({
    input: process.stdin,
    output: process.stdout
});



const apiKey = 'b0be281538f4f781899f39549e5d214c';
const Base_Url = 'https://api.openweathermap.org/data/2.5/weather';



const currentCondition=(address)=>{
    return `${Base_Url}?q=${address}&appid=${apiKey}&units=metric`;
   // return url;
}


const weathercheck=()=>{
    rl.question("Enter the address's name: ", (address)=>{
        const url = currentCondition(address);
        console.log(chalk.blue(`🔗 Requesting from: ${url}`));
        let data ="";

        https.get(url, (info)=>{
            info.on('data', (chunk)=>{
                data += chunk;
            })

            info.on('end', ()=>{
                const result =  JSON.parse(data);
                if(result.main && result.weather){
                    console.log("\nWeather Information !!\n");
                    console.log(result.main.temp);
                }
                else{
                    console.log("\nThe given address isnot recorgonized.");
                }
                rl.close();
            })

    })
    
        })
   

}


weathercheck();

