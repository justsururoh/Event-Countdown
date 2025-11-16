let countdownInterval;

        function setCountdown() {
            const dateInput = document.getElementById('eventDate').value;
            const timeInput = document.getElementById('eventTime').value;
            const errorElement = document.getElementById('dateError');

            errorElement.textContent = '';

            if (!dateInput) {
                errorElement.textContent = 'Please select a date';
                return;
            }

            const eventDateTime = new Date(`${dateInput}T${timeInput || '00:00'}`);
            const now = new Date();

            if (eventDateTime <= now) {
                errorElement.textContent = 'Please select a future date and time';
                return;
            }

            clearInterval(countdownInterval);
            updateCountdown(eventDateTime);
            countdownInterval = setInterval(() => updateCountdown(eventDateTime), 1000);
        }

        function updateCountdown(eventDateTime) {
            const now = new Date();
            const difference = eventDateTime - now;

            if (difference <= 0) {
                clearInterval(countdownInterval);
                document.getElementById('countdownDisplay').innerHTML = '<div class="message">🎊 Event is here! 🎊</div>';
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / (1000 * 60)) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            document.getElementById('countdownDisplay').innerHTML = `
                <div class="countdown">
                    <div class="countdown-item">
                        <div class="countdown-value">${pad(days)}</div>
                        <div class="countdown-label">Days</div>
                    </div>
                    <div class="countdown-item">
                        <div class="countdown-value">${pad(hours)}</div>
                        <div class="countdown-label">Hours</div>
                    </div>
                    <div class="countdown-item">
                        <div class="countdown-value">${pad(minutes)}</div>
                        <div class="countdown-label">Minutes</div>
                    </div>
                    <div class="countdown-item">
                        <div class="countdown-value">${pad(seconds)}</div>
                        <div class="countdown-label">Seconds</div>
                    </div>
                </div>
            `;
        }

        function pad(num) {
            return String(num).padStart(2, '0');
        }

        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('eventDate').min = today;