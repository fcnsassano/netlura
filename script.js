document.addEventListener('DOMContentLoaded', () => {
    const perfis = document.querySelectorAll('.profile a');

    perfis.forEach((perfil) => {
        perfil.addEventListener('click', () => {
            const cardPerfil = perfil.closest('.profile');
            const nomePerfil = cardPerfil?.querySelector('span')?.textContent?.trim();
            const imagemPerfil = cardPerfil?.querySelector('img')?.src;

            if (nomePerfil && imagemPerfil) {
                localStorage.setItem('perfilAtivoNome', nomePerfil);
                localStorage.setItem('perfilAtivoImagem', imagemPerfil);
            }
        });
    });
});

