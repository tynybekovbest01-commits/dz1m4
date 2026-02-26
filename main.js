document.getElementById('checkButton').addEventListener('click', function() {
    const loginInput = document.getElementById('loginInput');
    const loginRegex = /^[a-zA-Z][a-zA-Z0-9]{3,11}$/;
    if (!loginRegex.test(loginInput.value)) {
        alert('Логин не подходит! Должен начинаться с буквы, только латиница и цифры (4-12 символов)');
        return;
    }
    const passValue = document.getElementById('passwordInput').value;
    if (passValue.length < 8 || !/[A-Z]/.test(passValue) || !/[a-z]/.test(passValue) || !/\d/.test(passValue)) {
        alert('Пароль слишком слабый!');
        return;
    }
    const phoneInput = document.getElementById('phoneInput');
    let cleanPhone = phoneInput.value.replace(/\D/g, '');
    
    if (cleanPhone.length > 0) {
        cleanPhone = cleanPhone.replace(/^./, '+996');
        alert('Телефон приведен к виду: ' + cleanPhone);
    }
    const emailText = document.getElementById('emailSearchInput').value;
    const emailRegex = /[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-z]{2,4}/;
    const found = emailText.match(emailRegex);

    if (found) {
        alert('Найдена почта: ' + found[0]);
    } else {
        alert('Почта в тексте не обнаружена');
    }

    alert('Успех! Все данные корректны.');
});
