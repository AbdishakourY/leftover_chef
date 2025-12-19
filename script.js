const apiKey = 'f168575282844933bcb12cdf23aa4384'; //The api key for spoonacular API

async function getRecipes() {
    const input = document.getElementById('ingredients-input').value;
    const grid = document.getElementById('recipes-grid');
    
    if (!input) return alert('Please enter some ingredients!');
    
    grid.innerHTML = '<p>Looking for recipes...</p>';

    try {
        const response = await fetch(
            `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${input}&number=9&apiKey=${apiKey}`
        );
        const recipes = await response.json();

        grid.innerHTML = '';

        if (recipes.length === 0) {
            grid.innerHTML = '<p>No recipes found. Try different ingredients!</p>';
            return;
        }

        recipes.forEach(recipe => {
            const card = document.createElement('div');
            card.classList.add('recipe-card');
            
            card.innerHTML = `
                <img src="${recipe.image}" alt="${recipe.title}">
                <h3>${recipe.title}</h3>
                <p style="font-size:12px; color: #666; padding: 0 10px;">
                    Used ${recipe.usedIngredientCount} ingredients
                </p>
                <button class="view-btn" onclick="getRecipeSource(${recipe.id})">View Recipe</button>
            `;
            
            grid.appendChild(card);
        });

    } catch (error) {
        console.error('Error:', error);
        grid.innerHTML = '<p>Something went wrong. Check your API key!</p>';
    }
}

async function getRecipeSource(id) {
    try {
        const response = await fetch(
            `https://api.spoonacular.com/recipes/${id}/information?apiKey=${apiKey}`
        );
        const data = await response.json();
        window.open(data.sourceUrl, '_blank');
    } catch (error) {
        console.error('Error fetching recipe source:', error);
        alert('Could not open recipe link.');
    }
}