const API = 'http://localhost:3333'

const form = document.getElementById('viagem-form')
const nomeInput = document.getElementById('nome')
const dataSaidaInput = document.getElementById('dataSaida')
const dataChegadaInput = document.getElementById('dataChegada')
const valorInput = document.getElementById('valor')
const destinosList = document.getElementById('destinos-list')
const addDestinoBtn = document.getElementById('add-destino-btn')
const statusEl = document.getElementById('status')
const viagemContainer = document.getElementById('viagem-container')
const submitBtn = document.getElementById('submit-btn')
const cancelEditBtn = document.getElementById('cancel-edit-btn')
const formTitle = document.getElementById('form-title')

let editingViagemId = null

function formatDate(isoDate) {
  if (!isoDate) return '-'
  return new Date(isoDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })
}

function formatCurrency(value) {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

function formatDateForInput(isoDate) {
  if (!isoDate) return ''
  return new Date(isoDate).toISOString().slice(0, 10)
}

function createDestinoField(value = '') {
  const row = document.createElement('div')
  row.className = 'destino-row'

  const input = document.createElement('input')
  input.type = 'text'
  input.className = 'destino-input'
  input.placeholder = 'Nome do destino'
  input.value = value

  const removeBtn = document.createElement('button')
  removeBtn.type = 'button'
  removeBtn.className = 'remove-destino-btn'
  removeBtn.textContent = 'Remover'
  removeBtn.addEventListener('click', () => {
    row.remove()
  })

  row.appendChild(input)
  row.appendChild(removeBtn)
  destinosList.appendChild(row)
}

function getDestinosPayload() {
  const inputs = destinosList.querySelectorAll('.destino-input')
  return Array.from(inputs)
    .map((input) => input.value.trim())
    .filter(Boolean)
    .map((nome) => ({ nome }))
}

function setDestinosFields(destinos = []) {
  destinosList.innerHTML = ''

  if (!destinos.length) {
    createDestinoField('')
    return
  }

  destinos.forEach((destino) => {
    createDestinoField(destino.nome)
  })
}

function resetFormState() {
  editingViagemId = null
  formTitle.textContent = 'Cadastro de Viagem'
  submitBtn.textContent = 'Salvar'
  cancelEditBtn.hidden = true
  form.reset()
  setDestinosFields([])
}

function startEdit(viagem) {
  editingViagemId = viagem.id
  formTitle.textContent = `Editar viagem #${viagem.id}`
  submitBtn.textContent = 'Atualizar'
  cancelEditBtn.hidden = false

  nomeInput.value = viagem.nome ?? ''
  dataSaidaInput.value = formatDateForInput(viagem.dataSaida)
  dataChegadaInput.value = formatDateForInput(viagem.dataChegada)
  valorInput.value = viagem.valor ?? ''
  setDestinosFields(viagem.Destino || [])
}

function renderViagem(viagem) {
  viagemContainer.innerHTML = ''

  if (!viagem.length) {
    viagemContainer.innerHTML = '<p>Nenhuma viagem cadastrada.</p>'
    return
  }

  viagem.forEach((viagem) => {
    const item = document.createElement('div')
    item.className = 'viagem-item'

    const destinos = (viagem.Destino || []).map((d) => d.nome).join(', ') || 'Sem destinos'

    item.innerHTML = `
      <p><strong>${viagem.nome}</strong></p>
      <p>Saida: ${formatDate(viagem.dataSaida)}</p>
      <p>Chegada: ${formatDate(viagem.dataChegada)}</p>
      <p>Valor: ${formatCurrency(viagem.valor)}</p>
      <p>Destinos: ${destinos}</p>
      <div class="actions">
        <button class="edit-btn" data-id="${viagem.id}" type="button">Editar</button>
        <button class="delete-btn" data-id="${viagem.id}" type="button">Excluir</button>
      </div>
    `

    const editBtn = item.querySelector('.edit-btn')
    editBtn.addEventListener('click', () => {
      startEdit(viagem)
      statusEl.textContent = ''
    })

    const deleteBtn = item.querySelector('.delete-btn')
    deleteBtn.addEventListener('click', async () => {
      await fetch(`${API}/viagem/${viagem.id}`, { method: 'DELETE' })
      if (editingViagemId === viagem.id) {
        resetFormState()
      }
      await loadviagem()
    })

    viagemContainer.appendChild(item)
  })
}

async function loadviagem() {
  try {
    const response = await fetch(`${API}/viagem`)
    const viagem = await response.json()
    renderViagem(viagem)
  } catch {
    viagemContainer.innerHTML = '<p>Erro</p>'
  }
}

cancelEditBtn.addEventListener('click', () => {
  statusEl.textContent = ''
  resetFormState()
})

addDestinoBtn.addEventListener('click', () => {
  createDestinoField('')
})

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  statusEl.textContent = ''

  const basePayload = {
    nome: nomeInput.value.trim(),
    dataSaida: dataSaidaInput.value,
    dataChegada: dataChegadaInput.value,
    valor: Number(valorInput.value),
    destinos: getDestinosPayload(),
  }

  let url = `${API}/viagem`
  let method = 'POST'
  const payload = basePayload

  if (editingViagemId !== null) {
    url = `${API}/viagem/${editingViagemId}`
    method = 'PUT'
  }

  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      statusEl.textContent = editingViagemId !== null ? 'Nao erro ao atualizar.' : 'Erro ao salvar.'
      return
    }

    statusEl.textContent = editingViagemId !== null ? 'Atualizado.' : 'Salvo.'
    resetFormState()
    await loadviagem()
  } catch {
    statusEl.textContent = 'Erro de conexao.'
  }
})

setDestinosFields([])
loadviagem()