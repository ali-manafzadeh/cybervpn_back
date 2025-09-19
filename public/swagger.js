setTimeout(function() {
    var blocks = document.querySelectorAll('.opblock.opblock-post');
    
    blocks.forEach((block, index) => {
        const backgroundColor = `hsla(${360 * index / blocks.length}, 70%, 80%, 0.4)`;
        const borderColor = `hsla(${360 * index / blocks.length}, 70%, 50%, 1)`;
        
        block.style.backgroundColor = backgroundColor;
        block.style.borderLeft = `5px solid ${borderColor}`;
    });
}, 1000);