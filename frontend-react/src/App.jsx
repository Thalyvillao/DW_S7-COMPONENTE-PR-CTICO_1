import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [form, setForm] = useState({
    dni: '',
    nombres: '',
    apellidos: '',
    fechaNacimiento: '',
    genero: '',
    ciudad: ''
  });

  const [usuarios, setUsuarios] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Validación en tiempo real para el campo DNI
    if (name === 'nombres') {
      if (!/^\d{0,10}$/.test(value)) return; // Solo permite hasta 10 dígitos
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación de campos vacíos
    if (!form.dni || !form.nombres || !form.apellidos ||
      !form.fechaNacimiento || !form.genero || !form.ciudad) {
      alert('Por favor completa todos los campos.');
      return;
    }

    // Validar que DNI tenga máximo 10 dígitos y solo números
    const dniRegex = /^\d{1,10}$/;
    if (!dniRegex.test(form.dni)) {
      alert('La cédula (DNI) debe contener solo números y máximo 10 dígitos.');
      return;
    }

    try {
      if (editandoId) {
        await axios.put(`http://localhost:5000/api/usuarios/${editandoId}`, form);
        alert('Usuario actualizado correctamente');
        setEditandoId(null);
      } else {
        await axios.post('http://localhost:5000/api/usuarios', form);
        alert('Usuario registrado correctamente');
      }

      setForm({
        dni: '',
        nombres: '',
        apellidos: '',
        fechaNacimiento: '',
        genero: '',
        ciudad: ''
      });

      fetchUsuarios();
    } catch (error) {
      console.error(error);
      alert('Error al guardar el usuario');
    }
  };

  const fetchUsuarios = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/usuarios');
      setUsuarios(res.data);
    } catch (error) {
      console.error('Error al obtener usuarios');
    }
  };

  const handleEliminar = async (id) => {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await axios.delete(`http://localhost:5000/api/usuarios/${id}`);
        fetchUsuarios();
      } catch (error) {
        console.error('Error al eliminar usuario');
      }
    }
  };

  const handleEditar = (usuario) => {
    setForm({
      dni: usuario.dni,
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      fechaNacimiento: usuario.fechaNacimiento.split('T')[0],
      genero: usuario.genero,
      ciudad: usuario.ciudad
    });
    setEditandoId(usuario._id);
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      <h2>{editandoId ? 'Editar Usuario' : 'Formulario de Registro'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          name="dni"
          placeholder="DNI"
          value={form.dni}
          onChange={handleChange}
          required
        />
        <input
          name="nombres"
          placeholder="Nombres"
          value={form.nombres}
          onChange={handleChange}
          required
        />
        <input
          name="apellidos"
          placeholder="Apellidos"
          value={form.apellidos}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="fechaNacimiento"
          value={form.fechaNacimiento}
          onChange={handleChange}
          required
        />

        <div>
          <label>
            <input
              type="radio"
              name="genero"
              value="Masculino"
              checked={form.genero === 'Masculino'}
              onChange={handleChange}
              required
            /> Masculino
          </label>
          <label style={{ marginLeft: '1rem' }}>
            <input
              type="radio"
              name="genero"
              value="Femenino"
              checked={form.genero === 'Femenino'}
              onChange={handleChange}
            /> Femenino
          </label>
          <label style={{ marginLeft: '1rem' }}>
            <input
              type="radio"
              name="genero"
              value="Indistinto"
              checked={form.genero === 'Indistinto'}
              onChange={handleChange}
            /> Prefiero no decirlo
          </label>
        </div>

        <select name="ciudad" value={form.ciudad} onChange={handleChange} required>
          <option value="">Seleccione ciudad</option>
          <option value="Guayaquil">Guayaquil</option>
          <option value="Quito">Quito</option>
          <option value="Cuenca">Cuenca</option>
        </select>

        <button type="submit">{editandoId ? 'Actualizar' : 'Registrar'}</button>
        {editandoId && (
          <button type="button" onClick={() => {
            setEditandoId(null);
            setForm({
              dni: '',
              nombres: '',
              apellidos: '',
              fechaNacimiento: '',
              genero: '',
              ciudad: ''
            });
          }}>
            Cancelar edición
          </button>
        )}
      </form>

      <h3>Usuarios Registrados</h3>
      <ul>
        {usuarios.map(u => (
          <li key={u._id}>
            {u.nombres} {u.apellidos} - {u.ciudad}
            <button onClick={() => handleEditar(u)} style={{ marginLeft: '1rem' }}>📝 Editar</button>
            <button onClick={() => handleEliminar(u._id)} style={{ marginLeft: '0.5rem' }}>❌ Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
