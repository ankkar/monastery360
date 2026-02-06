// Optimized Calendar JavaScript for Monastery360
(function() {
    'use strict';
    
    const festivals = [
        { 
            name: 'Maghe Sankranti', 
            date: '2025-01-14', 
            history: 'Rooted in ancient Hindu traditions, it marks the sun\'s transition into Capricorn. It signifies the end of winter solstice and the start of longer days.', 
            celebration: 'Families take ritual dips in rivers, eat traditional foods like til (sesame) and gur (jaggery), and hold community fairs.' 
        },
        { 
            name: 'Namsoong Festival', 
            date: '2025-01-10', 
            history: 'Lepcha New Year, dating back centuries, celebrated to welcome a new harvest cycle and seek blessings from ancestors.', 
            celebration: 'Traditional dances, archery competitions, and community feasts are held.' 
        },
        { 
            name: 'Losar (Tibetan New Year)', 
            date: '2025-02-28', 
            history: 'Introduced by Tibetan Buddhists in the 7th century, Losar is the most important Tibetan festival. It marks the start of a new lunar year.', 
            celebration: 'Monasteries perform Cham dances, families clean and decorate homes, exchange gifts, and prepare traditional drinks (changkol).' 
        },
        { 
            name: 'Saga Dawa (Buddha Purnima)', 
            date: '2025-06-12', 
            history: 'Commemorates the three key events of Lord Buddha\'s life — birth, enlightenment, and parinirvana (death).', 
            celebration: 'Monks carry holy scriptures in processions, people light butter lamps, donate to the needy, and abstain from meat.' 
        },
        { 
            name: 'Nepali New Year', 
            date: '2025-04-14', 
            history: 'Marking the new year in the Nepali lunar calendar, it is also a harvest festival.', 
            celebration: 'Communities celebrate with traditional music, dance, and feasts. People visit temples and exchange greetings.' 
        },
        { 
            name: 'Drupka Teshi', 
            date: '2025-07-15', 
            history: 'Celebrates Buddha\'s first sermon at Sarnath after his enlightenment, marking the beginning of Buddhist teachings.', 
            celebration: 'Monasteries hold special prayers, and devotees participate in merit-making activities and community gatherings.' 
        },
        { 
            name: 'Lhabab Duchen', 
            date: '2025-11-08', 
            history: 'Commemorates Buddha\'s descent from heaven after teaching his mother dharma for three months.', 
            celebration: 'One of the most sacred Buddhist festivals with extensive prayers, offerings, and community participation.' 
        },
        { 
            name: 'Diwali', 
            date: '2025-10-20', 
            history: 'Festival of lights celebrating the victory of light over darkness and good over evil.', 
            celebration: 'Homes are decorated with lights and rangoli, families exchange sweets, and fireworks light up the sky.' 
        },
        { 
            name: 'Dashain', 
            date: '2025-10-02', 
            history: 'Major Hindu festival celebrating the victory of goddess Durga over the demon Mahishasura.', 
            celebration: 'Families gather for feasts, receive blessings from elders, and participate in traditional rituals.' 
        },
        { 
            name: 'Tihar', 
            date: '2025-11-01', 
            history: 'Five-day festival honoring different animals and relationships, similar to Diwali but with unique Nepali traditions.', 
            celebration: 'Each day honors different beings - crows, dogs, cows, oxen, and brothers, with lights and offerings.' 
        }
    ];

    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    function initCalendar() {
        const prevBtn = document.getElementById('prev-month');
        const nextBtn = document.getElementById('next-month');
        const modalCloseBtn = document.getElementById('festival-modal-close-btn');
        const modal = document.getElementById('festival-modal');

        if (prevBtn) prevBtn.addEventListener('click', () => navigateMonth(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => navigateMonth(1));
        if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
        if (modal) modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        renderCalendar();
        renderUpcomingEvents();
    }

    function navigateMonth(direction) {
        currentMonth += direction;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        } else if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
        renderUpcomingEvents();
    }

    function renderCalendar() {
        const monthYearElement = document.getElementById('month-year');
        const calendarBody = document.getElementById('calendar-body');
        
        if (!monthYearElement || !calendarBody) return;

        monthYearElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;

        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

        calendarBody.innerHTML = '';

        // Previous month's trailing days
        for (let i = firstDay - 1; i >= 0; i--) {
            const day = daysInPrevMonth - i;
            const cell = createCalendarCell(day, true);
            calendarBody.appendChild(cell);
        }

        // Current month's days
        for (let day = 1; day <= daysInMonth; day++) {
            const cell = createCalendarCell(day, false);
            calendarBody.appendChild(cell);
        }

        // Next month's leading days
        const totalCells = calendarBody.children.length;
        const remainingCells = 42 - totalCells; // 6 rows × 7 days
        for (let day = 1; day <= remainingCells; day++) {
            const cell = createCalendarCell(day, true);
            calendarBody.appendChild(cell);
        }
    }

    function createCalendarCell(day, isOtherMonth) {
        const cell = document.createElement('div');
        cell.className = 'calendar-cell';
        
        if (isOtherMonth) {
            cell.classList.add('other-month');
        }

        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = day;

        // Check if it's today
        const today = new Date();
        if (!isOtherMonth && 
            day === today.getDate() && 
            currentMonth === today.getMonth() && 
            currentYear === today.getFullYear()) {
            cell.classList.add('today');
        }

        // Check for festivals
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const festival = festivals.find(f => f.date === dateStr);
        
        if (festival && !isOtherMonth) {
            cell.classList.add('festival-day');
            cell.addEventListener('click', () => showFestivalModal(festival));
            
            const marker = document.createElement('div');
            marker.className = 'festival-marker';
            marker.textContent = '🎉';
            cell.appendChild(marker);
        }

        cell.appendChild(dayNumber);
        return cell;
    }

    function renderUpcomingEvents() {
        const eventsList = document.getElementById('upcoming-events-list');
        if (!eventsList) return;

        const currentMonthFestivals = festivals.filter(festival => {
            const festivalDate = new Date(festival.date);
            return festivalDate.getMonth() === currentMonth && 
                   festivalDate.getFullYear() === currentYear;
        });

        eventsList.innerHTML = '';

        if (currentMonthFestivals.length === 0) {
            const noEventsMsg = document.createElement('li');
            noEventsMsg.id = 'no-events-msg';
            noEventsMsg.textContent = 'No events this month';
            eventsList.appendChild(noEventsMsg);
        } else {
            currentMonthFestivals.forEach(festival => {
                const listItem = document.createElement('li');
                listItem.textContent = `${festival.name} - ${new Date(festival.date).getDate()}`;
                listItem.addEventListener('click', () => showFestivalModal(festival));
                eventsList.appendChild(listItem);
            });
        }
    }

    function showFestivalModal(festival) {
        const modal = document.getElementById('festival-modal');
        const title = document.getElementById('modal-title');
        const history = document.getElementById('modal-history');
        const celebration = document.getElementById('modal-celebration');

        if (modal && title && history && celebration) {
            title.textContent = festival.name;
            history.textContent = festival.history;
            celebration.textContent = festival.celebration;
            modal.style.display = 'flex';
        }
    }

    function closeModal() {
        const modal = document.getElementById('festival-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    // Initialize when DOM is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCalendar);
    } else {
        initCalendar();
    }

    // Export for global access if needed
    window.MonasteryCalendar = {
        init: initCalendar,
        navigateMonth: navigateMonth,
        showFestivalModal: showFestivalModal,
        closeModal: closeModal
    };
})();