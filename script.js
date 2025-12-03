lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.getElementById('menu-button');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');

    let isSidebarOpen = false;

    const toggleSidebar = () => {
        isSidebarOpen = !isSidebarOpen;
        sidebar.classList.toggle('sidebar-open', isSidebarOpen);
    };

    menuButton.addEventListener('click', toggleSidebar);

    document.body.addEventListener('click', (event) => {
        const isMobile = window.innerWidth < 640;

        if (
            isMobile &&
            isSidebarOpen &&
            !sidebar.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            toggleSidebar();
        }
    });

    window.addEventListener('resize', () => {
        const isDesktop = window.innerWidth >= 640;

        if (isDesktop && sidebar.classList.contains('sidebar-open')) {
            sidebar.classList.remove('sidebar-open');
            isSidebarOpen = false;
        }
    });
});

function generateRandomPlaceholder(index) {
    const colors = ['FF5733', '33FF57', '3357FF', 'FF33A1', '33FFF3'];
    const titles = ['CODING', 'MUSIC', 'VLOG', 'TUTORIAL', 'GAMING'];

    const color = colors[index % colors.length];
    const title = titles[index % titles.length];

    return `https://placehold.co/480x270/${color}/FFFFFF?text=${title}`;
}
