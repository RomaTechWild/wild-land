// Define all text items with their content
const textItems = [
    {
      containerId: 'text-container-1',
      content: '"name": [wild_creo],\n"type": [web_design]'
    },
    {
      containerId: 'text-container-2',
      content: '"name": [wild_creo],\n"type": [graphic_design]'
    },
    {
      containerId: 'text-container-3',
      content: '"name": [wild_creo],\n"type": [motion_design]'
    },
    {
      containerId: 'text-container-4',
      content: '"name": [wild_creo],\n"type": [content_management]'
    },
    {
      containerId: 'text-container-5',
      content: '"name": [wild_creo],\n"type": [telegram_bot]'
    },
    {
      containerId: 'text-container-6',
      content: '"name": [wild_creo],\n"type": [app_development]'
    },
    {
      containerId: 'text-container',
      content: '"name": [wild_creo_team],\n"type": [Innovation_Hub]'
    }
  ];

// Define repeating version and status items
const repeatingItems = [];
for (let i = 1; i <= 10; i++) { // Creating 10 repeating items, adjust number as needed
  repeatingItems.push({
    containerId: `version-status-container-${i}`,
    content: '"version": [2.0],\n"status": [active]'
  });
}
  
  // Function to generate random symbols
  function generateRandomSymbols(length) {
    const symbols = '!@#$%^&*()_+{}[]|:;<>,.?/~`1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    
    for (let i = 0; i < length; i++) {
      result += symbols.charAt(Math.floor(Math.random() * symbols.length));
    }
    
    return result;
  }
  
  // Initialize animation for each text container
  function initializeAnimations() {
    // Process each main text item
    textItems.forEach((item, index) => {
      // Get the text container element
      const textContainer = document.getElementById(item.containerId);
      
      // Skip if container doesn't exist
      if (!textContainer) {
        console.error(`Container with ID ${item.containerId} not found`);
        return;
      }
      
      // Initialize with random symbols
      textContainer.innerHTML = generateRandomSymbols(item.content.length);
      
      // Add shadow styling
      textContainer.style.textShadow = '2px 2px 4px #9cfb033e';
      
      // Add hover effects
      textContainer.addEventListener('mouseover', () => {
        textContainer.style.textShadow = '2px 2px 4px rgba(255, 255, 255, 0.313)';
      });
      
      textContainer.addEventListener('mouseout', () => {
        textContainer.style.textShadow = '2px 2px 4px #9cfb033e';
      });
      
      // Wait before transitioning to final text (staggered delay for each item)
      setTimeout(() => {
        // Clear the text
        textContainer.innerHTML = '';
        
        // Typing effect for final text
        let textIndex = 0;
        
        function typeText() {
          if (textIndex < item.content.length) {
            if (item.content[textIndex] === '\n') {
              textContainer.innerHTML += '<br>';
            } else {
              textContainer.innerHTML += item.content[textIndex];
            }
            textIndex++;
            setTimeout(typeText, 50); // typing speed
          }
        }
        
        typeText();
      }, 1000 + (index * 300)); // Base delay plus staggered delay
    });
    
    // Process repeating version/status items with a longer delay
    repeatingItems.forEach((item, index) => {
      // Get the container element
      const textContainer = document.getElementById(item.containerId);
      
      // Skip if container doesn't exist
      if (!textContainer) {
       
        return;
      }
      
      // Initialize with random symbols
      textContainer.innerHTML = generateRandomSymbols(item.content.length);
      
      // Add shadow styling
      textContainer.style.textShadow = '2px 2px 4px #9cfb033e';
      
      // Add hover effects
      textContainer.addEventListener('mouseover', () => {
        textContainer.style.textShadow = '2px 2px 4px rgba(255, 255, 255, 0.313)';
      });
      
      textContainer.addEventListener('mouseout', () => {
        textContainer.style.textShadow = '2px 2px 4px #9cfb033e';
      });
      
      // Wait before transitioning to final text (longer staggered delay for repeating items)
      setTimeout(() => {
        // Clear the text
        textContainer.innerHTML = '';
        
        // Typing effect for final text
        let textIndex = 0;
        
        function typeText() {
          if (textIndex < item.content.length) {
            if (item.content[textIndex] === '\n') {
              textContainer.innerHTML += '<br>';
            } else {
              textContainer.innerHTML += item.content[textIndex];
            }
            textIndex++;
            setTimeout(typeText, 50); // typing speed
          }
        }
        
        typeText();
      }, 3000 + (index * 500)); // Longer base delay for repeating items
    });
  }

  
  // Run the animation when the DOM is fully loaded
  document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
  });
  
  // Example HTML structure that should be in your page:
  /*
  <div id="text-container-1" class="text-container"></div>
  <div id="text-container-2" class="text-container"></div>
  <div id="text-container-3" class="text-container"></div>
  <div id="text-container-4" class="text-container"></div>
  <div id="text-container-5" class="text-container"></div>
  <div id="text-container-6" class="text-container"></div>
  <div id="text-container" class="text-container"></div>
  
  <!-- Repeating version/status containers -->
  <div id="version-status-container-1" class="text-container"></div>
  <div id="version-status-container-2" class="text-container"></div>
  <div id="version-status-container-3" class="text-container"></div>
  <div id="version-status-container-4" class="text-container"></div>
  <div id="version-status-container-5" class="text-container"></div>
  <div id="version-status-container-6" class="text-container"></div>
  <div id="version-status-container-7" class="text-container"></div>
  <div id="version-status-container-8" class="text-container"></div>
  <div id="version-status-container-9" class="text-container"></div>
  <div id="version-status-container-10" class="text-container"></div>
  */
  
  // Optional: Add basic CSS
  const style = document.createElement('style');
  style.textContent = `
    .text-container {
      font-family: monospace;
      font-size: 16px;
      margin: 10px;
      padding: 15px;
      background-color: rgba(0, 0, 0, 0.7);
      color: #9cfb03;
      border-radius: 5px;
      cursor: pointer;
      transition: text-shadow 0.3s ease;
    }
  `;
  document.head.appendChild(style);