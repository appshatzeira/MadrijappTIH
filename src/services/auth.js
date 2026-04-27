// src/services/auth.js
import api from './gas-api'

const SALT = import.meta.env.VITE_AUTH_SALT

async function hashPassword(password) {
  const msgUint8 = new TextEncoder().encode(password + SALT)
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

function cleanText(value) {
  return String(value || '')
    .trim()
    .replace(/\s+/g, ' ')
}

function cleanNickname(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
}

function cleanPhone(value) {
  return String(value || '').replace(/[^0-9+]/g, '')
}

export const auth = {
  // --- REGISTRO ---
  async signup(formData) {
    const dni = Number(formData.dni)
    if (!dni || Number.isNaN(dni)) {
      throw new Error('DNI inválido')
    }

    const jvrmRecords = await api.db('jvrm').all()
    const jvrmRecord = jvrmRecords.find((item) => Number(item.dni) === dni)
    if (!jvrmRecord) {
      throw new Error('El DNI no figura en la lista de JVRM. No se puede crear la cuenta.')
    }

    const usersList = await api.db('users').all()
    const existingUser = usersList.find((user) => Number(user.dni) === dni)
    const existingNickname = usersList.find(
      (user) => String(user.nickname || '').toLowerCase() === cleanNickname(formData.nickname),
    )

    const cleaned = {
      nombre: cleanText(formData.nombre),
      apellido: cleanText(formData.apellido),
      nickname: cleanNickname(formData.nickname),
      email: cleanText(formData.email).toLowerCase(),
      telefono: cleanPhone(formData.telefono),
      dni,
      password: String(formData.password || ''),
    }

    if (!cleaned.password || cleaned.password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres.')
    }

    if (existingUser) {
      throw new Error('Ya existe una cuenta para ese DNI. Por favor iniciá sesión.')
    }

    if (existingNickname) {
      throw new Error('El nickname ya está en uso. Elegí otro apodo.')
    }

    const hashedPassword = await hashPassword(cleaned.password)
    const newUser = {
      id: self.crypto.randomUUID(),
      timestamp: new Date().toISOString().replace('T', ' ').split('.')[0],
      id_jvr: jvrmRecord.id,
      dni: cleaned.dni,
      nickname: cleaned.nickname,
      nombre: cleaned.nombre,
      apellido: cleaned.apellido,
      email: cleaned.email,
      telefono: cleaned.telefono,
      hash_pwd: hashedPassword,
      status: 'active',
    }

    const createdUser = await api.db('users').insert(newUser)

    const jvrmFieldMap = {
      nombre: 'nombre',
      apellido: 'apellido',
      email: 'email',
      telefono: 'tel',
    }
    const jvrmUpdate = { id: jvrmRecord.id }
    let shouldUpdateJvrm = false

    Object.entries(jvrmFieldMap).forEach(([userField, jvrmField]) => {
      const userValue = String(newUser[userField] ?? '')
      const jvrmValue = String(jvrmRecord[jvrmField] ?? '')

      if (userValue && userValue !== jvrmValue) {
        jvrmUpdate[jvrmField] = newUser[userField]
        shouldUpdateJvrm = true
      }
    })

    if (formData.kvutza) {
      const selectedKvutzaId = Number(formData.kvutza)
      if (!Number.isNaN(selectedKvutzaId) && Number(jvrmRecord.id_kvutza) !== selectedKvutzaId) {
        jvrmUpdate.id_kvutza = selectedKvutzaId
        shouldUpdateJvrm = true
      }
    }

    if (shouldUpdateJvrm) {
      try {
        await api.db('jvrm').update(jvrmUpdate)
      } catch (updateError) {
        console.warn('Advertencia: No se pudo sincronizar datos con JVRM', updateError)
      }
    }

    return createdUser
  },

  // --- LOGIN ---
  async login(email, password) {
    const users = await api.db('users').all()
    const user = users.find((u) => u.email.toLowerCase().trim() === email.toLowerCase().trim())

    if (!user) throw new Error('Usuario no encontrado')
    if (user.status !== 'active') throw new Error('Cuenta inactiva')

    const inputHash = await hashPassword(password)

    if (inputHash === user.hash_pwd) {
      const { hash_pwd, ...userSession } = user
      localStorage.setItem('user_session', JSON.stringify(userSession))
      return userSession
    } else {
      throw new Error('Contraseña incorrecta')
    }
  },

  // --- LOGOUT ---
  logout() {
    localStorage.removeItem('user_session')
    window.location.href = '/signin'
  },

  // --- RECUERDO DE PASSWORD (Simulado localmente) ---
  async forgotPassword(email) {
    const users = await api.db('users').all()
    const user = users.find((u) => u.email.toLowerCase().trim() === email.toLowerCase().trim())
    if (!user) throw new Error('Email no registrado')

    console.log('Simulando envío de mail a:', email)
    return true
  },
}
