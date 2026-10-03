// 1. Ocultar los logos de la cabecera
const style = document.createElement('style');
style.textContent = `
    #logo_eleccion, #logo_votar { display: none !important; }
`;
document.head.appendChild(style);

// 3. Mostrar splash2.png al hacer clic en Imprimir Seleccion
document.addEventListener('click', (e) => {
    let el = e.target.closest('.opcion-tipo-voto, div.boton-accion, div[id*="confirmar"]');
    if (!el && e.target.closest('div')) el = e.target.closest('div');
    
    if (el && el.innerText && el.innerText.toUpperCase().includes('IMPRIMIR')) {
        if (document.getElementById('splash2')) return;
        
        let splash = document.createElement('div');
        splash.id = 'splash2';
        splash.style.cssText = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: #ffffff; z-index: 999999; display: flex; justify-content: center; align-items: center; transition: opacity 0.5s ease-out;';
        splash.innerHTML = '<img src="splash2.png" style="max-width: 80%; max-height: 80%;" alt="Imprimiendo..." />';
        document.body.appendChild(splash);
        
        setTimeout(() => {
            splash.style.opacity = '0';
            setTimeout(() => {
                if(splash.parentNode) splash.parentNode.removeChild(splash);
                // Volver al inicio recargando el simulador (el iframe)
                window.location.reload();
            }, 500);
        }, 2000);
    }
}, true); // Usar capture para reaccionar de inmediato al clic
