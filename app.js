document.addEventListener('DOMContentLoaded', () => {
    const navContainer = document.getElementById('roadmap-nav');
    const contentDisplay = document.getElementById('content-display');

    // Render Navigation dynamically from data.js
    guideData.forEach((section, index) => {
        const navItem = document.createElement('div');
        navItem.className = 'nav-item';
        navItem.dataset.id = section.id;
        navItem.innerHTML = `
            <div class="nav-icon">${section.icon}</div>
            <div class="nav-text">
                <span class="nav-title">${section.title}</span>
                <span class="nav-subtitle">Módulo ${index + 1}</span>
            </div>
            <div class="nav-arrow">»</div>
        `;

        navItem.addEventListener('click', () => {
            // Remove active class from all
            document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
            // Add active class to clicked
            navItem.classList.add('active');
            renderContent(section);
        });

        navContainer.appendChild(navItem);
    });

    // Render Content Function
    function renderContent(section) {
        // Start fading out current content smoothly
        contentDisplay.style.opacity = '0';
        contentDisplay.style.transform = 'translateY(15px)';

        setTimeout(() => {
            let html = `
                <div class="section-header">
                    <span class="section-icon">${section.icon}</span>
                    <div class="section-title-wrap">
                        <h2>${section.title}</h2>
                        <p>${section.description}</p>
                    </div>
                </div>
                <div class="tests-container">
            `;

            section.items.forEach(test => {
                html += `
                    <div class="test-card">
                        <h3>${test.subtitle}</h3>
                        
                        <div class="test-info-grid">
                            <div class="info-block objective">
                                <h4>🎯 Función Clínica</h4>
                                <p>${test.function}</p>
                            </div>
                            <div class="info-block interpretation">
                                <h4>📊 Interpretación de Valores</h4>
                                <p>${test.interpretation}</p>
                            </div>
                        </div>

                        <div class="expert-block">
                            <div class="expert-avatar">👨‍⚕️</div>
                            <div class="expert-content">
                                <h4>El Profesor Dice:</h4>
                                <p>"${test.expertNotes}"</p>
                            </div>
                        </div>

                        <div class="books-block">
                            <h4>Literatura Recomendada</h4>
                            <ul>
                                ${test.books.map(b => `<li>${b}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `;
            });

            html += `</div>`; // Close test container
            contentDisplay.innerHTML = html;

            // Fade in with small delay for smoother transition
            setTimeout(() => {
                contentDisplay.style.opacity = '1';
                contentDisplay.style.transform = 'translateY(0)';
            }, 50);

            // Scroll to top of content display area
            document.querySelector('.main-content').scrollTop = 0;

        }, 400); // Wait for fade out animation
    }
});
