<script setup>
import { reactive, ref } from 'vue'

// Estado inicial del formulario
const form = reactive({
  dni: '',
  nombres: '',
  apellidos: '',
  fechaNacimiento: '',
  genero: '',
  ciudad: ''
})

// Lista de registros
const registros = ref([])

// Validaciones antes de guardar
function validarForm() {
  if (!form.dni || !form.nombres || !form.apellidos || !form.fechaNacimiento || !form.genero || !form.ciudad) {
    alert("Todos los campos son obligatorios")
    return false
  }
  if (form.dni.length < 10) {
    alert("El DNI debe tener al menos 10 dígitos")
    return false
  }
  return true
}

// Guardar (nuevo o edición)
function submitForm() {
  if (!validarForm()) return
  registros.value.push({ ...form })
  limpiarForm()
}

// Cargar datos al formulario para editar
function editarUsuario(index) {
  Object.assign(form, registros.value[index])
  registros.value.splice(index, 1) // elimina el registro para volver a guardarlo
}

// Eliminar usuario
function eliminarUsuario(index) {
  registros.value.splice(index, 1)
}

// Limpiar formulario
function limpiarForm() {
  form.dni = ''
  form.nombres = ''
  form.apellidos = ''
  form.fechaNacimiento = ''
  form.genero = ''
  form.ciudad = ''
}
</script>

<template>
  <div class="container">
    <h1>Formulario de Registro</h1>
    <form @submit.prevent="submitForm">
      <label>DNI:</label>
      <input v-model="form.dni" required maxlength="10" />

      <label>Nombres:</label>
      <input v-model="form.nombres" required />

      <label>Apellidos:</label>
      <input v-model="form.apellidos" required />

      <label>Fecha de nacimiento:</label>
      <input type="date" v-model="form.fechaNacimiento" required />

      <label>Género:</label>
      <input type="radio" value="Masculino" v-model="form.genero" /> Masculino
      <input type="radio" value="Femenino" v-model="form.genero" /> Femenino

      <label>Ciudad:</label>
      <select v-model="form.ciudad" required>
        <option disabled value="">Seleccione una ciudad</option>
        <option>Quito</option>
        <option>Guayaquil</option>
        <option>Cuenca</option>
      </select>

      <button type="submit">Guardar</button>
    </form>

    <hr />

    <h2>Usuarios Registrados</h2>
    <ul v-if="registros.length > 0">
      <li v-for="(u, index) in registros" :key="index">
        {{ u.dni }} - {{ u.nombres }} {{ u.apellidos }} ({{ u.genero }}, {{ u.ciudad }})
        <div>
          <button @click="editarUsuario(index)">Editar</button>
          <button @click="eliminarUsuario(index)">Eliminar</button>
        </div>
      </li>
    </ul>
    <p v-else>No hay usuarios registrados todavía.</p>
  </div>
</template>
