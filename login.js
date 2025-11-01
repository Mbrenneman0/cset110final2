let users = [];
let loginOverlay = document.getElementsByClassName("login-overlay")[0];

alert("WARNING: Do not use any passwords that are associated with your real accounts\n\nThis is not a secure website. Passwords on this site could be stored unsecurely on the local cache.\n\nThis is purely to demonstrate functional page layouts.");

class User{
    constructor(username, email, password)
    {
        this.username = username;
        this.email = email;
        this.password = password;
    }
}

function newUser(form)
{
    let username = form.elements["username"].value;
    let email = form.elements["email"].value;
    let password = form.elements["password"].value;
    let confirm = form.elements["confirm"].value;

    if(password === confirm)
    {
        users.push(new User(username, email, password));
        alert("Account has now been created. Please log in!");
        flip();
    }
    else
    {
        window.alert("password confirmation does not match");
    }
}

function logIn(form)
{
    let username = form.elements["username"].value;
    let password = form.elements["password"].value;

    let accountExists=false
    let i=0
    
    while(i<users.length)
    {
        if(users[i].username === username)
        {
            accountExists = true
            break;
        }
    }

    if(accountExists)
    {
        if(users[i].password === password)
        {
            allowAccess(users[i])
        }
        else
        {
            window.alert("Password does not match!")
        }
    }
    else
    {
        window.alert("Username does not exist!")
    }
}

function allowAccess(user)
{
    loginOverlay.classList.replace("active", "inactive");
    setTimeout(() => {loginOverlay.remove()}, 1000);
}