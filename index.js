document.addEventListener('DOMContentLoaded', function () {
    const videoSections = document.getElementById('video-sections');
    const sidebarLinks = document.querySelectorAll('.sidebar a');

    // Function to create a video section
    function createVideoSection(subject) {
        const section = document.createElement('div');
        section.className = 'video-section';
        section.id = subject;

        const heading = document.createElement('h2');
        heading.textContent = subject.replace('-', ' ');
        section.appendChild(heading);

        const videoContainer = document.createElement('div');
        videoContainer.className = 'video-container';
        section.appendChild(videoContainer);

        // Add file input for uploading videos
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'video/*';
        fileInput.multiple = true;
        fileInput.style.marginBottom = '20px';
        section.appendChild(fileInput);

        // Handle file upload
        fileInput.addEventListener('change', function (event) {
            const files = event.target.files;
        
            // Loop through uploaded files and append to existing container
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                if (file.type.startsWith('video/')) {
                    const videoElement = document.createElement('video');
                    videoElement.src = URL.createObjectURL(file);
                    videoElement.controls = true;
                    videoElement.width = 200;
                    videoElement.height = 150;
                    videoContainer.appendChild(videoElement);
                }
            }
        });
        
        return section;
    }

    // Handle sidebar link clicks
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const target = link.getAttribute('data-target');

            // Remove existing video sections
           // videoSections.innerHTML = '';

            // Create and display the selected video section
            const section = createVideoSection(target);
            videoSections.appendChild(section);
        });
    });
});