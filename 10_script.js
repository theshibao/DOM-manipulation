document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("filterContent").style.display = "none";
    document.getElementById("newContent").style.display = "none";

});//hide both menus when the page first loads

function showFilter(){

    document.getElementById("filterContent").style.display = "block";
    document.getElementById("newContent").style.display = "none";

}//shows filter menu, hides add form

function showAddNew(){

    document.getElementById("filterContent").style.display = "none";
    document.getElementById("newContent").style.display = "flex";

}//shows add article form, hides filter menu

function filterArticles(){

    let opinionOn = document.getElementById("opinionCheckbox").checked;
    let recipeOn = document.getElementById("recipeCheckbox").checked;
    let updateOn = document.getElementById("updateCheckbox").checked;

    let allArticles = document.querySelectorAll("#articleList article");

    allArticles.forEach(function(a){

        if(a.classList.contains("opinion")){
            a.style.display = opinionOn ? "block" : "none";
        }

        if(a.classList.contains("recipe")){
            a.style.display = recipeOn ? "block" : "none";
        }

        if(a.classList.contains("update")){
            a.style.display = updateOn ? "block" : "none";
        }

    });
}//hides/shows articles depending on checkbox state

function addNewArticle(){

    let title = document.getElementById("inputHeader").value;
    let text = document.getElementById("inputArticle").value;

    let type = "";

    if(document.getElementById("opinionRadio").checked){
        type = "opinion";
    }
    else if(document.getElementById("recipeRadio").checked){
        type = "recipe";
    }
    else if(document.getElementById("lifeRadio").checked){
        type = "update";
    }

    if(title === "" || text === "" || type === ""){
        alert("fill everything first");
        return;
    }

    let newArticle = document.createElement("article");
    newArticle.classList.add(type);

    let marker = document.createElement("span");
    marker.classList.add("marker");
    marker.textContent = type.charAt(0).toUpperCase() + type.slice(1);

    let header = document.createElement("h2");
    header.textContent = title;

    let paragraph = document.createElement("p");
    paragraph.textContent = text;

    newArticle.appendChild(marker);
    newArticle.appendChild(header);
    newArticle.appendChild(paragraph);

    document.getElementById("articleList").appendChild(newArticle);

    document.getElementById("inputHeader").value = "";
    document.getElementById("inputArticle").value = "";

    document.getElementById("opinionRadio").checked = false;
    document.getElementById("recipeRadio").checked = false;
    document.getElementById("lifeRadio").checked = false;
}//createsa new article with the right class so css styling applies