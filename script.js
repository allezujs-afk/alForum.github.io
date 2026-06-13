// Łapanie elementów ze strony
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const messagesContainer = document.getElementById('messages-container');
const channelItems = document.querySelectorAll('#channel-list li');
const currentChannelTitle = document.getElementById('current-channel-title');

// Funkcja dodająca wiadomość na ekran
function appendMessage(author, text) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');

    // Pobieranie aktualnej godziny
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    messageDiv.innerHTML = `
        <div class="meta">
            <span class="author">${author}</span>
            <span class="time">${timeString}</span>
        </div>
        <div class="content">${text}</div>
    `;

    messagesContainer.appendChild(messageDiv);
    
    // Automatyczne przewijanie w dół do nowej wiadomości
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Reagowanie na wciśnięcie przycisku "Wyślij" lub Entera
messageForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Blokuje przeładowanie strony
    
    const text = messageInput.value.trim();
    if (text === '') return;

    // TODO: Tutaj w przyszłości wyślesz tekst do bazy danych (np. Firebase)
    // Zamiast tego, na razie symulujemy, że wiadomość się wysłała:
    appendMessage('Ty', text);
    
    // Czyszczenie paska po wysłaniu
    messageInput.value = '';
});

// Zmiana kanałów (kliknięcie z lewej strony)
channelItems.forEach(item => {
    item.addEventListener('click', function() {
        // Usuń podświetlenie z innych kanałów
        channelItems.forEach(li => li.classList.remove('active'));
        
        // Podświetl ten, który kliknięto
        this.classList.add('active');
        
        // Zmień nagłówek na górze czatu
        currentChannelTitle.textContent = this.textContent;
        
        // Wyczyść stare wiadomości przy wejściu na nowy kanał
        messagesContainer.innerHTML = '';
        
        // Systemowa informacja o dołączeniu
        appendMessage('System', `Dołączyłeś do kanału: ${this.textContent}`);
        
        // TODO: Tutaj w przyszłości pobierzesz historię wiadomości z bazy danych
    });
});

// Wiadomość na start po odpaleniu strony
appendMessage('System', 'Witaj na forum! Wybierz kanał po lewej i zacznij pisać. Twój kod działa pomyślnie.');
