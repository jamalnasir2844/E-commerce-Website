export function setupCloudinaryUpload(dropZoneElement, inputElement, hiddenUrlInput) {
    const cloudName = '655735922195436'; // As provided
    const uploadPreset = 'my_preset'; // As provided

    // Click to upload
    dropZoneElement.addEventListener('click', (e) => {
        if (e.target !== hiddenUrlInput) {
            inputElement.click();
        }
    });

    inputElement.addEventListener('change', (e) => {
        if (inputElement.files.length) {
            uploadFile(inputElement.files[0]);
        }
    });

    // Drag and drop events
    dropZoneElement.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZoneElement.classList.add('dragover');
    });

    ['dragleave', 'dragend'].forEach(type => {
        dropZoneElement.addEventListener(type, (e) => {
            dropZoneElement.classList.remove('dragover');
        });
    });

    dropZoneElement.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZoneElement.classList.remove('dragover');

        if (e.dataTransfer.files.length) {
            inputElement.files = e.dataTransfer.files;
            uploadFile(e.dataTransfer.files[0]);
        }
    });

    async function uploadFile(file) {
        // Show loading
        let loadingEl = dropZoneElement.querySelector('.drop-zone-loading');
        if (!loadingEl) {
            loadingEl = document.createElement('div');
            loadingEl.className = 'drop-zone-loading';
            loadingEl.textContent = 'Uploading...';
            dropZoneElement.appendChild(loadingEl);
        } else {
            loadingEl.style.display = 'flex';
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);

        try {
            const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('Upload failed');
            }

            const data = await response.json();
            
            // Set hidden input value
            hiddenUrlInput.value = data.secure_url;

            // Show thumbnail
            let thumbEl = dropZoneElement.querySelector('.drop-zone-thumb');
            if (!thumbEl) {
                thumbEl = document.createElement('div');
                thumbEl.className = 'drop-zone-thumb';
                dropZoneElement.appendChild(thumbEl);
            }
            thumbEl.style.backgroundImage = `url('${data.secure_url}')`;
            
            if (window.showPopup) window.showPopup('Image Uploaded', 'Your image has been uploaded to Cloudinary successfully.', 'success', 3000);
            
        } catch (error) {
            console.error(error);
            if (window.showPopup) window.showPopup('Upload Error', 'Failed to upload image. Please try again.', 'error');
            else alert('Failed to upload image. Please try again.');
        } finally {
            if (loadingEl) loadingEl.style.display = 'none';
        }
    }
    
    // Function to clear the zone
    return function clearZone() {
        hiddenUrlInput.value = '';
        inputElement.value = '';
        const thumbEl = dropZoneElement.querySelector('.drop-zone-thumb');
        if (thumbEl) {
            thumbEl.remove();
        }
    };
}
