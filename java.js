const panels = document.querySelectorAll('.panel');

function activate(panel){
panels.forEach(p => p.classList.remove('active'));
panel.classList.add('active');
}

panels.forEach(panel => {
panel.addEventListener('click', () => activate(panel));
panel.addEventListener('keydown', (e) => {
if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    activate(panel);
    }
});
panel.addEventListener('mouseenter', () => activate(panel));
});