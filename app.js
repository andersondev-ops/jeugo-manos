function jugar(opcionUsuario) {
    const opciones = ['piedra', 'papel', 'tijera'];
    const eleccionComputadora = opciones[Math.floor(Math.random() * 3)];
    const resultadoTexto = document.getElementById('resultado');
    
    // Emojis y nombres limpios para mostrar en pantalla
    const iconos = { piedra: '🪨 Piedra', papel: '📄 Papel', tijera: '✂️ Tijera' };

    if (opcionUsuario === eleccionComputadora) {
        resultadoTexto.innerHTML = `Empate 🤝<br>Ambos eligieron <strong>${iconos[opcionUsuario]}</strong>.`;
        return;
    }
    
    const usuarioGana = (opcionUsuario === 'piedra' && eleccionComputadora === 'tijera') ||
                        (opcionUsuario === 'papel' && eleccionComputadora === 'piedra') ||
                        (opcionUsuario === 'tijera' && eleccionComputadora === 'papel');
                        
    if (usuarioGana) {
        resultadoTexto.innerHTML = `¡Ganaste! 🎉<br>Elegiste <strong>${iconos[opcionUsuario]}</strong> y la PC eligió <strong>${iconos[eleccionComputadora]}</strong>.`;
    } else {
        resultadoTexto.innerHTML = `Perdiste... ❌<br>Elegiste <strong>${iconos[opcionUsuario]}</strong> y la PC eligió <strong>${iconos[eleccionComputadora]}</strong>.`;
    }
}