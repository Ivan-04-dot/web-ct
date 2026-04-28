/**
 * main.js
 * Funcionalidad para la Single Page Application de Construcción
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidad del Menú Hamburguesa
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Abrir/cerrar menú al hacer clic en el ícono de hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Cerrar el menú al hacer clic en cualquier enlace (para móviles)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 2. Efecto de Scroll en el Header
    const header = document.getElementById('header');
    
    // Función para añadir sombra al header al hacer scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
        } else {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
        }
    });

    // 3. Manejo del Formulario de Contacto
    const contactForm = document.getElementById('contact-form');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evitamos que recargue la página

            // Capturamos los valores
            const nombre = document.getElementById('nombre').value;
            const correo = document.getElementById('correo').value;
            const telefono = document.getElementById('telefono').value;
            const mensaje = document.getElementById('mensaje').value;

            // Validación muy básica
            if(nombre === '' || correo === '' || mensaje === '') {
                alert('Por favor, completa los campos obligatorios.');
                return;
            }

            // Aquí puedes integrar lógica para enviar datos a un backend
            // Por ahora solo mostraremos una alerta de éxito
            console.log('Datos enviados:', { nombre, correo, telefono, mensaje });
            
            alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje. Nos pondremos en contacto pronto.`);
            
            // Reseteamos el formulario
            contactForm.reset();
        });
    }

    // 4. Smooth Scrolling para enlaces internos (anclas)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            // Ignorar href="#"
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                // Compensamos la altura del header (aprox 80px)
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 5. Modal de Galería
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('gallery-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalImagesContainer = document.getElementById('modal-images-container');

    const galleryData = {
        'bathroom': ['Pictures/bathroom.jpeg', 'Pictures/bathroom2.jpeg', 'Pictures/bathroom3.jpeg'],
        'livingroom': ['Pictures/LivingRoom.jpeg', 'Pictures/LivingRoom2.jpeg', 'Pictures/LivingRoom3.jpeg'],
        'room': ['Pictures/room.jpeg', 'Pictures/room2.jpeg']
    };

    if(galleryItems.length > 0 && modal) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const category = item.getAttribute('data-category');
                const images = galleryData[category];
                
                // Limpiar modal
                modalImagesContainer.innerHTML = '';
                
                // Agregar imágenes
                if(images) {
                    images.forEach(src => {
                        const img = document.createElement('img');
                        img.src = src;
                        img.alt = category;
                        modalImagesContainer.appendChild(img);
                    });
                }
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Evitar scroll de fondo
            });
        });

        // Cerrar modal en la 'X'
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        // Cerrar modal haciendo clic afuera de la foto
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});
