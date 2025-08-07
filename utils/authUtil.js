// create the regex for email validation which will return true if the email is valid

//this function validates email and returns true or false
const validateEmail=(email) => {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}
const validatedata =({email,username,password,name})=>{

    return new Promise((resolve,reject)=>{
        if(!email || !username || !password || !name){
            reject(new Error("All fields are required"));
        }
        if(username.length < 3 || username.length > 20){
            reject(new Error("Username must be between 3 and 20 characters"));
        }
        if(password.length < 6 || password.length > 1024){
            reject(new Error("Password must be between 6 and 1024 characters"));
        }
        if(!validateEmail(email)){
            reject(new Error("Invalid email format"));
        }
        
        resolve();
    })
}

module.exports={validateEmail,validatedata};