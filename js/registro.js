// Função para alternar a visibilidade da senha
function toggleSenha(inputId) {
    const input = document.getElementById(inputId);
    const toggle = document.querySelector(`[data-target="${inputId}"]`);
    
    if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = '🙈';
    } else {
        input.type = 'password';
        toggle.textContent = '👁️';
    }
}

// Adicionar event listeners quando o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    // Event listeners para os toggles de senha
    const toggles = document.querySelectorAll('.toggleSenha');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const targetId = this.getAttribute('data-target');
            toggleSenha(targetId);
        });
    });

    // Formatação do telefone
    document.getElementById('telefone').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 11) {
            value = value.substring(0, 11);
        }
        
        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        } else if (value.length > 6) {
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
        } else if (value.length > 0) {
            value = value.replace(/^(\d{0,2})/, '($1');
        }
        
        e.target.value = value;
    });

    // Validação da data de nascimento
    document.getElementById('data-nascimento').addEventListener('change', function(e) {
        const dataNascimento = new Date(e.target.value);
        const hoje = new Date();
        const idade = hoje.getFullYear() - dataNascimento.getFullYear();
        
        if (idade < 18) {
            document.getElementById('data-nascimento-error').textContent = 'Você deve ter pelo menos 18 anos';
            document.getElementById('data-nascimento-error').style.display = 'block';
        } else {
            document.getElementById('data-nascimento-error').style.display = 'none';
        }
    });

    // Validação do formulário
    document.getElementById('formRegistro').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Resetar mensagens de erro
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => {
            msg.style.display = 'none';
        });
        
        let isValid = true;
        
        // Validação do nome
        const nome = document.getElementById('nome').value.trim();
        if (nome.length < 3) {
            document.getElementById('nome-error').style.display = 'block';
            isValid = false;
        }
        
        // Validação do email
        const email = document.getElementById('email').value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            document.getElementById('email-error').style.display = 'block';
            isValid = false;
        }
        
        // Validação do telefone
        const telefone = document.getElementById('telefone').value.replace(/\D/g, '');
        if (telefone.length < 10 || telefone.length > 11) {
            document.getElementById('telefone-error').style.display = 'block';
            isValid = false;
        }
        
        // Validação da data de nascimento
        const dataNascimento = document.getElementById('data-nascimento').value;
        if (!dataNascimento) {
            document.getElementById('data-nascimento-error').textContent = 'Por favor, insira sua data de nascimento';
            document.getElementById('data-nascimento-error').style.display = 'block';
            isValid = false;
        } else {
            const data = new Date(dataNascimento);
            const hoje = new Date();
            const idade = hoje.getFullYear() - data.getFullYear();
            
            if (idade < 18) {
                document.getElementById('data-nascimento-error').textContent = 'Você deve ter pelo menos 18 anos';
                document.getElementById('data-nascimento-error').style.display = 'block';
                isValid = false;
            }
        }
        
        // Validação da senha
        const senha = document.getElementById('senha').value;
        if (senha.length < 8) {
            document.getElementById('senha-error').style.display = 'block';
            isValid = false;
        }
        
        // Validação de confirmação de senha
        const confirmarSenha = document.getElementById('confirmarSenha').value;
        if (senha !== confirmarSenha) {
            document.getElementById('confirmarSenha-error').style.display = 'block';
            isValid = false;
        }
        
        // Validação dos termos
        const termos = document.getElementById('termos').checked;
        if (!termos) {
            document.getElementById('termos-error').style.display = 'block';
            isValid = false;
        }
        
        // Se tudo estiver válido, mostrar mensagem de sucesso
        if (isValid) {
            document.getElementById('success-message').style.display = 'block';
            
            // Limpar formulário após 2 segundos
            setTimeout(() => {
                document.getElementById('formRegistro').reset();
                document.getElementById('success-message').style.display = 'none';
                
                // Resetar ícones das senhas
                const toggles = document.querySelectorAll('.toggleSenha');
                toggles.forEach(toggle => {
                    toggle.textContent = '👁️';
                });
            }, 2000);
        }
    });

    // Links dos termos
    document.querySelectorAll('.termos-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Abrindo termos e condições...');
            // Implementar abertura dos termos
        });
    });
});