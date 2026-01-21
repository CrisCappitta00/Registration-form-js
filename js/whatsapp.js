export function initWhatsapp() {

    // Js per WhatsApp
    // Seleziona la navbar tramite il suo id
    const menuList = document.querySelector('#menuNavbar ul');

    if (!menuList) return; // sicurezza: esci se non trovato

    const numero = '391234567890';
    const messaggio = 'Ciao! Vorrei ricevere informazioni.';
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(messaggio)}`;

    // <a>
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.className = 'whatsapp-nav-btn d-flex align-items-center gap-2';
    link.innerHTML = '<i class="fab fa-whatsapp fa-2x"></i><span>WhatsApp</span>';

    // <li>
    const li = document.createElement('li');
    li.className = 'nav-item';
    li.appendChild(link);

    // aggiunta al menu
    menuList.appendChild(li);
}