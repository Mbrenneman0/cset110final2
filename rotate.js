let container = document.getElementsByClassName("container")[0];
let logInCard = document.getElementById("login");
let registerCard = document.getElementById("register");

function flip()
{
    if(container.style.transform !== "rotateY(180deg)")
    {
        container.style.transform = "rotateY(180deg)"
    }
    else
    {
        container.style.transform = "";
    }
}

