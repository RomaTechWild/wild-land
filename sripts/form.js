const mark = document.getElementById("mark");
const dropdownMenu = document.getElementById("dropdown");
const wrapper = document.getElementById("wrapper");
const inputText = document.querySelector(".input"); 

wrapper.addEventListener('click', () => {
    mark.classList.toggle('active-mark');
    dropdownMenu.classList.toggle('d-none');
});

const listItems = document.querySelectorAll("#dropdown li");
listItems.forEach(item => {
    item.addEventListener('click', (e) => {
        inputText.textContent = e.target.textContent;
        inputText.style.color='white'
        // Close dropdown after selection
        dropdownMenu.classList.add('d-none');
        mark.classList.remove('active-mark');
        
        e.stopPropagation();
    });
});