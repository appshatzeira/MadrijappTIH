// gas-api.js

// Definimos la clase (puedes dejarla interna o exportarla)
class GasAPI {
  constructor(url, key) {
    this.url = url
    this.key = key
  }

  async _send(action, target, payload = {}) {
    try {
      const response = await fetch(this.url, {
        method: 'POST',
        body: JSON.stringify({ key: this.key, action, target, payload }),
      })
      const data = await response.json()
      if (data.error) throw new Error(data.error)
      return data
    } catch (error) {
      console.error(`[GasAPI Error]:`, error.message)
      throw error
    }
  }

  db(tableName) {
    return {
      all: () => this._send('read', tableName),
      insert: (data) => this._send('create', tableName, data),
      update: (data) => this._send('update', tableName, data),
      delete: (id) => this._send('delete', tableName, { id }),
    }
  }

  drive(folderAlias) {
    return {
      upload: async (file) => {
        const base64 = await this._fileToBase64(file)
        return this._send('upload', folderAlias, {
          base64Data: base64,
          fileName: file.name,
          mimeType: file.type,
        })
      },
      replace: async (oldId, newFile) => {
        const base64 = await this._fileToBase64(newFile)
        return this._send('replaceFile', folderAlias, {
          fileId: oldId,
          base64Data: base64,
          fileName: newFile.name,
          mimeType: newFile.type,
        })
      },
      delete: (fileId) => this._send('deleteFile', null, { fileId }),
    }
  }

  _fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result.split(',')[1])
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }
}

// --- INSTANCIACIÓN Y EXPORTACIÓN ---

// Si usas Vite: import.meta.env.VITE_GASAPI_URL
// Si usas Webpack/Vue CLI: process.env.VUE_APP_GASAPI_URL
const URL = import.meta.env.VITE_GASAPI_URL
const KEY = import.meta.env.VITE_GASAPI_KEY

// Exportamos una instancia única ya lista para usar
const api = new GasAPI(URL, KEY)
export default api
