import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");       // Храним email
  const [password, setPassword] = useState(""); // Храним пароль
  const [message, setMessage] = useState("");   // Храним ответ от сервера

  const handleSubmit = (e) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы

    // Отправляем POST-запрос на сервер PHP
    fetch("http://localhost/server/login.php", {  // Указываем правильный путь
      method: "POST",                             // Метод запроса
      headers: { "Content-Type": "application/json" },  // Указываем тип контента
      body: JSON.stringify({ email, password }),  // Отправляем email и пароль
    })
      .then((response) => response.json())       // Получаем ответ от сервера
      .then((data) => {
        setMessage(data.message);                // Отображаем сообщение от сервера
      })
      .catch((error) => {
        console.error("Ошибка:", error);         // Если ошибка — выводим в консоль
      });
  };

  return (
    <div className="App">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)} // Обновляем состояние email
            required
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // Обновляем состояние пароля
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>

      <div>
        {message && <p>{message}</p>}  {/* Отображаем сообщение от сервера */}
      </div>
    </div>
  );
}

export default App;
