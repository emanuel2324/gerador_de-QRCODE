async function permitteCharacters() {
    let permitte = [];
    if(process.env.UPPPERCASE_LETTERS === "true"){
        permitte.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }

    if (process.env.LOWERCASE_LETTERS === "true"){
        permitte.push(..."abcdefghijklmnopqrstuvwxyz");
    }

    if (process.env.NUMBERS === "true"){
        permitte.push(..."0123456789");
    }

    if (process.env.SPECIAL_CHARACTERS === "true"){
        permitte.push(..."@#%&$");
    }

    return permitte;
}


async function handle(){
    let characters = []
    let password = ""
    const passwordLength = process.env.PASSWORD_LENGTH 
    characters = await permitteCharacters();
    

    for(let i = 0; i< passwordLength; i++){
        const index = Math.floor(Math.random() * characters.length)
        password += characters[index];
    }
    return password;
}

export default handle;