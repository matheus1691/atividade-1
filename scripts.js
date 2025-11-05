const schemaData = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "name": "Amigos de Patas",
  "url": "https://www.amigosdepatas.org",
  "logo": "https://www.amigosdepatas.org/logo.png",
  "sameAs": ["https://facebook.com/amigosdepatas","https://instagram.com/amigosdepatas"],
  "description": "ONG dedicada ao resgate, cuidado e adoção responsável de cães."
};
function toggleMenu(btn){
const expanded = btn.getAttribute('aria-expanded') === 'true';
btn.setAttribute('aria-expanded', String(!expanded));
// toggling menu omitted for brevity — implement mobile nav here if desired
}


// Validação e envio simulado do formulário de voluntariado
document.getElementById('volForm').addEventListener('submit', function(e){
e.preventDefault();
// Aqui seria feita a chamada para backend (fetch) — por enquanto simulamos um envio
alert('Inscrição recebida! Entraremos em contato pelo e-mail informado.');
e.target.reset();
});


function handleContact(e){
e.preventDefault();
alert('Obrigado pela mensagem — responderemos em até 5 dias uteis. (exemplo)');
e.target.reset();
}



/* scripts.js
   - Máscaras para CPF, telefone e CEP
   - Validação nativa + validação CPF (checksum)
   - Helpers para ações relacionadas aos papéis (esboço)
*/

(function () {
  const form = document.getElementById('cadastroForm');
  const cpfEl = document.getElementById('cpf');
  const foneEl = document.getElementById('telefone');
  const cepEl = document.getElementById('cep');
  const nomeEl = document.getElementById('nome');
  const nascEl = document.getElementById('nascimento');
  const messages = document.getElementById('formMessages');
  const resetBtn = document.getElementById('resetBtn');

  // Set max birthdate (e.g., min age 13)
  (function setMaxBirthdate() {
    const today = new Date();
    const minAge = 13;
    const maxDate = new Date(today.getFullYear() - minAge, today.getMonth(), today.getDate());
    if (nascEl) nascEl.max = maxDate.toISOString().split('T')[0];
  })();

  // Masks
  function maskCPF(v) {
    const only = v.replace(/\D/g, '').slice(0, 11);
    if (only.length <= 3) return only;
    if (only.length <= 6) return only.replace(/(\d{3})(\d+)/, '$1.$2');
    if (only.length <= 9) return only.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
    return only.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
  }
  function maskFone(v) {
    const only = v.replace(/\D/g, '').slice(0, 11);
    if (only.length <= 2) return only;
    if (only.length <= 6) return only.replace(/(\d{2})(\d{0,4})/, '($1) $2');
    if (only.length <= 10) return only.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    return only.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }
  function maskCEP(v) {
    const only = v.replace(/\D/g, '').slice(0, 8);
    if (only.length <= 5) return only;
    return only.replace(/(\d{5})(\d{0,3})/, '$1-$2');
  }

  if (cpfEl) cpfEl.addEventListener('input', e => e.target.value = maskCPF(e.target.value));
  if (foneEl) foneEl.addEventListener('input', e => e.target.value = maskFone(e.target.value));
  if (cepEl) cepEl.addEventListener('input', e => e.target.value = maskCEP(e.target.value));

  // Reset handler
  if (resetBtn) resetBtn.addEventListener('click', function () {
    form.reset();
    messages.textContent = '';
  });

  function setMessage(text, type = 'info') {
    messages.textContent = text;
    messages.style.color = (type === 'error') ? '#e11d48' : '#0b74da';
  }

  // CPF validator (checksum)
  function validaCPF(cpf) {
    if (!cpf || cpf.length !== 11) return false;
    if (/^(.)\1+$/.test(cpf)) return false;
    const nums = cpf.split('').map(n => parseInt(n, 10));
    let sum = 0;
    for (let i = 0; i < 9; i++) sum += nums[i] * (10 - i);
    let rev = 11 - (sum % 11);
    if (rev === 10 || rev === 11) rev = 0;
    if (rev !== nums[9]) return false;
    sum = 0;
    for (let i = 0; i < 10; i++) sum += nums[i] * (11 - i);
    rev = 11 - (sum % 11);
    if (rev === 10 || rev === 11) rev = 0;
    return rev === nums[10];
  }

  // Form submit
  form && form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    setMessage('');

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        const label = firstInvalid.previousElementSibling ? firstInvalid.previousElementSibling.textContent.replace('*', '').trim() : firstInvalid.name;
        setMessage(`Campo inválido: ${label}`, 'error');
        firstInvalid.focus();
      }
      form.reportValidity();
      return;
    }

    // Extra: CPF check
    const cpfRaw = cpfEl ? cpfEl.value.replace(/\D/g, '') : '';
    if (cpfRaw && !validaCPF(cpfRaw)) {
      cpfEl.setCustomValidity('CPF inválido');
      cpfEl.reportValidity();
      cpfEl.focus();
      setMessage('CPF inválido. Verifique e tente novamente.', 'error');
      return;
    } else if (cpfEl) {
      cpfEl.setCustomValidity('');
    }

    // Simulated submit
    const data = new FormData(form);
    const json = Object.fromEntries(data.entries());
    console.log('Dados do formulário:', json);
    setMessage('Cadastro enviado com sucesso! (envio simulado)');
    // Aqui: fetch('/api/cadastro', {method:'POST', body: JSON.stringify(json)}) ...
  });

  // Small blur validation
  ['nome','email','cpf','telefone','nascimento','cep','cidade','estado'].forEach(id => {
    const el = document.getElementById(id);
    el && el.addEventListener('blur', () => {
      el.setCustomValidity('');
      if (!el.checkValidity()) {
        const label = el.previousElementSibling ? el.previousElementSibling.textContent.replace('*', '').trim() : id;
        setMessage(`Campo inválido: ${label}`, 'error');
      } else {
        setMessage('');
      }
    });
  });

  // ---------- ESBOÇOS DE FUNÇÕES POR PAPEL (para integrar backend) ----------
  // Administrador
  window.admin = {
    // carregar informações institucionais
    carregarInfoInstitucionais: function () {
      // exemplo: fetch('/api/admin/info').then(...)
      console.log('Carregar informações institucionais (esboço)');
    },
    cadastrarProjeto: function (projeto) {
      console.log('Cadastrar projeto (esboço):', projeto);
    },
    editarProjeto: function (id, dados) {
      console.log('Editar projeto (esboço):', id, dados);
    },
    acompanharMetrics: function () {
      console.log('Acompanhar métricas (esboço)');
    },
    gerenciarVoluntarios: function () {
      console.log('Gerenciar voluntários (esboço)');
    },
    gerenciarDoacoes: function () {
      console.log('Gerenciar doações (esboço)');
    }
  };

  // Voluntário
  window.voluntario = {
    listarOportunidades: function () {
      console.log('Listar oportunidades (esboço)');
    },
    candidatarProjeto: function (projetoId) {
      console.log('Candidatar-se ao projeto (esboço):', projetoId);
    },
    historicoParticipacao: function () {
      console.log('Obter histórico (esboço)');
    }
  };

  // Doador
  window.doador = {
    verProjetos: function () {
      console.log('Ver projetos e impacto (esboço)');
    },
    realizarDoacao: function (dadosPagamento) {
      console.log('Processar doação (esboço):', dadosPagamento);
    },
    relatoriosTransparencia: function () {
      console.log('Receber relatórios (esboço)');
    }
  };

  // Visitante
  window.visitante = {
    verOrganizacao: function () {
      console.log('Ver informações da organização (esboço)');
    },
    galeriaAtividades: function () {
      console.log('Mostrar galeria (esboço)');
    },
    compartilharRedeSocial: function (url) {
      console.log('Compartilhar em redes: ', url);
      // abrir janela de compartilhamento
      window.open(url, '_blank', 'noopener');
    }
  };

})();