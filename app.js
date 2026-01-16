const searchInput = document.getElementById("search");
const sideDiv = document.getElementById("sidediv");
const contentDiv = document.querySelector(".content");

function search() {
    const query = searchInput.value.trim();

    if (!query) {
        alert("Please enter a recipe name");
        return;
    }

    sideDiv.innerHTML = "<h2>Recipes</h2>";
    contentDiv.innerHTML = "<h2>Loading recipes...</h2>";

    fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${query}`)
        .then(res => res.json())
        .then(data => {

            if (data.data.recipes.length === 0) {
                sideDiv.innerHTML += "<p>No recipes found 😢</p>";
                return;
            }

            data.data.recipes.forEach(recipe => {
                const div = document.createElement("div");
                div.className = "recipe-item";
                div.textContent = recipe.title;

            
                div.addEventListener("click", () => {
                    loadRecipe(recipe.id);
                });

                sideDiv.appendChild(div);
            });

            contentDiv.innerHTML = "<h2>Select a recipe to see details 🍽️</h2>";
        })
        .catch(err => {
            console.log(err);
            contentDiv.innerHTML = "<p>Error loading recipes ⚠️</p>";
        });
}


function loadRecipe(id) {
    contentDiv.innerHTML = "<h2>Loading recipe...</h2>";

    fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${id}`)
        .then(res => res.json())
        .then(data => {
            const recipe = data.data.recipe;

            contentDiv.innerHTML = `
                <h2>${recipe.title}</h2>
                <img src="${recipe.image_url}" 
                     style="width:300px; border-radius:12px; margin:20px 0">

                <p><strong>Publisher:</strong> ${recipe.publisher}</p>
                <p><strong>Cooking Time:</strong> ${recipe.cooking_time} minutes</p>
                <p><strong>Servings:</strong> ${recipe.servings}</p>

                <h3>Ingredients</h3>
                <ul>
                    ${recipe.ingredients.map(ing => `
                        <li>
                            ${ing.quantity || ""} 
                            ${ing.unit || ""} 
                            ${ing.description}
                        </li>
                    `).join("")}
                </ul>

            
            `;
        })
        .catch(err => {
            console.log(err);
            contentDiv.innerHTML = "<p>Error loading recipe ⚠️</p>";
        });
}





var addBtn = document.getElementById("addrecipe");


addBtn.onclick = function() {

    
    var title = prompt("Recipe title:");
    if (!title) return;

    var publisher = prompt("Publisher name:");
    if (!publisher) return;

    var cookingTime = prompt("Cooking time (minutes):");
    if (!cookingTime) cookingTime = "Unknown";

    var ingredients = prompt("Enter ingredients separated by comma (,):");
    if (!ingredients) ingredients = "";

    

    var recipe = {
        id: Date.now(), 
        title: title,
        publisher: publisher,
        cooking_time: cookingTime,
        ingredients: ingredients.split(",") 
    };


    var saved = JSON.parse(localStorage.getItem("myRecipes")) || [];
    saved.push(recipe);
    localStorage.setItem("myRecipes", JSON.stringify(saved));

    
    var div = document.createElement("div");
    div.className = "recipe-item";
    div.innerText = recipe.title;

    div.onclick = function() {
        
        contentDiv.innerHTML = "<h2>" + recipe.title + "</h2>" +
            "<p>Publisher: " + recipe.publisher + "</p>" +
            "<p>Cooking Time: " + recipe.cooking_time + " minutes</p>" +
            "<h3>Ingredients</h3>";

        for (var i = 0; i < recipe.ingredients.length; i++) {
            contentDiv.innerHTML += "<p>" + recipe.ingredients[i] + "</p>";
        }
    };

    sideDiv.appendChild(div);
    alert("Recipe added locally ✅");
};


window.onload = function() {
    var saved = JSON.parse(localStorage.getItem("myRecipes")) || [];

    for (var i = 0; i < saved.length; i++) {
        var r = saved[i];

        var div = document.createElement("div");
        div.className = "recipe-item";
        div.innerText = r.title;

        div.onclick = function() {
            contentDiv.innerHTML = "<h2>" + r.title + "</h2>" +
                "<p>Publisher: " + r.publisher + "</p>" +
                "<p>Cooking Time: " + r.cooking_time + " minutes</p>" +
                "<h3>Ingredients</h3>";

            for (var j = 0; j < r.ingredients.length; j++) {
                contentDiv.innerHTML += "<p>" + r.ingredients[j] + "</p>";
            }
        };

        sideDiv.appendChild(div);
    }
};

