async function sendMessage() {
    const message = document.getElementById("user-input").value;
    if (!message) return;

    addMessage(message, "user");
    document.getElementById("user-input").value = "";

    try {
        const res = await fetch("http://127.0.0.1:8000/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: message })
        });
        const data = await res.json();
        addMessage(data.answer, "bot");
    } catch (err) {
        addMessage("Server error, try again.", "bot");
    }
}

function addMessage(msg, sender) {
    const chatbox = document.getElementById("chatbox");
    const p = document.createElement("p");
    p.className = sender;
    p.textContent = msg;
    chatbox.appendChild(p);
    chatbox.scrollTop = chatbox.scrollHeight;
}
