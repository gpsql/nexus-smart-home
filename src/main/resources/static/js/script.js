document.addEventListener('DOMContentLoaded', () => {
    const lightSwitch = document.getElementById('lightSwitch');
    const lightStatus = document.getElementById('lightStatus');
    
    if (lightSwitch && lightStatus) {
        lightSwitch.addEventListener('change', (e) => {
            if(e.target.checked) {
                lightStatus.textContent = 'ON';
                lightStatus.classList.add('active');
            } else {
                lightStatus.textContent = 'OFF';
                lightStatus.classList.remove('active');
            }
        });
    }

    const lockSwitch = document.getElementById('lockSwitch');
    const lockStatusText = document.getElementById('lockStatusText');

    if (lockSwitch && lockStatusText) {
        lockSwitch.addEventListener('change', (e) => {
            if(e.target.checked) {
                lockStatusText.textContent = 'LOCKED';
                lockStatusText.classList.remove('unlocked');
                lockStatusText.style.color = 'var(--success)';
            } else {
                lockStatusText.textContent = 'UNLOCKED';
                lockStatusText.classList.add('unlocked');
                lockStatusText.style.color = 'var(--warning)';
            }
        });
    }

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    const navLinks = document.querySelectorAll('.nav-menu a');
    const contentSections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');

    const pageInfo = {
        'dashboard-section': { title: 'Good Evening, Admin', subtitle: 'All systems are running normally' },
        'rooms-section': { title: 'Rooms Management', subtitle: 'Organize your smart home devices' },
        'routines-section': { title: 'Automations', subtitle: 'Manage your daily routines' },
        'security-section': { title: 'Security', subtitle: 'Keep your home safe' },
        'settings-section': { title: 'Settings', subtitle: 'System preferences and profile' }
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            document.querySelectorAll('.nav-menu li').forEach(li => li.classList.remove('active'));
            link.parentElement.classList.add('active');

            contentSections.forEach(section => {
                section.style.display = 'none';
            });

            const targetId = link.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
            }

            if (pageInfo[targetId]) {
                pageTitle.textContent = pageInfo[targetId].title;
                pageSubtitle.textContent = pageInfo[targetId].subtitle;
            }
        });
    });
});
