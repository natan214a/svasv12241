document.addEventListener('DOMContentLoaded', function() {
    const fireButton = document.getElementById('fireButton');

    // Pedir permissão de notificação logo de cara
    if ('Notification' in window) {
        Notification.requestPermission();
    }

    // Função para carregar template bancário
    window.loadBankTemplate = function(bank, type) {
        // Gerar valor aleatório entre R$ 10 e R$ 500
        const randomValue = (Math.random() * 490 + 10).toFixed(2);
        const valorFormatado = parseFloat(randomValue).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        const templates = {
            'nubank': {
                'saque': {
                    title: 'Nu - Saque',
                    message: `Saque no valor de ${valorFormatado} realizado.`
                },
                'deposito': {
                    title: 'Nu - Depósito',
                    message: `Depósito no valor de ${valorFormatado} recebido.`
                }
            },
            'bancodobrasil': {
                'saque': {
                    title: 'BB - Saque',
                    message: `Saque de ${valorFormatado} realizado.`
                },
                'deposito': {
                    title: 'BB - Depósito',
                    message: `Depósito de ${valorFormatado} confirmado.`
                }
            },
            'itau': {
                'transferencia': {
                    title: 'Itaú - Transferência',
                    message: `Transferência de ${valorFormatado} efetivada.`
                },
                'pix': {
                    title: 'Itaú - PIX',
                    message: `PIX no valor de ${valorFormatado} recebido.`
                }
            }
        };

        const template = templates[bank]?.[type];
        if (template) {
            document.getElementById('notificationTitle').value = template.title;
            document.getElementById('notificationMessage').value = template.message;
            document.getElementById('notificationValue').value = randomValue;
        }
    };

    // Função para disparar notificação
    function fireNotification(title, message, delay = 0) {
        setTimeout(() => {
            if (Notification.permission === 'granted') {
                new Notification(title, { body: message });
            } else {
                console.log(`[${new Date().toLocaleTimeString()}] ${title}: ${message}`);
            }
        }, delay);
    }

    // Evento de clique no botão de disparo
    fireButton.addEventListener('click', function() {
        const title = document.getElementById('notificationTitle').value;
        const message = document.getElementById('notificationMessage').value;
        const value = document.getElementById('notificationValue').value;
        const amount = parseInt(document.getElementById('notificationAmount').value) || 1;
        const timeValue = parseFloat(document.getElementById('timeValue').value) || 0;
        const timeUnit = document.getElementById('timeUnit').value;

        if (!title || !message) {
            alert('Preencha pelo menos o título e a mensagem, animal!');
            return;
        }

        // Converter tempo para milissegundos
        let delayMultiplier = 1000; // seconds
        if (timeUnit === 'minutes') delayMultiplier = 60000;
        if (timeUnit === 'hours') delayMultiplier = 3600000;

        const interval = timeValue * delayMultiplier;
        const finalMessage = value ? `${message} Valor: R$ ${parseFloat(value).toFixed(2)}` : message;

        // Disparar múltiplas notificações
        for (let i = 0; i < amount; i++) {
            fireNotification(title, finalMessage, i * interval);
        }

        alert(`🔥 ${amount} notificação(s) programada(s) com sucesso!`);
    });
});